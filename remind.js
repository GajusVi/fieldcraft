/* FIELDCRAFT · Phone reminders that know whether you studied, and ways to make skipping cost something.
   Delivery: ntfy (free, open-source push app for iOS and Android) on the public ntfy.sh server. There is no FIELDCRAFT server:
   this device schedules its own notifications up to 3 days ahead (ntfy's limit) with fixed sequence IDs, and cancels them
   as soon as the daily line is met. If you stop opening the app, the reminders already scheduled still fire: that is the
   point (a dead man's switch). Optional partner alerts work the same way: a "missed yesterday" message is scheduled for
   00:15 every night and only studying cancels it.
   The topic names act as passwords, so they live in their own localStorage key, outside S and progress exports. */
const RM_KEY = 'fieldcraft-remind', RM_HOST = 'https://ntfy.sh', RM_DAY = 864e5, RM_WINDOW = 3 * RM_DAY - 5 * 60e3, RM_GUARD = 8000, RM_CAP = 150;
const RM_LEVEL = { normal: ['Normal', 'Morning nudge, one reminder before dinner and a last call.'], strict: ['Strict', 'Adds urgent alerts at 23:00 and 23:35 if the line is still open.'], relentless: ['Relentless', 'Urgent alerts every 30 minutes from last call to midnight.'] };
let rmBusy = false, rmTimer = null, rmGateT = null, rmMsg = '';

(function rmCSS() {
  if (document.getElementById('rm-css')) return;
  const s = document.createElement('style'); s.id = 'rm-css';
  s.textContent = `.rm-topic{display:flex;gap:8px;align-items:center;margin:8px 0}.rm-topic code{flex:1;min-width:0;overflow-wrap:anywhere;font:600 15px var(--mono);background:var(--bg2);border:1px solid var(--line2);border-radius:var(--r);padding:10px 12px}
.rm-step{display:grid;grid-template-columns:28px 1fr;gap:10px;margin:14px 0}.rm-step>b{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);border:1px solid var(--line2);font:700 13px var(--mono)}.rm-step.done>b{background:var(--ok);color:var(--bg);border-color:var(--ok)}
.rm-list{margin:6px 0 0}.rm-list div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid var(--line);font-size:13px}.rm-list div:first-child{border-top:0}.rm-list small{white-space:nowrap}
.rm-gate{text-align:center;padding:28px 18px}.rm-gate h1{font-size:44px;margin:6px 0 8px}.rm-big{font-size:56px;line-height:1}
a.rm-a{color:var(--sig)}`;
  document.head.appendChild(s);
})();

/* ---------- local store (not exported) ---------- */
function rmStore() { try { return JSON.parse(localStorage.getItem(RM_KEY)) || {}; } catch (e) { return {}; } }
function rmSave(o) { try { localStorage.setItem(RM_KEY, JSON.stringify(o)); } catch (e) { /* storage full: reminders are best-effort */ } }
function rmTopic(pre) { const a = new Uint8Array(20); crypto.getRandomValues(a); return pre + '-' + Array.from(a, b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join(''); }
const rmOn = () => { const s = rmStore(); return !!(s.on && s.topic); };
const rmLevel = () => RM_LEVEL[rmStore().level] ? rmStore().level : 'strict';
const rmBase = () => /^https?:/.test(location.href) ? location.origin + location.pathname : '';
const rmIOSApp = () => !!(navigator.standalone); // iOS Home Screen app: links open Safari, which has separate storage
const rmPick = o => typeof drPick === 'function' ? drPick(o) : o.firm;
const rmHash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
function rmMet(day) { try { return typeof drMetOn === 'function' && S.dr ? drMetOn(day) : false; } catch (e) { return false; } }
function rmPact() { const d = typeof drPactDefault === 'function' ? drPactDefault() : { days: [], recall: '08:30', last: '21:30' }; const p = (S.dr && S.dr.pact) || null; return Object.assign(d, p || {}, { signed: !!p, recall: (p && p.recall) || d.recall || '08:30', last: (p && p.last) || '21:30' }); }
const rmHM = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? [+m[1], +m[2]] : null; };
const rmFmt = t => new Date(t).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' });

/* ---------- the plan: every notification that should be scheduled right now ---------- */
function rmPlan(now = Date.now()) {
  const st = rmStore(), out = {}, base = rmBase(), click = u => rmIOSApp() || !base ? undefined : base + u, p = rmPact(), lvl = rmLevel();
  const lo = now + 20e3, hi = now + RM_WINDOW, pOn = !!(st.pOn && st.ptopic);
  const add = (seq, to, at, m) => { const t = +at; if (!(t > lo && t < hi) || (to === 'p' && !pOn)) return; out[seq] = Object.assign({ to, t: Math.floor(t / 1000), priority: 3 }, m); };
  const lineBtn = click('#line') ? [{ action: 'view', label: '10 cards now', url: click('#line'), clear: true }] : undefined;
  const streak = typeof drStreak === 'function' ? drStreak() : 0;
  for (let i = 0; i < 4; i++) {
    const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i);
    const day = localDay(d), dk = day.replace(/-/g, ''), met = rmMet(day), wd = d.toLocaleDateString('en-GB', { weekday: 'long' });
    const at = (hm, plus = 0, addMin = 0) => { const v = rmHM(hm); if (!v) return 0; const x = new Date(d); x.setDate(x.getDate() + plus); x.setHours(v[0], v[1] + addMin, 0, 0); return x; };
    const sk = i === 0 && streak ? `your ${streak}-day streak` : 'your streak';
    const dow = ((d.getDay() + 6) % 7) + 1, sess = p.signed ? (p.days || []).findIndex(s => s.d === dow) : -1;
    if (sess >= 0 && !((S.dr && S.dr.sess && S.dr.sess[day]) > 0)) add(`d${dk}-s`, 'me', at(p.days[sess].t, 0, -10), { title: `Session ${sess + 1} of 3 at ${p.days[sess].t}`, message: 'About 2 hours. Phone in another room, laptop open, next session step first.', priority: 4, tags: ['alarm_clock'], click: click('') });
    if (met) continue;
    add(`d${dk}-m`, 'me', at(p.recall), { title: `${wd}: today's line is open`, message: `10 recall cards (about 8 minutes), one graded item, or a session step keeps ${sk}.${sess >= 0 ? ` Session block at ${p.days[sess].t} today.` : ''}`, tags: ['books'], click: click('#line'), actions: lineBtn });
    const L = rmHM(p.last) || [21, 30], lastMin = L[0] * 60 + L[1], hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    if (lastMin - 180 > 12 * 60) add(`d${dk}-e1`, 'me', at(hm(lastMin - 180)), { title: 'Line still open', message: rmPick({ brutal: 'Nothing done today. 10 cards. Now, not later.', firm: '10 cards, about 8 minutes. Do it before the evening gets away.', gentle: 'Ten cards keeps your streak going. Now is a good moment.' }), tags: ['hourglass_flowing_sand'], click: click('#line'), actions: lineBtn });
    add(`d${dk}-e2`, 'me', at(p.last), { title: 'Last call', message: rmPick({ brutal: `Miss today and ${sk} dies and your ready date slips a day.`, firm: `Today's line is still open. At midnight ${sk} resets.`, gentle: `A few cards before bed keeps ${sk}.` }), priority: 4, tags: ['warning'], click: click('#line'), actions: lineBtn });
    const late = lvl === 'relentless' ? [0, 30, 60, 90, 120, 150].map(x => lastMin + 30 + x).filter(m => m <= 23 * 60 + 50) : lvl === 'strict' ? [23 * 60, 23 * 60 + 35].filter(m => m > lastMin + 10) : [];
    late.forEach((m, j) => { const left = 24 * 60 - m; add(`d${dk}-e${3 + j}`, 'me', at(hm(m)), { title: `${left} minutes left`, message: rmPick({ brutal: `${left} minutes. 10 cards take 8. No excuse fits in the gap.`, firm: `${left} minutes until the line closes. Open it, do 10 cards, done.`, gentle: `${left} minutes left today. 10 cards is enough.` }), priority: 5, tags: ['rotating_light'], click: click('#line'), actions: lineBtn }); });
    add(`d${dk}-pa`, 'p', at('00:15', 1), { title: 'FIELDCRAFT partner alert', message: `Your partner skipped their study minimum on ${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}. Only studying cancels this message, so it's real. A short nudge from you helps.`, priority: 4, tags: ['eyes'] });
  }
  // networking: Going events (events.js)
  try {
    if (typeof evOn === 'function' && evOn() && typeof evAll === 'function') {
      const n = evInit();
      for (const e of evAll()) {
        const r = n.ev[e.id]; if (!r || r.st !== 'go' || e.annual) continue;
        const t = evT(e), en = evEndT(e); if (!t || isNaN(t)) continue;
        const k = 'v' + rmHash(e.id), u = click('#ev=' + encodeURIComponent(e.id)), time = e.allDay ? '' : t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + ' · ';
        const b = new Date(t); b.setDate(b.getDate() - 1); b.setHours(19, 0, 0, 0);
        add(`${k}-b`, 'me', b, { title: `Tomorrow: ${e.title}`.slice(0, 120), message: `${time}${e.city || ''}. Open the gameplan: prep checklist, your intro, two questions.`, tags: ['calendar'], click: u });
        const h = e.allDay ? new Date(new Date(t).setHours(8, 0, 0, 0)) : new Date(t.getTime() - 2 * 3600e3);
        add(`${k}-h`, 'me', h, { title: `${e.allDay ? 'Today' : 'In 2 hours'}: ${e.title}`.slice(0, 120), message: 'Goal: 3 real conversations, 2 follow-ups. Arrive 10 minutes early.', priority: 4, tags: ['handshake'], click: u });
        if (!(r.met && r.met.length) && !r.missed) { const a = new Date(en); a.setDate(a.getDate() + 1); a.setHours(12, 0, 0, 0); add(`${k}-a`, 'me', a, { title: `Who did you meet at ${e.title}?`.slice(0, 120), message: 'Log them in FIELDCRAFT and send the LinkedIn notes today, while they still remember you.', tags: ['memo'], click: u }); }
      }
    }
  } catch (e) { /* events are optional */ }
  // dead man's switch: if this device stops syncing, say so before the scheduled reminders run out
  const x = new Date(now); x.setDate(x.getDate() + 2); x.setHours(20, 0, 0, 0);
  const since = new Date(now).toLocaleDateString('en-GB', { weekday: 'long' });
  add('stale', 'me', x, { title: "You've gone quiet", message: `You haven't opened FIELDCRAFT since ${since}. After tonight the reminders stop until you open it again.`, priority: 4, tags: ['ghost'], click: click('#line') });
  const xp = new Date(x); xp.setHours(21, 0, 0, 0);
  add('stale-p', 'p', xp, { title: 'FIELDCRAFT partner alert', message: `Your partner hasn't opened FIELDCRAFT since ${since}: three days without studying. Their reminders have run out. Check in on them.`, priority: 4, tags: ['ghost'] });
  return out;
}

/* ---------- network ---------- */
async function rmReq(url, opt = {}) {
  const o = Object.assign({ credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }, opt);
  if (!o.keepalive && typeof AbortSignal !== 'undefined' && AbortSignal.timeout) o.signal = AbortSignal.timeout(15000);
  const r = await fetch(url, o);
  if (r.status === 429) throw new Error('ntfy.sh rate limit reached; trying again later');
  if (!r.ok) throw new Error('ntfy.sh answered ' + r.status);
  return r;
}
function rmPub(topic, seq, m, keepalive) { // JSON to the root URL as text/plain: a "simple" CORS request, UTF-8 safe
  const body = { topic, title: m.title, message: m.message, priority: m.priority || 3, tags: m.tags };
  if (seq) body.sequence_id = seq; if (m.t) body.delay = String(m.t); if (m.click) body.click = m.click; if (m.actions) body.actions = m.actions;
  return rmReq(RM_HOST + '/', { method: 'POST', body: JSON.stringify(body), keepalive: !!keepalive });
}
/* Status for the gate. iPhone Shortcuts opens links in Safari, whose storage is separate from a Home Screen app, so the gate
   link carries a private status topic: when today's line is held, this device posts "held YYYY-MM-DD" there and the gate reads it.
   ntfy keeps a message 12 h, so copies are scheduled at 11:00 and 17:00 to cover the rest of the day. */
function rmSTopic() { const s = rmStore(); if (!s.stopic) { s.stopic = rmTopic('fcs'); rmSave(s); rmSoon(1500); } return s.stopic; }
async function rmStatus(keepalive) {
  try {
    const st = rmStore(), today = localDay(); if (!st.on || !st.stopic || st.stDay === today || !rmMet(today)) return;
    st.stDay = today; rmSave(st);
    try {
      const m = { title: 'FIELDCRAFT status', message: 'held ' + today, priority: 1 };
      await rmPub(st.stopic, null, m, keepalive);
      for (const hh of [11, 17]) { const t = new Date(); t.setHours(hh, 0, 0, 0); if (t - Date.now() > 60e3) await rmPub(st.stopic, null, Object.assign({ t: Math.floor(t / 1000) }, m), keepalive); }
    } catch (e) { const s2 = rmStore(); if (s2.stDay === today) { delete s2.stDay; rmSave(s2); } }
  } catch (e) { }
}
const rmDel = (topic, seq, keepalive) => rmReq(`${RM_HOST}/${encodeURIComponent(topic)}/${encodeURIComponent(seq)}/delete`, { keepalive: !!keepalive });
const rmMsgHash = m => rmHash(JSON.stringify([m.to, m.t, m.title, m.message, m.priority, m.tags, m.click || '', m.actions ? 1 : 0]));

/* ---------- sync: make the server match the plan ---------- */
function rmSoon(ms = 4000) { clearTimeout(rmTimer); rmTimer = setTimeout(() => rmSync(), ms); }
async function rmSync(keepalive) {
  if (rmBusy) { rmSoon(5000); return; }
  if (!rmOn()) return;
  rmBusy = true;
  await rmStatus(keepalive); // first: the gate may be checking any second
  const st = rmStore();
  const today = localDay(), dk = today.replace(/-/g, ''), now = Date.now();
  st.led = st.led || {}; st.cnt = st.cnt && st.cnt.d === today ? st.cnt : { d: today, n: 0 }; st.corr = st.corr || {};
  const topicOf = to => to === 'p' ? st.ptopic : st.topic, led = st.led;
  let defer = false;
  try {
    const want = rmPlan(now);
    for (const [k, v] of Object.entries(led)) { // delivered (or due): drop from the ledger
      if (v.t * 1000 > now - 30e3 || want[k]) continue;
      if (v.to === 'me' && new RegExp(`^d${dk}-(m|e\\d)$`).test(k)) { st.dl = st.dl && st.dl.d === today ? st.dl : { d: today, s: [] }; if (!st.dl.s.includes(k)) st.dl.s.push(k); }
      if (v.to === 'p' && /^d\d{8}-pa$/.test(k) && st.pOn && st.ptopic) { // the alert went out: was that day met after all (studied offline)?
        const day = k.slice(1, 5) + '-' + k.slice(5, 7) + '-' + k.slice(7, 9);
        if (rmMet(day) && !st.corr[day]) { await rmPub(st.ptopic, null, { title: 'Correction', message: `Ignore the last alert: your partner did study on ${new Date(day + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })} (their phone was offline).`, priority: 2, tags: ['white_check_mark'] }, keepalive); st.corr[day] = 1; }
      }
      delete led[k];
    }
    for (const [k, v] of Object.entries(led)) { // cancel what is no longer wanted
      if (want[k] && want[k].to === v.to) continue;
      if (v.t * 1000 <= now + 20e3) continue; // due any second: let it fire
      if (now - v.p < RM_GUARD) { defer = true; continue; } // ntfy needs a few seconds before a fresh message can be cancelled
      await rmDel(topicOf(v.to), k, keepalive); delete led[k];
    }
    for (const [k, m] of Object.entries(want)) { // schedule what is new or changed
      const h = rmMsgHash(m); if (led[k] && led[k].h === h) continue;
      if (led[k] && now - led[k].p < RM_GUARD) { defer = true; continue; }
      if (st.cnt.n >= RM_CAP) throw new Error('Daily message budget used; continuing tomorrow');
      await rmPub(topicOf(m.to), k, m, keepalive); led[k] = { to: m.to, t: m.t, h, p: Date.now() }; st.cnt.n++;
    }
    if (rmMet(today) && st.dl && st.dl.d === today && st.dl.s.length) { for (const k of st.dl.s) await rmDel(st.topic, k, keepalive); st.dl.s = []; } // line met: clear today's nags from the drawer
    const wk = rmLastReport(); // weekly grade to the partner, once per week
    if (wk && st.pOn && st.ptopic && st.pWeek !== false && st.wk !== wk.wk && st.wkAfter && wk.wk >= st.wkAfter) { await rmPub(st.ptopic, null, { title: `Weekly grade: ${wk.g}`, message: wk.txt, priority: wk.g <= 'B' ? 2 : 3, tags: [wk.g <= 'B' ? 'chart_with_upwards_trend' : 'chart_with_downwards_trend'] }, keepalive); st.wk = wk.wk; }
    st.last = Date.now(); st.err = '';
  } catch (e) { st.err = (e && e.message) || 'Offline'; st.errAt = st.errAt || Date.now(); }
  finally {
    if (!st.err) delete st.errAt;
    const cur = rmStore(); if (cur.stopic) st.stopic = cur.stopic; if (cur.stDay) st.stDay = cur.stDay;
    rmSave(st); rmBusy = false;
    if (defer && !keepalive) rmSoon(RM_GUARD + 1500);
    if (tab === 'remind') render();
  }
}
function rmLastReport() {
  try {
    const r = S.dr && S.dr.reports; if (!r) return null; const wk = Object.keys(r).sort().pop(); if (!wk) return null; const p = r[wk];
    return { wk, g: p.g, txt: `Week of ${new Date(wk + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}: sessions ${p.sessions}/${p.target}, daily minimum ${p.line}/${p.tracked} days, modules ${p.passed}/26 (${p.behind > 0 ? p.behind + ' behind plan' : 'on plan'}).` };
  } catch (e) { return null; }
}

/* ---------- actions ---------- */
function rmSetup() { const s = rmStore(); if (!s.topic) { s.topic = rmTopic('fc'); rmSave(s); } render(); }
async function rmTest(to) {
  const s = rmStore(), topic = to === 'p' ? s.ptopic : s.topic; if (!topic) return;
  try {
    await rmPub(topic, null, to === 'p' ? { title: 'FIELDCRAFT partner alerts', message: "Test from your study partner's app. You'll hear from it only if they skip a day, go quiet for three days, or switch alerts off, plus a weekly grade.", tags: ['wave'] } : { title: 'FIELDCRAFT reminders work', message: 'You will get nudges only on days you have not studied yet. Tap "I got it" in the app to switch them on.', tags: ['tada'], click: rmIOSApp() ? undefined : rmBase() + '#remind' });
    toast(to === 'p' ? 'Test sent to your partner' : 'Test sent. Check your phone'); if (to !== 'p') { s.sent = true; rmSave(s); render(); }
  } catch (e) { toast(e.message || 'Could not reach ntfy.sh'); }
}
function rmConfirm() { const s = rmStore(); s.on = true; s.tested = true; s.since = localDay(); rmSave(s); if (typeof jobSfx === 'function') jobSfx('good', 4); toast('Reminders on. Scheduling the next 3 days…'); render(); rmSync(); }
async function rmOff() {
  const s = rmStore();
  if (!confirm(s.pOn ? 'Turn off all reminders? Your partner will be told that you switched off alerts.' : 'Turn off phone reminders on this device?')) return;
  if (s.pOn && s.ptopic) { try { await rmPub(s.ptopic, null, { title: 'FIELDCRAFT partner alert', message: `Your partner switched off their study reminders and your alerts on ${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}. Ask them why.`, priority: 4, tags: ['no_bell'] }); } catch (e) { /* best effort */ } }
  await rmCancelAll(s); s.on = false; s.pOn = false; rmSave(s); toast('Reminders off'); render();
}
const rmWaitFresh = async s => { if (Object.values(s.led || {}).some(v => Date.now() - v.p < RM_GUARD)) await new Promise(r => setTimeout(r, RM_GUARD)); };
async function rmCancelAll(s) { await rmWaitFresh(s); for (const [k, v] of Object.entries(s.led || {})) { if (v.t * 1000 < Date.now()) { delete s.led[k]; continue; } try { await rmDel(v.to === 'p' ? s.ptopic : s.topic, k); delete s.led[k]; } catch (e) { /* stays scheduled */ } } }
function rmPartnerOn() { const s = rmStore(); if (!s.ptopic) s.ptopic = rmTopic('fcp'); s.pOn = true; s.wkAfter = typeof drWeekKey === 'function' ? drWeekKey(localDay()) : localDay(); rmSave(s); toast('Partner alerts on. Send them the topic'); render(); rmSync(); }
async function rmPartnerOff() {
  if (!confirm('Turn off partner alerts? Your partner gets one last message saying you switched them off.')) return;
  const s = rmStore();
  try { await rmPub(s.ptopic, null, { title: 'FIELDCRAFT partner alert', message: `Your partner switched off your alerts on ${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}. Ask them why.`, priority: 4, tags: ['no_bell'] }); } catch (e) { /* best effort */ }
  await rmWaitFresh(s);
  for (const [k, v] of Object.entries(s.led || {})) if (v.to === 'p') { try { if (v.t * 1000 > Date.now()) await rmDel(s.ptopic, k); } catch (e) { } delete s.led[k]; }
  s.pOn = false; rmSave(s); render();
}
function rmSet(k, v) { const s = rmStore(); s[k] = v; rmSave(s); render(); rmSoon(1500); }
function rmShare() {
  const s = rmStore(), txt = `I'm studying for a career switch with an app that holds me to a daily minimum. If I skip a day, go quiet, or switch the alerts off, you'll get a notification, plus my weekly grade.\n\nTo get them: install the free ntfy app (ntfy.sh), tap +, and subscribe to this topic on ntfy.sh:\n${s.ptopic}\n\nThat's all. Feel free to give me a hard time.`;
  if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else if (typeof evCopy === 'function') evCopy(txt, 'Message'); else window.prompt('Copy:', txt);
}
function rmCopy(t) { if (typeof evCopy === 'function') evCopy(t, 'Topic'); else window.prompt('Copy:', t); }
function rmLine() { nav('home'); try { const f = typeof drFastest === 'function' ? drFastest() : null; if (f && f.go) Function(f.go)(); } catch (e) { /* home is enough */ } }

/* ---------- views ---------- */
function rmUpcoming(n = 8) { const s = rmStore(), now = Date.now(); return Object.entries(rmPlan(now)).map(([k, m]) => ({ k, ...m, ok: !!(s.led || {})[k] })).sort((a, b) => a.t - b.t).slice(0, n); }
function rmView() {
  const s = rmStore(), p = rmPact(), lvl = rmLevel(), back = `<div class="row" style="margin-bottom:10px"><button onclick="nav(VIEWS.ready ? 'ready' : 'home')">← Back</button></div>`;
  let h = back + `<div class="eyebrow">Reminders & enforcement</div><h1>Phone reminders</h1>`;
  if (!s.on) {
    h += `<section class="panel hero"><p style="margin-top:0">Your phone nags you only on days you haven't studied, more urgently as midnight gets closer. The moment you hit the daily line, today's reminders are cancelled and cleared. Set-up takes two minutes, no account.</p>
    <div class="rm-step ${s.topic ? 'done' : ''}"><b>1</b><div><strong>Install ntfy</strong><br><span class="small muted">A free, open-source notification app. </span><span class="small"><a class="rm-a" href="https://apps.apple.com/us/app/ntfy/id1625396347" target="_blank" rel="noopener">iPhone</a> · <a class="rm-a" href="https://play.google.com/store/apps/details?id=io.heckel.ntfy" target="_blank" rel="noopener">Android</a> · <a class="rm-a" href="https://f-droid.org/en/packages/io.heckel.ntfy/" target="_blank" rel="noopener">F-Droid</a></span>${s.topic ? '' : `<button class="primary wide" style="margin-top:10px" onclick="rmSetup()">I have it · next</button>`}</div></div>
    ${s.topic ? `<div class="rm-step ${s.sent ? 'done' : ''}"><b>2</b><div><strong>Subscribe to your private topic</strong><br><span class="small muted">In ntfy tap <b>+</b>, paste this topic, keep the server as ntfy.sh, Subscribe. On Android, switch on <b>Instant delivery</b> for on-time alerts.</span><div class="rm-topic"><code>${esc(s.topic)}</code><button class="job-sm" onclick="rmCopy('${esc(s.topic)}')">Copy</button></div><button class="wide" onclick="rmTest()">Send a test notification</button></div></div>
    <div class="rm-step"><b>3</b><div><strong>Got it on your phone?</strong>${s.sent ? `<button class="primary wide" style="margin-top:8px" onclick="rmConfirm()">I got it · switch reminders on</button>` : '<br><span class="small muted">Send the test first.</span>'}</div></div>` : ''}
    <p class="small muted" style="margin-bottom:0">Set this up on the device you study on: it's the one that knows when you've hit the line.</p></section>`;
  } else {
    const up = rmUpcoming(), errOld = s.err && s.errAt && Date.now() - s.errAt > 6 * 3600e3;
    h += `<section class="panel hero"><div class="row"><span class="eyebrow">On · ${esc(RM_LEVEL[lvl][0])}</span><span class="tag ${s.err ? 'warn' : 'ok'}">${s.err ? 'not synced' : s.last ? 'synced ' + esc(rmFmt(s.last)) : 'syncing…'}</span></div>
    ${s.err ? `<p class="small ${errOld ? 'job-late' : 'muted'}">${esc(s.err)}. It retries when you open the app.</p>` : ''}
    <p class="small" style="margin:8px 0 4px"><strong>${rmMet(localDay()) ? 'Today’s line is held: no more nags today.' : 'Today’s line is open: reminders are armed.'}</strong></p>
    <div class="rm-list">${up.length ? up.map(m => `<div><span>${esc(m.title)}${m.to === 'p' ? ' <span class="tag">partner</span>' : ''}</span><small class="muted">${esc(rmFmt(m.t * 1000))}${m.ok ? '' : ' · pending'}</small></div>`).join('') : '<div><span class="muted">Nothing scheduled.</span></div>'}</div>
    <div class="wrap" style="margin-top:12px"><button class="job-sm" onclick="rmSync()">Sync now</button><button class="job-sm" onclick="rmTest()">Send a test</button><button class="job-sm danger" onclick="rmOff()">Turn off</button></div></section>
    <section class="panel"><h2>How hard to push</h2><div class="seg">${Object.entries(RM_LEVEL).map(([k, v]) => `<button class="${lvl === k ? 'on' : ''}" onclick="rmSet('level','${k}')">${v[0]}</button>`).join('')}</div><p class="small muted">${esc(RM_LEVEL[lvl][1])}</p>
    <p class="small">Times come from your contract: morning ${esc(p.recall)}, last call ${esc(p.last)}${p.signed ? `, sessions ${p.days.map(d => (typeof DR_WD !== 'undefined' ? DR_WD[d.d - 1] : d.d) + ' ' + d.t).join(', ')}` : ''}. ${typeof drTone === 'function' ? `Tone: ${esc((DR_TONES[drTone()] || ['firm'])[0])}.` : ''}</p><button class="wide" onclick="nav('pact')">${p.signed ? 'Change times in the contract' : 'Sign the contract to add session reminders'}</button></section>`;
  }
  // enforcement
  h += `<section class="panel"><h2>Make skipping cost something</h2>
  <p class="small"><strong>1 · Partner alerts.</strong> Someone you'd hate to disappoint gets a notification at 00:15 whenever you miss a day. It's scheduled every night and only studying cancels it. They also hear if you go quiet for three days or switch alerts off, and they get your weekly grade.</p>
  ${!s.on ? '<p class="small muted">Switch reminders on first.</p>' : s.pOn ? `<div class="rm-topic"><code>${esc(s.ptopic)}</code><button class="job-sm" onclick="rmShare()">Send to partner</button></div><p class="small muted">They install ntfy and subscribe to this topic. Nothing else.</p><label class="small" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" ${s.pWeek !== false ? 'checked' : ''} onchange="rmSet('pWeek',this.checked)"> Send them my weekly grade</label><div class="wrap"><button class="job-sm" onclick="rmTest('p')">Send them a test</button><button class="job-sm danger" onclick="rmPartnerOff()">Turn off partner alerts</button></div>` : `<button class="wide" onclick="rmPartnerOn()">Set up partner alerts</button>`}
  <p class="small" style="margin-top:16px"><strong>2 · The gate.</strong> Make your phone open FIELDCRAFT whenever you open Instagram, TikTok or YouTube. If today's line isn't done, it asks for 10 cards first. Skipping is possible but slow, and it's counted.</p><button class="wide" onclick="nav('gate')">Open the gate and set it up</button>
  <p class="small" style="margin-top:16px"><strong>3 · Blunt tone.</strong> ${typeof DR_TONES !== 'undefined' ? `<span class="seg" style="display:inline-flex;margin-left:6px">${Object.entries(DR_TONES).map(([k, v]) => `<button class="${typeof drTone === 'function' && drTone() === k ? 'on' : ''}" onclick="drToneSet('${k}');rmSoon(1500)">${v[0]}</button>`).join('')}</span>` : ''}</p>
  <p class="small" style="margin-top:16px"><strong>4 · Calendar backup.</strong> Fixed alarms for your sessions, morning recall and last call. They fire whether or not you've studied, but they work with no internet.</p>${typeof drICSDownload === 'function' ? '<button class="wide" onclick="drICSDownload()">Calendar reminders (.ics)</button>' : ''}</section>
  <details class="panel"><summary>How it works and privacy</summary><p class="small">This device schedules the next three days of notifications on ntfy.sh, the free public server of the open-source ntfy project. Each one has a fixed ID, so when you hit the line FIELDCRAFT cancels the rest of today's and clears the ones already shown. ntfy schedules at most 3 days ahead, which is why opening the app keeps the reminders going. If you stop, the ones already scheduled still fire, then a last "you've gone quiet" message.</p>
  <p class="small">Messages hold only the text you see in the list above: no name, email or progress export. Your topic works like a password, since anyone who knows it can send you notifications. It's kept on this device, outside progress exports. ${rmIOSApp() ? 'On an iPhone Home Screen app, tapping a notification would open Safari (separate storage), so these notifications have no link: open FIELDCRAFT yourself.' : ''}</p>
  ${s.topic && !s.on ? `<button class="job-sm" onclick="if(confirm('Start over with a new topic?')){const s=rmStore();delete s.topic;delete s.sent;rmSave(s);render()}">New topic</button>` : ''}</details>`;
  app.innerHTML = h;
}

let rmGateCode = '', rmGateRemote = null; // gate opened through a status link in a browser without this device's reminders (iPhone: Shortcuts → Safari)
function rmGateCheck() {
  const code = rmGateCode, d = localDay(); rmGateRemote = { state: 'loading' };
  fetch(`${RM_HOST}/${encodeURIComponent(code)}/json?poll=1&since=all`, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(t => { const met = t.split('\n').some(l => { try { const m = JSON.parse(l); return m.event === 'message' && m.message === 'held ' + d; } catch (e) { return false; } }); rmGateRemote = { state: met ? 'met' : 'open' }; })
    .catch(() => { rmGateRemote = { state: 'err' }; })
    .finally(() => { if (tab === 'gate' && code === rmGateCode) render(); });
}
function rmGateView() {
  clearInterval(rmGateT);
  const s = rmStore(), remote = !!rmGateCode && s.stopic !== rmGateCode;
  if (remote && !rmGateRemote) rmGateCheck();
  const rs = remote ? rmGateRemote.state : '', met = remote ? rs === 'met' : rmMet(localDay());
  const wk = Object.entries(s.skips || {}).filter(([d]) => d > (typeof drAdd === 'function' ? drAdd(localDay(), -7) : '')).reduce((a, [, n]) => a + n, 0);
  const streak = !remote && typeof drStreak === 'function' ? drStreak() : 0, home = 'Open FIELDCRAFT from your Home Screen and do 10 cards (about 8 minutes).';
  if (s.on && !s.stopic) rmSTopic();
  const url = rmBase() + '#gate' + (s.on ? '=' + rmStore().stopic : '');
  let h = `<section class="panel rm-gate">`;
  if (rs === 'loading') h += `<div class="eyebrow">The gate</div><h1>Checking…</h1><p>Looking up today’s progress.</p>`;
  else if (met) h += `<div class="rm-big">✓</div><h1>Done today</h1><p>Today’s line is held${streak ? ` · ${streak}-day streak` : ''}. Go ahead, you earned it.</p>${remote ? '' : `<button class="wide" onclick="nav('home')">Open FIELDCRAFT</button>`}`;
  else if (rmMsg === 'skipped') h += `<div class="rm-big">·</div><h1>Skipped</h1><p>That’s ${wk} skip${wk === 1 ? '' : 's'} this week. The reminders keep coming until the line is done.</p>${remote ? `<p>${home}</p>` : `<button class="primary wide" onclick="rmMsg='';rmLine()">Fine, 10 cards</button>`}`;
  else h += `<div class="eyebrow">The gate</div><h1>${rs === 'err' ? 'Couldn’t check.' : 'Not yet.'}</h1><p>${remote ? (rs === 'err' ? 'No connection to the status check. If you haven’t studied today: ' : 'Today’s line is still open. ') + home : esc(typeof drStakes === 'function' && typeof drLine === 'function' && typeof drReady === 'function' ? (() => { try { return drStakes(drLine(), streak, drReady(drT())); } catch (e) { return 'Today’s line is still open.'; } })() : 'Today’s line is still open.')}</p>
    ${remote ? `<button class="wide" onclick="rmGateRemote=null;render()">Just did it · check again</button>` : '<button class="primary wide" onclick="rmLine()">10 cards now (about 8 minutes)</button>'}
    <button class="wide" id="rm-skip" style="margin-top:10px" disabled onclick="rmSkip()">Let me through (20)</button>${wk ? `<p class="small muted" style="margin-top:10px">${wk} skip${wk === 1 ? '' : 's'} this week.</p>` : ''}`;
  h += `</section>`;
  if (remote) h += `<p class="small muted center">Checked through your private gate link. Your progress stays in the FIELDCRAFT app on your Home Screen.</p>`;
  else h += `<details class="panel"><summary>Set up the gate on your phone</summary>
  ${s.on ? '' : '<p class="small"><strong>Switch phone reminders on first.</strong> The gate link then carries a private status code, so it works even though Shortcuts opens Safari.</p>'}
  <p class="small"><strong>iPhone (Shortcuts app):</strong> Automation → New Automation → App → pick Instagram, TikTok, YouTube and anything else you lose time in → <b>Is Opened</b> → <b>Run Immediately</b> → New Blank Automation → add <b>Open URLs</b> with:</p><div class="rm-topic"><code>${esc(url)}</code><button class="job-sm" onclick="rmCopy('${esc(url)}')">Copy</button></div>
  ${s.on ? '<p class="small muted">Keep using FIELDCRAFT from your Home Screen. Shortcuts opens the link in Safari, which can’t see the app’s progress, so the link carries a private status code: when you hit the line, FIELDCRAFT posts “done today” to it through ntfy and the gate checks that. Nothing else is sent. Keep the link to yourself.</p>' : ''}
  <p class="small"><strong>Android:</strong> there’s no built-in equivalent. A free automation app such as MacroDroid does it: trigger <b>Application Launched</b> (pick the apps), action <b>Open Website</b> with the link above. Digital Wellbeing’s app timers are a blunter alternative.</p></details>
  <p class="center"><button class="jl-link" onclick="nav('remind')">Reminders & enforcement</button></p>`;
  app.innerHTML = h;
  if (!met && rmMsg !== 'skipped' && rs !== 'loading') { let n = 20; rmGateT = setInterval(() => { const b = document.getElementById('rm-skip'); if (!b || tab !== 'gate') { clearInterval(rmGateT); return; } n--; if (n <= 0) { clearInterval(rmGateT); b.disabled = false; b.textContent = 'Let me through (counts as a skip)'; } else b.textContent = `Let me through (${n})`; }, 1000); }
}
function rmSkip() { const s = rmStore(), d = localDay(); s.skips = s.skips || {}; s.skips[d] = (s.skips[d] || 0) + 1; for (const k of Object.keys(s.skips)) if (k < (typeof drAdd === 'function' ? drAdd(d, -30) : '')) delete s.skips[k]; rmSave(s); rmMsg = 'skipped'; render(); }

/* ---------- Home card ---------- */
function rmHQCard() {
  try {
    const s = rmStore();
    if (s.on) {
      if (s.err && s.errAt && Date.now() - s.errAt > 6 * 3600e3) return `<section class="panel tap job-over" onclick="nav('remind')"><div class="row"><span class="eyebrow">Reminders · not synced</span><span class="tag warn">check</span></div><div class="small" style="margin-top:6px">${esc(s.err)}</div></section>`;
      return '';
    }
    if (s.snooze && s.snooze > localDay()) return '';
    return `<section class="panel tap" onclick="nav('remind')"><div class="row"><span class="eyebrow">Phone reminders · off</span><button class="jl-link" onclick="event.stopPropagation();rmSet('snooze',typeof drAdd==='function'?drAdd(localDay(),7):'9999')">Not now</button></div><div class="small" style="margin-top:6px"><strong>Get nagged only on days you haven't studied.</strong> <span class="muted">Two minutes to set up, plus optional partner alerts.</span></div></section>`;
  } catch (e) { return ''; }
}

/* ---------- boot: deep links from notifications, sync triggers ---------- */
function rmRoute() {
  const h = decodeURIComponent(location.hash || '').replace(/^#/, ''); if (!h) return;
  const clear = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } };
  if (h === 'line') { clear(); rmLine(); }
  else if (h === 'gate' || h === 'remind') { clear(); rmMsg = ''; rmGateCode = ''; nav(h); }
  else if (/^gate=fcs-[a-z2-9]{20}$/.test(h)) { clear(); rmMsg = ''; rmGateCode = h.slice(5); rmGateRemote = null; if (rmStore().stopic !== rmGateCode && typeof drCloseAll === 'function') drCloseAll(); nav('gate'); }
  else if (h.startsWith('ev=') && typeof evOpen === 'function') { clear(); evOpen(h.slice(3)); }
}
(function rmBoot() {
  if (typeof save === 'function' && !save.__rm) { const orig = save; const w = function () { const r = orig.apply(this, arguments); try { if (rmOn()) rmSoon(); } catch (e) { } return r; }; w.__rm = true; save = w; } // any progress change → re-plan
  window.addEventListener('hashchange', rmRoute);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && rmOn()) { if (rmBusy) rmStatus(true); rmSync(true); } else if (document.visibilityState === 'visible' && rmOn()) rmSoon(1500); });
  setInterval(() => { if (rmOn() && document.visibilityState === 'visible') rmSync(); }, 10 * 60e3);
  setTimeout(() => { rmRoute(); if (rmOn()) rmSync(); }, 600);
})();

VIEWS.remind = rmView; VIEW_NAV.remind = 'home';
VIEWS.gate = rmGateView; VIEW_NAV.gate = 'home';
