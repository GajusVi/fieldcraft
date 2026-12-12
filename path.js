/* FIELDCRAFT path engine: 26-week plan, FSRS-style recall cards, projects, HQ.
   Loaded after the main inline script; relies on its globals (S, save, esc, earned, nav, start, cleared, L, ...). */
const DAY = 864e5;
let curW = 0, curP = 0, missionFrom = 'home';
let rq = [], rpos = 0, rShown = false, rDone = 0, rAgain = 0;

function initPlan() {
  S.plan = S.plan || { start: localDay(), hours: 25, newPerDay: 12 };
  S.wk = S.wk || {}; S.cards = S.cards || {}; S.proj = S.proj || {}; S.cardLog = S.cardLog || {};
}
const words = t => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const fmtDate = d => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const dateOf = s => new Date(s + 'T00:00');
const link = (label, url) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : `<strong>${esc(label)}</strong>`;

/* ---------- schedule ---------- */
function ws(n) { return S.wk[n] = S.wk[n] || { steps: {}, pre: {}, chk: {}, feyn: '', dcomp: '', passed: null }; }
const weekPassed = n => !!S.wk[n]?.passed;
const passedCount = () => WEEKS.filter((_, n) => weekPassed(n)).length;
function curWeek() { for (let n = 0; n < WEEKS.length; n++) if (!weekPassed(n)) return n; return WEEKS.length; }
const weekOpen = n => n <= curWeek();
function opOpen(i) { let n = WEEKS.findIndex(w => w.ops.includes(i)); return n >= 0 && weekOpen(n); }
const pace = () => 25 / (S.plan.hours || 25); // calendar weeks per curriculum week
function weekTarget(n) { let d = dateOf(S.plan.start); d.setDate(d.getDate() + Math.round((n + 1) * 7 * pace())); return d; }
function expectedDone() { let days = (dateOf(localDay()) - dateOf(S.plan.start)) / DAY; return Math.max(0, Math.min(26, Math.floor(days / (7 * pace())))); }
function phaseOf(n) { return PHASES.findIndex(p => n >= p.weeks[0] && n <= p.weeks[1]); }
function paceLine() {
  let diff = passedCount() - expectedDone();
  if (curWeek() >= 26) return '<span class="tag ok">Path complete</span>';
  if (diff >= 0) return `<span class="tag ok">On track</span> <small>Target for this week: ${fmtDate(weekTarget(curWeek()))}</small>`;
  return `<span class="tag warn">${-diff} week${diff < -1 ? 's' : ''} behind plan</span> <small>Mastery first: move the dates in Profile rather than skipping checkpoints.</small>`;
}

/* ---------- steps and checkpoint ---------- */
function stepsFor(n) {
  let w = WEEKS[n], s = [['pre', 'Pretest'], ['learn', 'Learn'], ['practice', 'Practice'], ['kata', 'Kata']];
  if (w.ops.length) s.push(['ops', 'Field ops']);
  if (w.dcomp) s.push(['dcomp', 'Decomposition rep']);
  s.push(['explain', 'Explain it']);
  return s;
}
function stepDone(n, k) {
  let w = WEEKS[n], st = ws(n);
  if (k === 'pre') return w.check.every((_, i) => st.pre[i] !== undefined);
  if (k === 'ops') return w.ops.every(cleared);
  if (k === 'explain') return words(st.feyn) >= 80;
  if (k === 'dcomp') return words(st.dcomp) >= 60;
  return !!st.steps[k];
}
const projDue = n => PROJECTS.findIndex(p => p.week === n);
const projOpenAt = n => PROJECTS.findIndex(p => p.open === n);
const shipped = p => !!S.proj[p]?.shipped;
function score(n, key) { let w = WEEKS[n], st = ws(n), vals = w.check.map((_, i) => st[key][i]); if (vals.some(v => v === undefined)) return null; return vals.reduce((a, b) => a + b, 0) / (2 * vals.length); }
function blockers(n) {
  let r = [], w = WEEKS[n];
  stepsFor(n).forEach(([k, label]) => { if (!stepDone(n, k)) r.push(label); });
  let sc = score(n, 'chk');
  if (sc === null) r.push('Rate every checkpoint item'); else if (sc < 0.8) r.push(`Checkpoint at ${Math.round(sc * 100)}% (80% needed)`);
  let p = projDue(n); if (p >= 0 && !shipped(p)) r.push(`Ship Project ${p + 1}: ${PROJECTS[p].t}`);
  return r;
}
function passWeek(n) {
  if (!weekOpen(n) || weekPassed(n) || blockers(n).length) return;
  ws(n).passed = localDay(); save(); earned(250, `Week ${n + 1} passed`); render();
}
function toggleStep(n, k, v) { if (!weekOpen(n)) return; ws(n).steps[k] = v; save(); render(); }
function setRate(n, key, i, v) { if (!weekOpen(n) || (key === 'chk' && weekPassed(n))) return; ws(n)[key][i] = v; save(); render(); }
function setText(n, key, el) { ws(n)[key] = el.value; save(); let c = document.getElementById('wc-' + key); if (c) c.textContent = words(el.value) + ' words'; }
function openWeek(n) { curW = n; nav('week'); }
function openOp(i, n) { curW = n; start(i); }
function missionBack() { let t = missionFrom || 'home'; missionFrom = 'home'; nav(t); }

/* ---------- FSRS-4.5-style scheduler (default parameters, 90% target retention) ---------- */
const FW = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const F_DECAY = -0.5, F_FACTOR = 19 / 81, F_RET = 0.9;
const clampD = d => Math.min(10, Math.max(1, d));
const d0 = g => clampD(FW[4] - (g - 3) * FW[5]);
const retr = (t, s) => Math.pow(1 + F_FACTOR * t / s, F_DECAY);
const ivl = s => Math.max(1, Math.round(s / F_FACTOR * (Math.pow(F_RET, 1 / F_DECAY) - 1)));
function fsrs(c, g, now) {
  let s, d;
  if (!c || !c.reps) { s = FW[g - 1]; d = d0(g); }
  else {
    let t = Math.max(0, (now - c.last) / DAY), r = retr(t, c.s);
    d = clampD(FW[7] * d0(3) + (1 - FW[7]) * (c.d - FW[6] * (g - 3)));
    if (g === 1) s = Math.min(c.s, FW[11] * Math.pow(c.d, -FW[12]) * (Math.pow(c.s + 1, FW[13]) - 1) * Math.exp(FW[14] * (1 - r)));
    else s = c.s * (1 + Math.exp(FW[8]) * (11 - c.d) * Math.pow(c.s, -FW[9]) * (Math.exp(FW[10] * (1 - r)) - 1) * (g === 2 ? FW[15] : 1) * (g === 4 ? FW[16] : 1));
  }
  let due = g === 1 ? now + 10 * 60000 : now + ivl(s) * DAY;
  return { s, d, due, last: now, reps: (c?.reps || 0) + 1, lapses: (c?.lapses || 0) + (g === 1 && c?.reps ? 1 : 0) };
}
const fmtIvl = ms => { let d = ms / DAY; return d < 1 ? '10 min' : d < 30 ? Math.round(d) + 'd' : d < 365 ? (d / 30).toFixed(1).replace('.0', '') + ' mo' : (d / 365).toFixed(1) + ' y'; };

/* ---------- recall deck ---------- */
function deck() { return WEEKS.flatMap((w, n) => weekOpen(n) ? w.cards.map((c, i) => ({ id: n + '.' + i, n, q: c[0], a: c[1] })) : []); }
const cardById = id => { let [n, i] = id.split('.').map(Number); let c = WEEKS[n]?.cards[i]; return c ? { id, n, q: c[0], a: c[1] } : null; };
function todayLog() { let k = localDay(); return S.cardLog[k] = S.cardLog[k] || { n: 0, r: 0, a: 0 }; }
function dueCards() { let now = Date.now(); return deck().filter(c => S.cards[c.id] && S.cards[c.id].due <= now).sort((a, b) => S.cards[a.id].due - S.cards[b.id].due); }
function newCards() { return deck().filter(c => !S.cards[c.id]); }
const newLeft = () => Math.max(0, (S.plan.newPerDay || 12) - todayLog().n);
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { let j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function weakCards() { return deck().filter(c => (S.cards[c.id]?.lapses || 0) >= 2).sort((a, b) => S.cards[b.id].lapses - S.cards[a.id].lapses); }
function beginReview() {
  let due = shuffle(dueCards().map(c => c.id)).slice(0, 60);
  let fresh = newCards().slice(0, newLeft()).map(c => c.id); // earliest weeks first
  rq = shuffle([...due, ...fresh]); // interleave topics
  if (!rq.length) return;
  rpos = 0; rShown = false; rDone = 0; rAgain = 0; tab = 'card'; render(); window.scrollTo(0, 0);
}
function grade(g) {
  let id = rq[rpos], now = Date.now(), prev = S.cards[id], log = todayLog();
  if (!prev) log.n++; else log.r++;
  if (g === 1) { log.a++; rAgain++; rq.splice(Math.min(rq.length, rpos + 4), 0, id); }
  S.cards[id] = fsrs(prev, g, now); rDone++; save();
  if (!S.days[localDay()]) { S.days[localDay()] = true; save(); }
  rpos++; rShown = false;
  if (rpos >= rq.length) { earned(Math.min(100, rDone * 2), 'Recall session complete'); }
  render(); window.scrollTo(0, 0);
}

function review() {
  let due = dueCards().length, fresh = Math.min(newLeft(), newCards().length), weak = weakCards(), d = deck();
  let learned = d.filter(c => S.cards[c.id]?.reps).length, mature = d.filter(c => (S.cards[c.id]?.s || 0) >= 21).length;
  let last30 = Object.entries(S.cardLog).filter(([k]) => (dateOf(localDay()) - dateOf(k)) / DAY < 30).reduce((a, [, v]) => ({ r: a.r + v.r + v.n, a: a.a + v.a }), { r: 0, a: 0 });
  app.innerHTML = `<section class="panel hero"><div class="eyebrow">Spaced retrieval · interleaved</div><h1>Recall</h1><p>Answer from memory before revealing, then grade honestly. Cards come back just before you'd forget them (FSRS-style scheduling, 90% target recall). Cards from each new week join the deck when that week unlocks.</p><div class="grid"><div class="stat"><small>Due now</small><b>${due}</b></div><div class="stat"><small>New today</small><b>${fresh}</b></div><div class="stat"><small>Recall 30d</small><b>${last30.r ? Math.round((1 - last30.a / last30.r) * 100) + '%' : '—'}</b></div></div><br><button class="primary wide" onclick="beginReview()" ${due + fresh ? '' : 'disabled'}>${due + fresh ? `Start session · ${due + fresh} cards` : 'All caught up. Come back tomorrow.'}</button></section>
  <div class="split"><section class="panel"><div class="eyebrow">Deck</div><h2>${learned}/${d.length} learned</h2><p class="muted">${mature} mature (stable for 3+ weeks). ${WEEKS.reduce((a, w) => a + w.cards.length, 0)} cards across all 26 weeks.</p><div class="meter"><i style="width:${d.length ? learned / d.length * 100 : 0}%"></i></div></section>
  <section class="panel"><div class="eyebrow">Scenario drill</div><h2>${dueItems().length} due</h2><p class="muted">Multiple-choice checks from the field ops you've cleared. Good for a five-minute bus ride.</p><button class="wide" onclick="nav('drill')">Open ranked drill</button></section></div>
  <section class="panel"><h2>Weak spots</h2>${weak.length ? `<p class="muted">Cards you've forgotten 2+ times. Re-study the source material for these, not just the card.</p>${weak.slice(0, 12).map(c => `<div class="day"><span class="tag warn">W${c.n + 1}</span><div class="label">${esc(c.q)}</div><small>${S.cards[c.id].lapses}×</small></div>`).join('')}` : '<p class="muted">None yet. Cards you forget repeatedly will show up here.</p>'}</section>`;
}
function card() {
  if (rpos >= rq.length) {
    app.innerHTML = `<section class="panel hero" style="text-align:center"><div class="eyebrow">Session complete</div><h1>${rDone} reviews</h1><p>${rDone ? Math.round((1 - rAgain / rDone) * 100) : 0}% recalled · ${rAgain} sent back for another pass</p><p class="muted">Next due: ${dueCards().length} now · ${newLeft()} new left today</p><button class="primary wide" onclick="nav('home')">Back to HQ</button></section>`; return;
  }
  let c = cardById(rq[rpos]); if (!c) { rpos++; return card(); }
  let prev = S.cards[c.id], now = Date.now();
  app.innerHTML = `<div class="row"><button onclick="nav('review')">← Exit</button><span class="chip">${rpos + 1}/${rq.length} · ${prev ? 'review' : 'new'} · Week ${c.n + 1}</span></div><div class="meter"><i style="width:${rpos / rq.length * 100}%"></i></div>
  <section class="panel"><div class="eyebrow">${esc(WEEKS[c.n].t)}</div><p class="card-q">${esc(c.q)}</p>
  ${rShown ? `<div class="feedback"><pre class="answer" style="background:transparent;border:0;padding:0;margin:0;font:inherit">${esc(c.a)}</pre></div><p class="muted">Grade your recall honestly. Being harsh with yourself keeps the schedule accurate.</p><div class="grades">${[[1, 'Again'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']].map(([g, l]) => `<button class="${g === 3 ? 'primary' : ''}" onclick="grade(${g})">${l}<small>${fmtIvl(fsrs(prev, g, now).due - now)}</small></button>`).join('')}</div>`
      : `<textarea id="recall" placeholder="Type your answer from memory (writing it out beats thinking 'I know this')"></textarea><button class="primary wide" onclick="rShown=true;render()">Reveal answer</button>`}
  </section>`;
}

/* ---------- views: HQ ---------- */
function home() {
  let n = curWeek(), done = passedCount(), due = dueCards().length + Math.min(newLeft(), newCards().length);
  let w = WEEKS[Math.min(n, 25)], ph = PHASES[phaseOf(Math.min(n, 25))];
  let mins = Math.round((S.plan.hours || 25) * 60 / 6);
  let np = PROJECTS.findIndex((_, p) => !shipped(p));
  let fin = weekTarget(25);
  app.innerHTML = `<section class="panel hero"><div class="eyebrow">${n >= 26 ? 'Path complete' : `Week ${n + 1} of 26 · ${esc(ph.t)}`}</div><h1>${n >= 26 ? 'Ready for<br>external review.' : esc(w.t)}</h1><p class="muted">${n >= 26 ? 'Keep the deck going, ship more, apply widely, and get feedback from engineers.' : esc(w.goal)}</p><p>${paceLine()}</p>
  <div class="grid"><div class="stat"><small>Rank</small><b style="font-size:18px">${rank()}</b></div><div class="stat"><small>Streak</small><b>${streak()}d</b></div><div class="stat"><small>Recall due</small><b>${due}</b></div></div>
  <div class="meter"><i style="width:${done / 26 * 100}%"></i></div><div class="row"><small>${done}/26 weeks passed · ${PROJECTS.filter((_, p) => shipped(p)).length}/8 projects shipped</small><small>Projected finish ${fmtDate(fin)}</small></div></section>
  <div class="split"><section class="panel"><div class="eyebrow">Today · about ${(mins / 60).toFixed(1).replace('.0', '')} h</div><h2>Session plan</h2>${DAY_PLAN.map(([t, f, d]) => `<div class="day"><div class="node">${Math.max(5, Math.round(mins * f / 5) * 5)}′</div><div class="label"><strong>${t}</strong><br><small>${d}</small></div></div>`).join('')}
  <div class="stack" style="margin-top:12px"><button class="primary" onclick="beginReview()" ${due ? '' : 'disabled'}>${due ? `1 · Recall (${due} cards)` : '1 · Recall: all caught up'}</button>${n < 26 ? `<button onclick="openWeek(${n})">2 · Open Week ${n + 1}</button>` : ''}</div></section>
  <section class="panel"><div class="eyebrow">This week</div>${n < 26 ? `<h2>Week ${n + 1} progress</h2>${stepsFor(n).map(([k, l]) => `<div class="step" style="margin:7px 0"><span class="tick ${stepDone(n, k) ? 'done' : ''}">${stepDone(n, k) ? '✓' : '·'}</span>${l}</div>`).join('')}<div class="step" style="margin:7px 0"><span class="tick ${score(n, 'chk') >= 0.8 ? 'done' : ''}">${score(n, 'chk') >= 0.8 ? '✓' : '·'}</span>Checkpoint ≥80%</div>` : '<h2>All weeks passed</h2>'}
  ${np >= 0 ? `<hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><div class="eyebrow">Next build</div><h3>Project ${np + 1} · ${esc(PROJECTS[np].t)}</h3><p class="muted">${curWeek() >= PROJECTS[np].open ? `Open now · ship by Week ${PROJECTS[np].week + 1}` : `Opens in Week ${PROJECTS[np].open + 1}`}</p><button class="wide" onclick="openProject(${np})">View brief</button>` : ''}</section></div>
  <section class="panel"><h3>Starting profile</h3><p class="muted">Excel 9 · Problem solving 9 · AI 7 · Speaking 7 · Git 6 · Analysis 5 · Strategy 5 · Statistics 4 · C++ 3 · Python 0 · SQL 0</p><p>Your edge over CS graduates is domain knowledge, structured thinking and communication. Their edge is coding volume and CS fundamentals. This path closes the job-relevant part of that gap (Python, SQL, algorithms, systems, ML/LLM engineering) and makes you prove it with shipped projects. Self-ratings are not test results; external review still matters.</p></section>${storageOK ? '' : '<p class="muted">Local storage is unavailable. Export your progress before closing.</p>'}`;
}

/* ---------- views: path and week ---------- */
function plan() {
  let n = curWeek();
  app.innerHTML = `<div class="eyebrow">26-week path · ~${S.plan.hours} h/week</div><h1>The path</h1><p class="muted">Each week runs the same loop: pretest, learn, practice, kata, explain, then a closed-book checkpoint. A week unlocks when the previous one passes at 80% or higher. Locked weeks can still be previewed. Projected finish: <strong>${fmtDate(weekTarget(25))}</strong> (change your start date and hours in Profile).</p>
  <details><summary>How this path is designed (learning science)</summary>${METHOD.map(([t, d]) => `<p><strong>${esc(t)}.</strong> <span class="muted">${esc(d)}</span></p>`).join('')}<p class="muted">Further reading: <a href="https://www.aft.org/ae/fall2013/dunlosky" target="_blank" rel="noopener">Dunlosky: Strengthening the Student Toolbox</a> · <a href="https://www.coursera.org/learn/learning-how-to-learn" target="_blank" rel="noopener">Learning How to Learn (UC San Diego)</a></p></details>
  <div class="wrap" style="margin-bottom:14px"><button onclick="nav('ops')">Field ops library · ${doneCount()}/60</button><button onclick="nav('build')">Projects · ${PROJECTS.filter((_, p) => shipped(p)).length}/8</button></div>
  ${PHASES.map((ph, pi) => { let ids = []; for (let i = ph.weeks[0]; i <= ph.weeks[1]; i++) ids.push(i); let open = n >= ph.weeks[0] && n <= ph.weeks[1];
    return `<details ${open ? 'open' : ''}><summary>Phase ${pi + 1} · ${esc(ph.t)} <small> · ${ids.filter(weekPassed).length}/${ids.length} · ${esc(ph.sub)}</small></summary>${ids.map(i => { let done = weekPassed(i), cur = i === n, p = projDue(i);
      return `<div class="day"><div class="node ${done ? 'done' : cur ? 'current' : ''}">${done ? '✓' : i + 1}</div><div class="label"><strong>${esc(WEEKS[i].t)}</strong><br><small>${done ? 'Passed ' + esc(S.wk[i].passed) : cur ? 'Current · target ' + fmtDate(weekTarget(i)) : weekOpen(i) ? 'Open' : 'Target ' + fmtDate(weekTarget(i))}${p >= 0 ? ` · <span class="pill">Project ${p + 1} due</span>` : ''}</small></div><button onclick="openWeek(${i})">${done ? 'Review' : cur ? 'Open' : weekOpen(i) ? 'Open' : 'Preview'}</button></div>`; }).join('')}</details>`; }).join('')}`;
}

function rateRow(n, key, i, locked) {
  let v = ws(n)[key][i];
  return `<div class="seg">${['Can’t yet', 'With help', 'Solid'].map((l, x) => `<button class="${v === x ? 'on' : ''}" ${locked ? 'disabled' : ''} onclick="setRate(${n},'${key}',${i},${x})">${l}</button>`).join('')}</div>`;
}
function stepHead(n, k, num, title) { let d = stepDone(n, k); return `<div class="step"><span class="tick ${d ? 'done' : ''}">${d ? '✓' : num}</span><h2 style="margin:0">${title}</h2></div>`; }
function checkBox(n, k, label, locked) { return `<label style="display:block;margin-top:10px"><input type="checkbox" ${ws(n).steps[k] ? 'checked' : ''} ${locked ? 'disabled' : ''} onchange="toggleStep(${n},'${k}',this.checked)"> ${label}</label>`; }

function week() {
  let n = Math.max(0, Math.min(25, curW)), w = WEEKS[n], st = ws(n), locked = !weekOpen(n), passed = weekPassed(n), ph = PHASES[phaseOf(n)];
  let steps = stepsFor(n), doneSteps = steps.filter(([k]) => stepDone(n, k)).length, num = 0;
  let pd = projDue(n), po = projOpenAt(n), pre = score(n, 'pre'), chk = score(n, 'chk'), b = blockers(n);
  let h = `<div class="row"><button onclick="nav('plan')">← Path</button><span class="chip">Week ${n + 1}/26 · ${esc(ph.t)}</span></div>
  <section class="panel hero"><div class="eyebrow">${passed ? 'Passed ' + esc(st.passed) : locked ? 'Preview · locked' : 'Current week'}</div><h1>${esc(w.t)}</h1><p style="font-size:17px">${esc(w.goal)}</p><p class="muted">${esc(w.why)}</p><div class="meter"><i style="width:${doneSteps / steps.length * 100}%"></i></div><small>${doneSteps}/${steps.length} steps · target ${fmtDate(weekTarget(n))}</small>${locked ? `<p class="muted" style="margin-top:10px">Pass Week ${curWeek() + 1} to unlock this week. Until then you can read it to plan ahead.</p>` : ''}</section>`;
  h += `<section class="panel">${stepHead(n, 'pre', ++num, 'Pretest, cold')}<p class="muted">Before studying anything, try each checkpoint item closed-book and rate yourself. Getting it wrong now is the point: attempting first makes the lesson stick, and you'll compare this prediction with your final score.</p>${w.check.map((c, i) => `<div style="margin:12px 0"><p style="margin-bottom:6px">${esc(c)}</p>${rateRow(n, 'pre', i, locked)}</div>`).join('')}</section>`;
  h += `<section class="panel">${stepHead(n, 'learn', ++num, 'Learn')}<p class="muted">Predict, run, investigate, modify, make. Don't transcribe lectures. Write down questions instead, and answer them from memory later.</p>${w.learn.map(([l, u, how]) => `<div class="res">${link(l, u)}<br><small>${esc(how)}</small></div>`).join('')}${checkBox(n, 'learn', 'I worked through this week’s learning material actively', locked)}</section>`;
  h += `<section class="panel">${stepHead(n, 'practice', ++num, 'Practice')}<ul class="clean">${w.practice.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${checkBox(n, 'practice', 'Practice complete. Code is committed to GitHub.', locked)}</section>`;
  h += `<section class="panel">${stepHead(n, 'kata', ++num, 'Kata: deliberate practice')}<p>${esc(w.kata)}</p><p class="muted">Timebox each problem. If you're stuck: read the idea only, close it, and re-implement from memory tomorrow. Keep a log of the patterns you missed. <a href="https://neetcode.io/roadmap" target="_blank" rel="noopener">NeetCode roadmap</a> · <a href="https://leetcode.com/studyplan/top-sql-50/" target="_blank" rel="noopener">LeetCode SQL 50</a></p>${checkBox(n, 'kata', 'Kata reps done this week', locked)}</section>`;
  if (w.ops.length) h += `<section class="panel">${stepHead(n, 'ops', ++num, 'Field ops (in-app)')}<p class="muted">Short scenario missions: a briefing, a knowledge check and a field exercise. Clearing them also feeds the scenario drill.</p>${w.ops.map(i => `<div class="day"><div class="node ${cleared(i) ? 'done' : ''}">${cleared(i) ? '✓' : i + 1}</div><div class="label"><strong>${esc(L[i].title)}</strong><br><small>${esc(L[i].skill)}</small></div><button ${locked && !cleared(i) ? 'disabled' : ''} onclick="openOp(${i},${n})">${cleared(i) ? 'Replay' : 'Start'}</button></div>`).join('')}</section>`;
  if (w.dcomp) h += `<section class="panel">${stepHead(n, 'dcomp', ++num, 'Decomposition rep')}<p><strong>${esc(w.dcomp)}</strong></p><p class="muted">Set a 20-minute timer and talk out loud while recording. Then write down your structure and what you'd do differently (60+ words).</p><textarea ${locked ? 'disabled' : ''} oninput="setText(${n},'dcomp',this)" onchange="render()" placeholder="Users → decisions → data (incl. proxies) → first product → metric → risks">${esc(st.dcomp)}</textarea><small id="wc-dcomp">${words(st.dcomp)} words</small></section>`;
  h += `<section class="panel">${stepHead(n, 'explain', ++num, 'Explain it (Feynman)')}<p><strong>${esc(w.explain)}</strong></p><p class="muted">Write for a smart non-technical reader, without your notes (80+ words). Wherever it gets vague, that's your gap: go back to the material.</p><textarea ${locked ? 'disabled' : ''} oninput="setText(${n},'feyn',this)" onchange="render()" placeholder="Plain-language explanation…">${esc(st.feyn)}</textarea><small id="wc-feyn">${words(st.feyn)} words</small></section>`;
  if (po >= 0 || pd >= 0) { let p = pd >= 0 ? pd : po; h += `<section class="panel"><div class="eyebrow">Build · Project ${p + 1}</div><h2>${esc(PROJECTS[p].t)}</h2><p>${esc(PROJECTS[p].brief)}</p><p class="muted">${pd >= 0 ? 'Due this week. The week can’t pass until it’s shipped.' : `Opens this week · ship by Week ${PROJECTS[p].week + 1}.`} ${shipped(p) ? '<span class="tag ok">Shipped</span>' : ''}</p><button class="wide" onclick="openProject(${p})">Open project brief</button></section>`; }
  h += `<section class="panel"><div class="eyebrow">Recall</div><h3>${w.cards.length} cards from this week ${locked ? 'join your deck when it unlocks' : 'are in your Review deck'}</h3><p class="muted">Review daily. Don't read the cards here: retrieving the answer is what builds memory.</p>${locked ? '' : `<button class="wide" onclick="nav('review')">Go to Review</button>`}</section>`;
  h += `<section class="panel"><div class="step"><span class="tick ${passed ? 'done' : ''}">${passed ? '✓' : '★'}</span><h2 style="margin:0">Checkpoint, closed-book</h2></div><p class="muted">Close every tab and note. Do each item for real, on a blank file or out loud, then rate it. 'Solid' means you could do it again tomorrow without help. You need 80% overall.</p>${w.check.map((c, i) => `<div style="margin:12px 0"><p style="margin-bottom:6px">${esc(c)}</p>${rateRow(n, 'chk', i, locked || passed)}</div>`).join('')}
  ${chk !== null ? `<p>Score: <strong>${Math.round(chk * 100)}%</strong>${pre !== null ? ` · pretest prediction ${Math.round(pre * 100)}% (${chk >= pre ? '+' : ''}${Math.round((chk - pre) * 100)} pts)` : ''}</p>` : ''}
  ${passed ? '<div class="feedback"><strong>Week passed.</strong> Its cards stay in your review deck. Revisit any item you rated below Solid.</div>' : locked ? '' : b.length ? `<p class="muted">Still needed: ${b.map(esc).join(' · ')}</p><button class="primary wide" disabled>Pass week</button>` : `<button class="primary wide" onclick="passWeek(${n})">Pass week ${n + 1} →</button>`}</section>`;
  app.innerHTML = h;
}

/* ---------- views: projects ---------- */
function ps(p) { return S.proj[p] = S.proj[p] || { must: {}, stretch: {}, rub: {}, repo: '', demo: '', story: '', review: '', shipped: null }; }
const projOpen = p => curWeek() >= PROJECTS[p].open || shipped(p);
function openProject(p) { curP = p; nav('project'); }
function build() {
  app.innerHTML = `<section class="panel hero"><div class="eyebrow">Proof of work</div><h1>Projects</h1><p>Eight builds, roughly one every three weeks, each tied to the skills you've just learned and framed around a finance or operations decision. Each must ship as a public repo with tests, a README and an interview story. A week with a project due can't pass until that project ships.</p><div class="meter"><i style="width:${PROJECTS.filter((_, p) => shipped(p)).length / 8 * 100}%"></i></div><small>${PROJECTS.filter((_, p) => shipped(p)).length}/8 shipped · Rank: ${rank()}</small></section>
  ${PROJECTS.map((pr, p) => { let st = shipped(p) ? '<span class="tag ok">Shipped</span>' : projOpen(p) ? `<span class="tag warn">Open · due Week ${pr.week + 1}</span>` : `<span class="tag">Opens Week ${pr.open + 1}</span>`;
    return `<section class="panel"><div class="row"><div class="eyebrow">Project ${p + 1} · ${esc(pr.skills)}</div>${st}</div><h2>${esc(pr.t)}</h2><p class="muted">${esc(pr.brief)}</p><button class="wide" onclick="openProject(${p})">${projOpen(p) ? 'Open' : 'Preview brief'}</button></section>`; }).join('')}
  <section class="panel"><h2>Transfer trials (optional)</h2><p class="muted">Seven extra evidence gates from the original app, unlocked by clearing field ops and delayed recall. Use them for more practice on new problems.</p><button class="wide" onclick="nav('mastery')">Open mastery trials</button></section>`;
}
function projSet(p, key, i, v) { let s = ps(p); if (s.shipped) return; if (i === null) s[key] = v; else s[key][i] = v; save(); render(); }
function projText(p, key, el) { ps(p)[key] = el.value; save(); }
function shipBlockers(p) {
  let s = ps(p), pr = PROJECTS[p], r = [];
  if (!projOpen(p)) r.push(`Opens in Week ${pr.open + 1}`);
  let m = pr.must.filter((_, i) => !s.must[i]).length; if (m) r.push(`${m} must-have${m > 1 ? 's' : ''} unchecked`);
  if (!/^https?:\/\/\S+\.\S+/.test(s.repo || '')) r.push('Public repo URL');
  if (RUBRIC.some((_, i) => !(s.rub[i] >= 1))) r.push('Rubric at "Meets" or better on every dimension');
  if (words(s.story) < 40) r.push('Interview story (40+ words)');
  return r;
}
function ship(p) { if (shipBlockers(p).length) return; let s = ps(p); s.shipped = localDay(); save(); earned(500, `Project ${p + 1} shipped`); render(); }
function unship(p) { if (!confirm('Reopen this project for edits?')) return; ps(p).shipped = null; save(); render(); }
function project() {
  let p = Math.max(0, Math.min(7, curP)), pr = PROJECTS[p], s = ps(p), open = projOpen(p), lock = !open || !!s.shipped, b = shipBlockers(p);
  app.innerHTML = `<div class="row"><button onclick="nav('build')">← Projects</button><span class="chip">Opens Week ${pr.open + 1} · due Week ${pr.week + 1}</span></div>
  <section class="panel hero"><div class="eyebrow">Project ${p + 1} · ${esc(pr.skills)}</div><h1>${esc(pr.t)}</h1><p style="font-size:17px">${esc(pr.brief)}</p>${s.shipped ? `<span class="tag ok">Shipped ${esc(s.shipped)}</span>` : open ? '' : `<p class="muted">Preview. This project opens when you reach Week ${pr.open + 1}.</p>`}</section>
  <section class="panel"><h2>Must-haves</h2><div class="stack">${pr.must.map((m, i) => `<label><input type="checkbox" ${s.must[i] ? 'checked' : ''} ${lock ? 'disabled' : ''} onchange="projSet(${p},'must',${i},this.checked)"> ${esc(m)}</label>`).join('')}</div></section>
  <section class="panel"><h2>Stretch goals</h2><p class="muted">Optional. Each one makes your interview story stronger.</p><div class="stack">${pr.stretch.map((m, i) => `<label><input type="checkbox" ${s.stretch[i] ? 'checked' : ''} ${lock ? 'disabled' : ''} onchange="projSet(${p},'stretch',${i},this.checked)"> ${esc(m)}</label>`).join('')}</div></section>
  <section class="panel"><h2>Self-review rubric</h2><p class="muted">Be strict. Better still, ask a peer, an Exercism mentor or an engineer to score it with you.</p>${RUBRIC.map(([t, d], i) => `<div style="margin:12px 0"><strong>${esc(t)}</strong><br><small class="muted">${esc(d)}</small><div class="seg" style="margin-top:6px">${['Not yet', 'Meets', 'Strong'].map((l, x) => `<button class="${s.rub[i] === x ? 'on' : ''}" ${lock ? 'disabled' : ''} onclick="projSet(${p},'rub',${i},${x})">${l}</button>`).join('')}</div></div>`).join('')}</section>
  <section class="panel"><h2>Evidence</h2><label>Public repo URL<input type="url" ${lock ? 'disabled' : ''} value="${esc(s.repo)}" placeholder="https://github.com/you/project" oninput="projText(${p},'repo',this)" onchange="render()"></label><br><br><label>Live demo or video URL (optional)<input type="url" ${lock ? 'disabled' : ''} value="${esc(s.demo)}" placeholder="https://…" oninput="projText(${p},'demo',this)"></label><br><br><label>Interview story: ${esc(pr.story)}<textarea ${lock ? 'disabled' : ''} oninput="projText(${p},'story',this)" onchange="render()" placeholder="Situation, task, action, result, plus a trade-off you made and what you'd change.">${esc(s.story)}</textarea></label><label>External feedback (who reviewed it, and what they said)<textarea ${lock ? 'disabled' : ''} oninput="projText(${p},'review',this)" placeholder="Optional but powerful: reviewer, feedback, what you changed.">${esc(s.review)}</textarea></label>
  ${s.shipped ? `<button class="wide" onclick="unship(${p})">Reopen for edits</button>` : b.length ? `<p class="muted">To ship: ${b.map(esc).join(' · ')}</p><button class="primary wide" disabled>Mark shipped</button>` : `<button class="primary wide" onclick="ship(${p})">Mark shipped →</button>`}</section>`;
}

/* ---------- profile additions ---------- */
function planPanel() {
  let cal = WEEKS.map((_, n) => weekPassed(n) && score(n, 'pre') !== null ? Math.abs(score(n, 'chk') - score(n, 'pre')) : null).filter(x => x !== null);
  return `<section class="panel"><h2>Plan settings</h2><p class="muted">Projected finish: <strong>${fmtDate(weekTarget(25))}</strong>. At 25 h/week the path takes 26 calendar weeks. Fewer hours keeps the same order over a longer timeline; you don't lower the bar.</p>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><label>Start date<input type="date" value="${esc(S.plan.start)}" onchange="if(this.value){S.plan.start=this.value;save();render()}"></label><label>Hours per week<select onchange="S.plan.hours=+this.value;save();render()">${[10, 15, 20, 25, 30, 35, 40].map(h => `<option ${S.plan.hours === h ? 'selected' : ''} value="${h}">${h} h</option>`).join('')}</select></label><label>New cards per day<select onchange="S.plan.newPerDay=+this.value;save();render()">${[5, 8, 12, 16, 20].map(h => `<option ${S.plan.newPerDay === h ? 'selected' : ''} value="${h}">${h}</option>`).join('')}</select></label></div>
  <p style="margin-top:12px" class="muted">${passedCount()}/26 weeks passed · ${PROJECTS.filter((_, p) => shipped(p)).length}/8 projects shipped · ${Object.keys(S.cards).length} cards studied${cal.length ? ` · calibration: your pretest predictions are off by ${Math.round(cal.reduce((a, b) => a + b, 0) / cal.length * 100)} pts on average` : ''}</p></section>`;
}

render();
