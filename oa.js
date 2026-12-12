/* FIELDCRAFT · OA Gym: practice for timed online coding assessments (Palantir's FDSE process opens
   with one, reported as ~90 minutes for three tasks: a coding problem, a SQL query and a REST API task).
   Items are the `oa` bank (items/oa.json): kept out of module exams and the Arena, rated like any item.
   A mock runs under assessment conditions: one clock, no verdicts until the end, no AI help. */
const OA_TYPES = { code: ['Coding', 'Arrays, strings, hash maps, sorting, two pointers, stacks'], sql: ['SQL', 'Joins, anti-joins, GROUP BY, window functions, CTEs, NULLs'], api: ['API task', 'Pagination, retries on 429 / 5xx, joining endpoints, summaries'] };
const OA_MIN = 90, OA_PASS = 0.7;
let oaTimer = null;

const oaItems = () => (typeof ITEMS !== 'undefined' ? ITEMS : []).filter(i => i.oa);
const oaOpenAt = i => weekOpen(i.m) || weekPassed(i.m);
const oaAvail = t => oaItems().filter(i => (!t || i.oa === t) && oaOpenAt(i));
const oaNextUnlock = t => { const l = oaItems().filter(i => i.oa === t && !oaOpenAt(i)).map(i => i.m); return l.length ? Math.min(...l) : null; };
function oaState() { S.oa = S.oa || { hist: [] }; return S.oa; }
function oaPick(t, n, exclude = []) { // near your level (+50), unseen or least recently seen first
  const sc = i => (lastSeen(i.id) ? 1 + (Date.now() - lastSeen(i.id) < 7 * DAY ? 2 : 0) : 0) + Math.abs(i.d - (cur(i.sk).r + 50)) / 200 + Math.random() * 0.6;
  return oaAvail(t).filter(i => !exclude.includes(i.id)).map(i => [sc(i), i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1].id);
}
const oaMockReady = () => Object.keys(OA_TYPES).every(t => oaAvail(t).length);

function oaClock() {
  if (!RUN || !RUN.deadline) return '';
  const ms = Math.max(0, RUN.deadline - Date.now()), m = Math.floor(ms / 60000), s = Math.floor(ms % 60000 / 1000);
  return `${m}:${String(s).padStart(2, '0')}`;
}
function oaTick() {
  const R = RUN;
  if (!R || R.kind !== 'oa' || R.done) { clearInterval(oaTimer); oaTimer = null; return; }
  const el = document.getElementById('oa-clock'), left = R.deadline - Date.now();
  if (el) { el.textContent = oaClock(); el.classList.toggle('late', left < 10 * 60e3); }
  if (left <= 0) { R.timeUp = true; if (R.busy) return; finishRun(true); tab = 'quiz'; render(); }
}
function oaHeld() {
  const last = RUN.pos + 1 >= RUN.ids.length;
  return `<div class="feedback ref" role="status"><p class="small" style="margin:0"><strong>Submitted.</strong> As in the real assessment, you see results at the end. ${last ? '' : 'Move on; you can’t come back to this task.'}</p></div>
  <div class="qdock"><button class="primary wide go" onclick="qNext()"><span>${last ? 'Finish and see results' : 'Next task'}</span><span class="arrow">${icon('arrow', 20)}</span></button></div>`;
}

function oaGo(kind, ids) {
  startRun(kind, null, ids);
  if (kind === 'oa' && RUN) { RUN.deadline = Date.now() + OA_MIN * 60e3; clearInterval(oaTimer); oaTimer = setInterval(oaTick, 1000); render(); }
}
function oaPrep(kind, ids) { // load the grader before the clock starts
  if (!ids.length) return toast('No tasks unlocked for this yet.');
  const its = ids.map(id => ITEM[id]), py = its.filter(i => i.type === 'py'), sql = its.some(i => i.type === 'sql');
  if ((!py.length || gwLoaded.py) && (!sql || gwLoaded.sql)) return oaGo(kind, ids);
  const token = ++prepSeq; examPrep = 'oa';
  app.innerHTML = `<section class="panel hero center"><div class="eyebrow">OA Gym</div><h2>Loading the grader…</h2><p class="muted">Code runs on your phone. The first load needs a connection and can take up to a minute. ${kind === 'oa' ? 'The clock starts when it’s ready.' : ''}</p></section>`;
  Promise.all([py.length ? gw('pkgs', { code: py.map(pkgSrc).join('\n') }, 'py', 120000) : null, sql ? gw('warm', { lang: 'sql' }, 'sql', 120000) : null])
    .then(() => { if (token !== prepSeq) return; examPrep = false; oaGo(kind, ids); })
    .catch(e => { if (token !== prepSeq) return; examPrep = false; toast('Couldn’t load the grader (' + e.message + '). It needs a connection the first time.'); nav('oaGym'); });
}
function oaMock() {
  if (!oaMockReady()) return toast('The full mock unlocks once all three task types are open.');
  oaPrep('oa', ['code', 'sql', 'api'].map(t => oaPick(t, 1)[0]));
}
function oaDrill(t) { oaPrep('drill', oaPick(t, t === 'code' ? 2 : 1)); }

function oaFinish(R, forfeit) {
  clearInterval(oaTimer); oaTimer = null;
  const sc = R.ids.length ? R.ids.reduce((a, _, i) => a + (R.res[i]?.s || 0), 0) / R.ids.length : 0;
  R.score = sc; R.forfeit = forfeit; R.mins = Math.round((Date.now() - R.t0) / 60000);
  if (R.kind === 'oa') {
    const st = oaState(), pct = Math.round(sc * 100);
    st.hist.push([Date.now(), pct, R.mins, R.ids.map((id, i) => [id, Math.round((R.res[i]?.s || 0) * 100)])]);
    st.hist = st.hist.slice(-30); st.best = Math.max(st.best || 0, pct); save();
    const x = Math.round(60 * sc); if (x) gain(x, { silent: true });
    if (sc >= OA_PASS) setTimeout(() => { SFX.fanfare(); if (typeof confetti === 'function') confetti(); }, 250);
  }
}
function oaDoneHead(R) {
  const sc = Math.round((R.score || 0) * 100), need = Math.round(OA_PASS * 100), pass = R.score >= OA_PASS;
  if (R.kind === 'drill') {
    const right = R.res.filter(r => r && r.s >= .999).length;
    return [`<div class="eyebrow">OA drill · ${R.mins} min</div><div class="big-num"><span data-count="${right}">${right}</span><small>/ ${R.ids.length}</small></div><h2>${right === R.ids.length ? 'Clean.' : 'Read the reference solutions below, then re-solve the misses tomorrow from a blank editor.'}</h2>`,
      `<button class="primary wide go" onclick="oaDrill('${ITEM[R.ids[0]].oa}')"><span>Another ${esc(OA_TYPES[ITEM[R.ids[0]].oa][0])} drill</span><span class="arrow">${icon('arrow', 20)}</span></button>`, right === R.ids.length ? 'pass' : ''];
  }
  return [`<div class="eyebrow">OA mock · ${R.mins} of ${OA_MIN} min${R.timeUp ? ' · time ran out' : ''}</div><div class="big-num"><span data-count="${sc}">${sc}</span><small>%</small></div><div class="scorebar"><i style="width:${sc}%"></i><b style="left:${need}%" data-l="${need}% target"></b></div>
    <h2>${pass ? 'Assessment-ready on this draw.' : `Below the ${need}% target.`}</h2><p class="muted">${pass ? 'Do one more on a different day before you apply: one good draw can be luck, two is a pattern.' : 'Find the weakest task type below, drill it for a week (AI off), then take another mock.'}${R.forfeit && !R.timeUp ? ' Unanswered tasks scored 0.' : ''}</p>`,
    `<button class="primary wide" onclick="RUN=null;nav('oaGym')">Back to the OA Gym</button>`, pass ? 'pass' : 'fail'];
}

function oaHubCard(card) {
  const n = oaAvail().length, st = oaState(), last = st.hist[st.hist.length - 1];
  const first = oaItems().length ? Math.min(...oaItems().map(i => i.m)) + 1 : 2;
  return card("nav('oaGym')", '⏱', 'OA Gym', n ? `${n}/${oaItems().length} tasks unlocked${last ? ` · last mock ${last[1]}%` : oaMockReady() ? ' · full mock ready' : ''}` : `Timed coding assessments · opens in Module ${first}`);
}

function oaGym() {
  const st = oaState(), all = oaItems(), ready = oaMockReady(), best = st.best || 0;
  let h = jobBack() + `<div class="eyebrow">Interview prep · AI off</div><h1>OA Gym</h1>
  <p class="muted">Palantir's Forward Deployed Software Engineer process opens with a timed online assessment, reported as about ${OA_MIN} minutes for three tasks: a coding problem, a SQL query and a REST API task. No AI help. Many other FDE loops (n8n, Cohere, Sardine) use a similar take-home or live build. This gym trains that format.</p>`;
  if (!all.length) { app.innerHTML = h + `<section class="panel"><p class="muted">The task bank isn't loaded.</p></section>`; return; }
  h += `<section class="panel hero"><div class="row"><h2 style="margin:0">Full mock</h2>${best ? `<span class="tag ${best >= OA_PASS * 100 ? 'ok' : 'warn'}">best ${best}%</span>` : ''}</div>
    <p class="small muted" style="margin:8px 0 12px">${OA_MIN} minutes · 1 coding + 1 SQL + 1 API task near your level · no verdicts until the end · target ${Math.round(OA_PASS * 100)}%. Two mocks at ${Math.round(OA_PASS * 100)}%+ on different days, then apply.</p>
    ${ready ? `<button class="primary wide go" onclick="oaMock()"><span>Start a ${OA_MIN}-minute mock</span><span class="arrow">${icon('arrow', 20)}</span></button><p class="small muted" style="margin:8px 0 0">Set aside the full ${OA_MIN} minutes. Leaving ends the mock.</p>` : `<p class="stake">${icon('lock', 16)}<span>Unlocks when all three task types are open (API tasks open in Module ${(oaNextUnlock('api') ?? 8) + 1}). Drill what's open meanwhile.</span></p>`}
    ${st.hist.length ? `<div class="sec" style="margin:14px 0 4px"><span class="eyebrow">Recent mocks</span></div>${st.hist.slice(-5).reverse().map(([t, p, m, its]) => `<div class="row small" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(fmtDate(new Date(t)))}</span><span class="muted">${(its || []).map(([id, s]) => `${esc((OA_TYPES[ITEM[id]?.oa] || ['?'])[0])} ${s}%`).join(' · ')}</span><b class="mono ${p >= OA_PASS * 100 ? 'job-okc' : ''}">${p}%</b></div>`).join('')}` : ''}</section>`;
  h += `<div class="sec"><span class="eyebrow">Drills by type</span><small class="muted">feedback after each task</small></div>`;
  h += Object.entries(OA_TYPES).map(([t, [label, what]]) => {
    const av = oaAvail(t), tot = all.filter(i => i.oa === t).length, done = av.filter(i => S.il[i.id]).length, nx = oaNextUnlock(t);
    return `<section class="panel"><div class="row"><h3 style="margin:0">${label}</h3><small class="mono muted">${av.length}/${tot} open · ${done} tried</small></div><p class="small muted" style="margin:6px 0 10px">${what}</p>
      ${av.length ? `<button class="wide" onclick="oaDrill('${t}')">${t === 'code' ? 'Drill 2 coding problems' : `Drill 1 ${label} task`}</button>` : ''}${nx !== null ? `<small class="muted">${av.length ? 'More' : 'Opens'} in Module ${nx + 1}.</small>` : ''}</section>`;
  }).join('');
  h += `<details class="panel"><summary>How to practise for an OA</summary><ul class="clean small">
    <li>Turn AI autocomplete off, in the gym and in your editor. The assessment won't have it.</li>
    <li>Read the whole task, write 2–3 edge cases first (empty input, ties, duplicates), then code.</li>
    <li>Get a correct brute force passing before optimising. A working O(n²) beats an unfinished O(n).</li>
    <li>For API tasks: handle pagination, 429 with retry-after, bounded retries on 5xx, and no retries on 4xx. Count your calls.</li>
    <li>Missed one? Read the reference, close it, and re-solve it from a blank editor the next day.</li>
    <li>Tasks count toward your Algorithms, SQL and Engineering ratings, like any rated item.</li></ul></details>`;
  app.innerHTML = h;
}

(function oaCSS() {
  if (document.getElementById('oa-css')) return;
  const s = document.createElement('style'); s.id = 'oa-css';
  s.textContent = `.qclock{font:700 15px var(--mono);padding:4px 10px;border:1px solid var(--line2);border-radius:999px;color:var(--ink);background:var(--bg2);min-width:64px;text-align:center}.qclock.late{color:var(--sig2);border-color:var(--amb-b)}`;
  document.head.appendChild(s);
})();

VIEWS.oaGym = oaGym; VIEW_NAV.oaGym = 'jobs';
