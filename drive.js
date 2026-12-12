/* FIELDCRAFT drive layer: accountability + apply-readiness. Loads after interview.js and before fx.js (tools/MODULES.md).
   Owns S.dr. Public: drHQ() (status block for the top of HQ), drReady(target) (one honest answer to "am I ready to apply,
   and when?"), views 'ready' (Ready to apply?) and 'pact' (commitment contract), drICS() (calendar reminders).
   Gate thresholds cite research/roles-ds.md (DS §n) and research/roles-fde.md (FDE §n). */

const DR_DAY = 864e5, DR_WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], DR_BYDAY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
const DR_TONES = { brutal: ['Brutal', 'Blunt and cost-focused: facts and consequences, no cushioning. You asked for this.'], firm: ['Firm', 'Direct and short: the miss, the cost, the fix.'], gentle: ['Gentle', 'The same facts, softer framing.'] };
const DR_VERDICT = { 'not-yet': ['Not yet', ''], stretch: ['Stretch now', 'warn'], apply: ['Apply', 'ok'] };
const DR_W = { skills: 0.4, proof: 0.25, interview: 0.2, search: 0.15 };
// Proven-rating points per completed ~2 h session once a skill's modules are behind you. Calibrated so the plan reaches a
// 1350 proven composite (from the 700 starting point) at the end of Module 12, which is how the curriculum is designed.
const DR_PER_UNIT = 9;
const drIdx = (re, fb) => { const i = (typeof WEEKS !== 'undefined' ? WEEKS : []).findIndex(w => re.test(w.t)); return i >= 0 ? i : fb; };
const DR_M12 = drIdx(/job-ready sprint/i, 11), DR_M10 = drIdx(/LLM API/i, 9), DR_MDC = drIdx(/decomposition/i, 10);
const DR_PLLM = (() => { const i = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).findIndex(p => /LLM|RAG/.test(p.skills || '')); return i >= 0 ? i : 6; })();
const DR_PLLM_U = ((typeof PROJECTS !== 'undefined' && PROJECTS[DR_PLLM] ? PROJECTS[DR_PLLM].week : 21) + 1) * 6;
const DR_CFG = {
  ds: {
    mods: DR_M12 + 1, proj: [4, 2], comp: [1350, 1200], strat: [1400, 1250], reps: [15, 6], ai: 1250,
    floors: {
      sql: [1350, 1250, 'Palantir’s technical screen and invented-SQL learning round, and Scale’s live SQL screen, assume you write joins and aggregations unaided. SQL is the largest gap the loops test (DS §4.1, §6).'],
      py: [1200, 1100, 'Palantir DS online assessments include an API question and a LeetCode-style item; the 12-month bar is 50–100-line scripts written without AI (DS §4.1, §7).'],
    },
  },
  fde: {
    mods: DR_PLLM_U / 6, proj: [5, 2], comp: [1350, 1200], strat: [1300, 1200], reps: [10, 4], ai: 1300,
    floors: {
      py: [1350, 1250, 'The AI-free online assessment is a coding problem, an SQL query and a paginated REST task in ~90 minutes. Unaided Python is the critical path (FDE §4, §5, §10).'],
      eng: [1300, 1150, 'Re-engineering rounds hand you 200–1,000 lines of unseen code to debug and speed up while narrating; OAs include REST pagination (FDE §4, §5).'],
      algo: [1250, 1100, 'The junior bar is LeetCode easy→medium in Python (hash maps, two pointers, BFS, binary search); Google’s FDE II loop is more algorithmic (FDE §4, §5).'],
    },
  },
};
// Doors from data/roles.js, nearest first. tier 1–2 = realistic first jobs inside ~12 months; 3–4 = experienced hires.
const DR_DOORS = {
  'palantir-ds-vilnius': { tier: 1, name: 'Palantir · Vilnius', note: 'Nearest door: your city, entry level, and the estimated €2.4–5.6k/month band overlaps your €3.6–5k target. Check clearance eligibility and 70–90% travel against university. Verify the posting is live (DS §1, §6).' },
  'palantir-ds': { tier: 1, name: 'Palantir · London', title: 'Deployment Strategist · entry level / New Grad', note: 'London and UK Government DS postings are tagged entry level and New Grad DS reqs exist. Time it to your graduation window; UK roles need visa sponsorship (DS §1, §4.1; FDE §8).' },
  'mistral-ads': { tier: 1, name: 'Mistral AI · Paris / London', title: 'Associate AI Deployment Strategist', note: 'Early-career Associate level in the EU. The Business Acumen round is home turf for a PE analyst; bring 2–3 small LLM builds for the technical side (DS §4.2, §7).' },
  'eu-ai-startup-fde': { tier: 1, stretch: true, name: 'EU AI startups · Berlin / Munich / Amsterdam / Remote-EU', title: 'Forward Deployed / Applied AI Engineer', note: 'The most realistic first FDE job: posted bands €50–80k, and fintech or finance-workflow AI values a PE background. Three solid projects and a live demo close most of the gap (FDE §2, §8, §10).' },
  'palantir-fdse': { tier: 2, name: 'Palantir · London / Vilnius', title: 'Forward Deployed Software Engineer (New Grad)', note: 'AI-free OA, decomposition, learning and re-engineering rounds. If coding isn’t at the bar yet, enter as a Deployment Strategist in the same office (FDE §4, §7).' },
  'northslope-fdse-ng': { tier: 2, stretch: true, name: 'Northslope · London', title: 'FDSE, New Grad (Palantir partner)', note: 'Less selective than Palantir with the same Foundry and client exposure. Needs new-grad status and UK work authorisation (FDE §7).' },
  'google-cloud-fde-ii': { tier: 2, minMonth: 12, name: 'Google Cloud · Dublin', title: 'Forward Deployed Engineer II (GenAI)', note: 'Lowest stated bar of any big-tech FDE role (1 year of Python), EU-based, and even the lower €76k band clears your target. More algorithmic coding than Palantir (FDE §2, §4).' },
  'anthropic-associate-applied-ai': { tier: 2, stretch: true, cohort: true, name: 'Anthropic · London', title: 'Associate, Applied AI (rotational)', note: 'The realistic Anthropic door within 12–18 months: business discovery plus hands-on Claude building. Apply the moment a cohort opens, even at stretch level (FDE §0, §8, §10).' },
  'elevenlabs-ds': { tier: 3, when: 'Month 12–24', note: 'Remote-EU, but asks for 3+ years customer-technical work and agent skills. Target after shipping agent projects.' },
  'hebbia-ai-strategist': { tier: 3, when: 'After ~1 yr full-time PE', note: 'Closest domain fit of all; asks 1–5 years front-office finance. London on-site.' },
  'sierra-agent-strategist': { tier: 3, when: 'Month 18–24', note: 'Live agent-building round and senior pay signal a few years of operating experience. Stretch target.' },
  'rogo-forward-deployed': { tier: 4, when: 'After 2–3 yrs front office', note: 'Direct domain match but asks 3+ years at top-tier firms. Network now.' },
  'databricks-ds': { tier: 4, when: 'Second job', note: 'Wants 2+ years as a DS or startup builder. Use its job description as the template for great.' },
  'databricks-ai-fde': { tier: 4, when: 'After a first data role', note: 'Asks 4+ years; a stepping-stone target after analytics engineering.' },
  'anthropic-applied-ai': { tier: 4, when: '2–3 yrs as DS/FDE first', note: 'The dream: business-facing Applied AI roles want 3–5+ years of customer-facing technical delivery.' },
  'anthropic-fde': { tier: 4, when: '2–4 yrs out', note: 'Asks 4+ years. Route: the Associate program or an FDE job elsewhere, plus visible Claude building.' },
  'openai-fde': { tier: 4, when: '3+ yrs out', note: 'Asks 5+ years; no new-grad FDE track found.' },
};
let drMemo = {}, drQ = [], drBooted = false, drSig = '';

/* ---------- small utilities ---------- */
const drD = s => new Date(s + 'T00:00');
const drAdd = (s, n) => { const d = drD(s); d.setDate(d.getDate() + n); return localDay(d); };
const drDiff = (a, b) => Math.round((drD(b) - drD(a)) / DR_DAY); // days from a to b
const drPlus = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
const drDays = (a, b) => Math.round((+b - +a) / DR_DAY);
const drClamp = x => Math.max(0, Math.min(1, x));
const drAvg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const drWords = t => typeof words === 'function' ? words(t) : String(t || '').trim().split(/\s+/).filter(Boolean).length;
const drWeekKey = (s = localDay()) => { const d = drD(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return localDay(d); };
function drFmt(d) { if (d === null || d === undefined) return '—'; const x = new Date(+d); return x.toLocaleDateString(undefined, x.getFullYear() === new Date().getFullYear() ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' }); }
const drFmtS = d => new Date(+d).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const drFmtM = d => new Date(+d).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
const drSpan = n => n < 14 ? `${n} day${n === 1 ? '' : 's'}` : n < 70 ? `${Math.round(n / 7)} weeks` : `${Math.round(n / 30.4)} months`;
const drIn = d => { const n = drDays(drD(localDay()), d); return n <= 0 ? 'now' : 'in ' + drSpan(n); };
const drTone = () => (S.dr && DR_TONES[S.dr.tone]) ? S.dr.tone : 'brutal';
const drPick = o => o[drTone()] !== undefined ? o[drTone()] : o.brutal;
const drCanSound = () => !navigator.userActivation || navigator.userActivation.hasBeenActive;
function drSfx(k, a) { try { if (typeof SFX !== 'undefined' && SFX[k] && drCanSound()) SFX[k](a); } catch (e) { } }
function drBuzz(p) { try { if (typeof buzz === 'function' && drCanSound()) buzz(p); } catch (e) { } } // vibrate needs a prior tap, like audio
function drToast(m) { if (typeof toast === 'function') toast(m); }
const drT = () => DR_CFG[S.target] ? S.target : 'ds';
const drTitle = t => (typeof TARGETS !== 'undefined' && TARGETS[t] ? TARGETS[t].t : t.toUpperCase());

/* ---------- state ---------- */
function drInit() {
  const t = localDay(), d = S.dr = S.dr || {};
  if (!d.v) { d.v = 1; d.since = t; d.evalTo = t; d.tone = 'brutal'; d.repWeek = drWeekKey(t); d.id = Math.random().toString(36).slice(2, 10); }
  // the install day is a grace day: misses are judged from the day after drive.js first ran
  d.miss = d.miss || {}; d.met = d.met || {}; d.sess = d.sess || {}; d.steps = d.steps || {}; d.snap = d.snap || []; d.reports = d.reports || {}; d.paidLog = d.paidLog || [];
  if (!DR_TONES[d.tone]) d.tone = 'brutal';
  return d;
}
function drPrune() {
  const r = S.dr, cut = drAdd(localDay(), -200);
  for (const m of [r.miss, r.met, r.sess, r.steps]) for (const k in m) if (k < cut) delete m[k];
  for (const k of Object.keys(r.reports).sort().slice(0, -16)) delete r.reports[k];
}

/* ---------- progress and the daily line ---------- */
const drPassed = () => typeof passedCount === 'function' ? passedCount() : 0;
const drCur = () => typeof curWeek === 'function' ? curWeek() : 0;
function drSessDone(n) { if (n >= 26 || typeof sessionsFor !== 'function') return 0; try { return sessionsFor(n).filter(x => sessionDone(n, x)).length; } catch (e) { return 0; } }
// Progress in "session units": 6 per module (six ~2 h sessions), so units/day is directly comparable to the plan's 3 sessions a week.
function drU() { const n = drCur(); return drPassed() * 6 + (n < 26 ? Math.min(5, drSessDone(n)) : 0); }
function drStepsTotal() {
  let n = 0;
  for (const k in (S.wk || {})) { const s = S.wk[k]; if (!s) continue; n += Object.values(s.steps || {}).filter(Boolean).length + (s.probe !== undefined ? 1 : 0) + (drWords(s.feyn) >= 80 ? 1 : 0) + (drWords(s.dcomp) >= 60 ? 1 : 0) + (s.passed ? 1 : 0); }
  for (const k in (S.ex || {})) if (S.ex[k] && S.ex[k].pass) n++;
  for (const k in (S.proj || {})) if (S.proj[k] && S.proj[k].shipped) n++;
  return n;
}
const drCards = d => { const c = S.cardLog && S.cardLog[d]; return c ? (c.n || 0) + (c.r || 0) : 0; };
function drItemsOn(d) { const a = drD(d).getTime(), b = drD(drAdd(d, 1)).getTime(); let n = 0; for (const k in (S.il || {})) { const l = S.il[k].last; if (l >= a && l < b) n++; } return n; }
function drExamOn(d) { const a = drD(d).getTime(), b = drD(drAdd(d, 1)).getTime(); return Object.values(S.ex || {}).some(e => (e && e.hist || []).some(h => h[0] >= a && h[0] < b)); }
// The daily line: 10+ recall cards, or any auto-graded item, or a module session step, or the daily XP quota.
function drMetOn(d) {
  const r = S.dr;
  return !!(r.met[d] || drCards(d) >= 10 || ((S.xpLog && S.xpLog[d]) || 0) >= (S.goal || 50) || r.steps[d] > 0 || r.sess[d] > 0 || drItemsOn(d) > 0 || drExamOn(d));
}
function drDayStatus(d) { if (drMetOn(d)) return 'met'; const v = S.days && S.days[d]; return v === 'shield' ? 'shield' : v ? 'short' : 'missed'; }
function drLine() { const t = localDay(); return { met: drMetOn(t), cards: drCards(t), items: drItemsOn(t), xp: (S.xpLog && S.xpLog[t]) || 0 }; }
function drLeft() { const n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n, h = Math.floor(m / 3600e3), mi = Math.floor(m % 3600e3 / 60000); return { ms: m, h, txt: `${h}h ${String(mi).padStart(2, '0')}m left` }; }
const drStreak = () => typeof streak === 'function' ? streak() : 0;
function drOverdue(t0) { if (typeof dueCards !== 'function') return 0; return dueCards().filter(c => S.cards[c.id] && S.cards[c.id].due <= t0).length; }
function drForgot() { // expected number of overdue cards you'd now fail (1 − retrievability, FSRS)
  if (typeof dueCards !== 'function' || typeof retr !== 'function') return 0;
  return dueCards().reduce((a, c) => { const k = S.cards[c.id]; return k && k.s ? a + (1 - retr(Math.max(0, (Date.now() - k.last) / DR_DAY), k.s)) : a; }, 0);
}

/* ---------- inputs from other modules (each optional) ---------- */
const drShipped = p => typeof shipped === 'function' ? shipped(p) : !!(S.proj && S.proj[p] && S.proj[p].shipped);
const drVerified = p => drShipped(p) && (typeof repoVerified === 'function' ? repoVerified(p) : true);
function drIv() {
  let s = null; try { if (typeof ivSummary === 'function') s = ivSummary(); } catch (e) { s = null; }
  const modReps = WEEKS.reduce((a, w, n) => a + (w.dcomp && drWords(S.wk && S.wk[n] && S.wk[n].dcomp) >= 60 ? 1 : 0), 0);
  const projStories = PROJECTS.reduce((a, _, p) => a + (drWords(S.proj && S.proj[p] && S.proj[p].story) >= 40 ? 1 : 0), 0);
  const careerMocks = Object.values((S.career && S.career.wk) || {}).reduce((a, w) => a + ((w && w.mock) || 0), 0);
  const gate = s && Array.isArray(s.gate) ? s.gate.filter(g => g && g.label) : null, mot = gate ? gate.find(g => /motiv/i.test(g.k || '')) : null;
  return {
    live: !!(s && s.dcomp), reps: Math.max((s && s.dcomp && s.dcomp.reps) || 0, modReps), stories: Math.max((s && s.stories && s.stories.ready) || 0, projStories),
    mocks: Math.max((s && s.mocks && s.mocks.n) || 0, careerMocks), cases: (s && s.cases && s.cases.done) || 0, learn: (s && s.learn && s.learn.done) || 0,
    gate, motivation: mot ? !!mot.ok : null, view: typeof VIEWS !== 'undefined' && VIEWS.interview ? 'interview' : 'jobs',
  };
}
function drJob() {
  let g = null; try { if (typeof jobGateItems === 'function') g = jobGateItems(); } catch (e) { g = null; }
  let items = Array.isArray(g) ? g.filter(x => x && x.label) : [];
  const live = items.length > 0;
  if (!live) {
    const c = S.career || {}, cv = typeof jobCVDone === 'function' ? !!jobCVDone() : false;
    items = [{ k: 'cv', label: 'CV done', ok: cv, detail: cv ? 'Ready' : 'Not started', go: 'jobs' }, { k: 'targets', label: 'Target list (10+ employers)', ok: Object.keys(c.stars || {}).length >= 10, detail: `${Object.keys(c.stars || {}).length} starred`, go: 'jobs' }, { k: 'outreach', label: 'Warm contacts (5+)', ok: (c.contacts || []).length >= 5, detail: `${(c.contacts || []).length} contacts`, go: 'jobs' }];
  }
  const cv = items.find(x => /cv|resume|résumé/i.test((x.k || '') + ' ' + x.label)) || { k: 'cv', label: 'CV done', ok: false, detail: 'Not started', go: 'jobs' };
  return { live, items, cv };
}

/* ---------- pace: observed vs planned ---------- */
// units/day. Observed = progress over the last 42 days from drive's own daily log (once it spans 14+ days), otherwise from
// module pass dates. Short histories are blended toward the plan (full weight on observed from 28 days).
function drRate(X, idle = 0) {
  const t = X.t, plan = ((S.plan && S.plan.hours) || 6) / 14, sinceStart = Math.max(0, drDiff(X.start, t)) + idle, from = drAdd(t, -42);
  const s0 = (S.dr.snap || []).find(s => s[0] >= from);
  let obs = null, span = 0, basis = 'plan';
  if (s0 && drDiff(s0[0], t) >= 14) { span = drDiff(s0[0], t) + idle; obs = Math.max(0, X.U - s0[1]) / span; basis = 'your last ' + span + ' days'; }
  else if (sinceStart >= 3) {
    if (sinceStart <= 42) { span = sinceStart; obs = X.U / span; }
    else { const k = WEEKS.filter((_, i) => S.wk && S.wk[i] && S.wk[i].passed && S.wk[i].passed >= from).length, cs = X.U - X.passed * 6; span = 42 + idle; obs = (k * 6 + (k ? cs : cs * 0.5)) / span; }
    basis = 'module progress since ' + (sinceStart <= 42 ? 'your start' : drFmt(drD(from)));
  }
  const w = obs === null ? 0 : Math.min(1, span / 28), used = obs === null ? plan : w * obs + (1 - w) * plan;
  return { plan, obs, used, span, w, basis: w < 1 ? (obs === null ? 'the plan (not enough history yet)' : basis + ', blended with the plan until 4 weeks of data') : basis };
}
function drSlopes(X) {
  const out = {}, from = drAdd(X.t, -42);
  const rh = (S.rhist || []).filter(r => r[0] >= from);
  if (rh.length && drDiff(rh[0][0], X.t) >= 14) ['ds', 'fde'].forEach((t, i) => { out['c' + t] = (composite(t).cons - rh[0][i + 1]) / drDiff(rh[0][0], X.t); });
  const sn = (S.dr.snap || []).filter(r => r[0] >= from && Array.isArray(r[7]));
  if (sn.length && drDiff(sn[0][0], X.t) >= 14) {
    const span = drDiff(sn[0][0], X.t), s0 = sn[0];
    Object.keys(SKILLS).forEach((k, i) => { if (typeof s0[7][i] === 'number') out[k] = (cons(k) - s0[7][i]) / span; });
    out.reps = (X.iv.reps - s0[4]) / span; out.stories = (X.iv.stories - s0[5]) / span; out.mocks = (X.iv.mocks - s0[6]) / span;
  }
  return out;
}
function drCtx() {
  const t = localDay();
  if (drMemo.X && drMemo.X.t === t && Date.now() - drMemo.at < 4000) return drMemo.X;
  drMemo = { at: Date.now() };
  const X = { t, today0: drD(t), U: drU(), passed: drPassed(), n: drCur(), start: (S.plan && S.plan.start) || S.dr.since || t };
  X.verified = PROJECTS.map((_, p) => drVerified(p)); X.shipped = PROJECTS.map((_, p) => drShipped(p));
  X.iv = drIv(); X.job = drJob(); X.rate = drRate(X); X.slopes = drSlopes(X);
  return drMemo.X = X;
}
// Units at which a skill's teaching modules (up to the track's apply module) are behind you.
function drTaughtU(sk, applyIdx) {
  const ns = WEEKS.map((w, i) => (w.sk || []).includes(sk) ? i : -1).filter(i => i >= 0);
  const last = ns.filter(i => i <= applyIdx).pop(), i = last !== undefined ? last : ns[0];
  return i === undefined ? 0 : (i + 1) * 6;
}
function drSkillAct(sk) {
  const n = drCur(), first = WEEKS.findIndex((w, i) => (w.sk || []).includes(sk) && !(S.wk && S.wk[i] && S.wk[i].passed));
  if (first >= 0 && first <= n) return `openWeek(${first})`;
  if (typeof arenaPool === 'function' && arenaPool().length) return 'startArena()';
  return `openWeek(${Math.min(25, n)})`;
}

/* ---------- the readiness model ---------- */
// o: overrides for what-if levers and ETA variants: {plan, idle, rateAdd, addMods, addProj, addReps, boost:{sk:pts}, cv}
function drModel(t, o = {}) {
  const X = drCtx(), C = DR_CFG[t] || DR_CFG.ds, T = TARGETS[t] || TARGETS.ds;
  const passed = Math.min(26, X.passed + (o.addMods || 0)), U = o.addMods ? passed * 6 : X.U;
  const rate = o.plan ? Object.assign({}, X.rate, { used: X.rate.plan }) : o.idle ? drRate(X, o.idle) : X.rate;
  const used = rate.used + (o.rateAdd || 0), idle = o.idle || 0, sl = k => o.plan ? null : X.slopes[k];
  const day = n => drPlus(X.today0, n);
  const at = units => units <= U ? day(0) : used > 1e-4 ? day(idle + Math.ceil((units - U) / used)) : null;
  const cs = sk => cons(sk) + ((o.boost && o.boost[sk]) || 0);
  const comp = Object.entries(T.w).reduce((a, [k, w]) => a + w * cs(k), 0);
  // Rating gates: while the skill's teaching modules are ahead, the rating is assumed to climb linearly with sessions and reach
  // the apply-level floor (top) when the last of them is passed; after that, observed trend or DR_PER_UNIT per session.
  const rEta = (val, need, uReady, key, top = need) => {
    if (val >= need) return day(0);
    if (U < uReady) return at(U + (uReady - U) * Math.min(1, (need - val) / Math.max(1, top - val)));
    const s = sl(key); if (s && s > 0.3) return day(idle + Math.ceil((need - val) / s));
    return at(U + (need - val) / DR_PER_UNIT);
  };
  const ivEta = (rem, perWeek, startU, key) => {
    if (rem <= 0) return day(0);
    const s = at(startU); if (!s) return null;
    let r = perWeek / 7 * (o.plan ? 1 : Math.min(1, used / Math.max(1e-6, rate.plan)));
    const ob = sl(key) || 0; if (ob > r) r = ob;
    return r > 1e-4 ? drPlus(s, Math.ceil(rem / r)) : null;
  };
  const later = (...ds) => ds.some(d => !d) ? null : new Date(Math.max(...ds.map(Number)));
  const sooner = (...ds) => { const v = ds.filter(Boolean); return v.length ? new Date(Math.min(...v.map(Number))) : null; };
  const G = [];

  const [cn, cc] = C.comp;
  G.push({ k: 'comp', label: `${T.t} proven ${cn}+`, val: `${Math.round(comp)}/${cn}`, ok: comp >= cn, coreOk: comp >= cc, go: 'review', act: typeof arenaPool === 'function' && arenaPool().length ? 'startArena()' : `openWeek(${Math.min(25, X.n)})`,
    detail: `Your skill ratings blended with this track’s research weights, minus one uncertainty unit each. ${cn} is where target roles open (career gate); the junior bar is ${BAR} on the estimate, so ${cn} proven means close to it with a tight band (DS §8, FDE §9). Stretch level ${cc}.`,
    eta: rEta(comp, cn, C.mods * 6, 'c' + t), etaCore: rEta(comp, cc, C.mods * 6, 'c' + t, cn) });
  for (const [sk, [n, c, why]] of Object.entries(C.floors)) {
    const v = cs(sk), u = drTaughtU(sk, C.mods - 1);
    G.push({ k: 'f-' + sk, sk, label: `${SKILLS[sk]} ${n}+ unaided`, val: `${Math.round(v)}/${n}`, ok: v >= n, coreOk: v >= c, go: 'review', act: drSkillAct(sk), detail: `${why} Stretch level ${c}.`, eta: rEta(v, n, u, sk), etaCore: rEta(v, c, u, sk, n) });
  }
  const sv = cs('strat'), [sn, sc] = C.strat, [rn, rc] = C.reps, reps = X.iv.reps + (o.addReps || 0), su = drTaughtU('strat', C.mods - 1), dcU = DR_MDC * 6;
  G.push({ k: 'dcomp', sk: 'strat', label: `Decomposition: ${rn}+ reps, Strategy ${sn}+`, val: `${reps}/${rn} reps · ${Math.round(sv)}/${sn}`, ok: sv >= sn && reps >= rn, coreOk: sv >= sc && reps >= rc, go: X.iv.view, act: typeof VIEWS !== 'undefined' && VIEWS.ivcase ? "nav('ivcase')" : `openWeek(${Math.min(DR_MDC, X.n)})`,
    detail: t === 'ds' ? `Candidates call DCOMP the "absolute filter". The 12-month bar is 30+ recorded reps and a passed 45-minute mock with an ex-DS (DS §1, §5, §7); ${rn} by the time you apply. Stretch level ${rc} reps and ${sc}.`
      : `The 60-minute decomposition round eliminates the most otherwise-qualified candidates; weekly recorded reps are the cheapest edge you have (FDE §4, §6, §10). Stretch level ${rc} reps and ${sc}.`,
    eta: later(rEta(sv, sn, su, 'strat'), ivEta(rn - reps, 1.5, dcU, 'reps')), etaCore: later(rEta(sv, sc, su, 'strat', sn), ivEta(rc - reps, 1.5, dcU, 'reps')) });
  const m12 = DR_M12 + 1;
  G.push({ k: 'm12', label: `Module ${m12} passed (job-ready sprint)`, val: `${passed}/${m12} modules`, ok: passed >= m12, coreOk: passed >= 6, go: 'plan', act: `openWeek(${Math.min(25, X.n)})`,
    detail: `Module ${m12} is the job-ready sprint: a mixed closed-book exam across Python, SQL, pandas and APIs, a CV and 4 shipped projects a stranger understands in 2 minutes, and a 20-minute decomposition without notes. Stretch level: Module 6 (Python and SQL foundations, 2 projects).`,
    eta: at(m12 * 6), etaCore: at(36) });
  const ver = X.verified.filter(Boolean).length + (o.addProj || 0), unver = X.shipped.filter((s, p) => s && !X.verified[p]).length, [pn, pc] = C.proj;
  const due = PROJECTS.map(p => p.week).sort((a, b) => a - b), pEta = N => ver >= N ? day(0) : ver + unver >= N ? day(idle + 2) : at((due[Math.min(N, due.length) - 1] + 1) * 6);
  const np = PROJECTS.findIndex((_, p) => !X.verified[p]);
  G.push({ k: 'proj', label: `${pn} verified projects`, val: `${ver}/${pn}${unver ? ` · ${unver} need a re-check` : ''}`, ok: ver >= pn, coreOk: ver >= pc, go: 'build', act: np >= 0 ? `openProject(${np})` : "nav('build')",
    detail: t === 'ds' ? `Shipped projects whose public repo passes the GitHub check. You need a shipped data workflow and an LLM prototype to show, and Module ${m12} asks for 4 (DS §6, §7). Stretch level ${pc}.`
      : `One deep, deployed project with a write-up beats many demos; ship finance-domain projects including a Claude agent with evals, and Project 5 proves Docker, CI and deployment (FDE §6, §10). Stretch level ${pc}.`,
    eta: pEta(pn), etaCore: pEta(pc) });
  const ai = cs('ai'), m10 = passed > DR_M10, p7 = !!X.verified[DR_PLLM], aiU = drTaughtU('ai', C.mods - 1);
  const llmOk = t === 'ds' ? p7 || (m10 && ai >= C.ai) : p7 && ai >= C.ai;
  G.push({ k: 'llm', sk: 'ai', label: t === 'ds' ? 'An LLM build with an eval' : 'Shipped LLM system with evals', val: llmOk ? 'done' : !m10 ? `Module ${DR_M10 + 1} not passed` : `${p7 ? 'P' + (DR_PLLM + 1) + ' ✓' : 'P' + (DR_PLLM + 1) + ' ✗'} · AI ${Math.round(ai)}/${C.ai}`, ok: llmOk, coreOk: m10, go: 'build',
    act: !m10 ? `openWeek(${Math.min(25, X.n)})` : !p7 && X.n >= PROJECTS[DR_PLLM].open ? `openProject(${DR_PLLM})` : drSkillAct('ai'),
    detail: t === 'ds' ? `AI-native loops test hands-on building: Mistral’s LLM deep dive, Sierra’s live agent build, Palantir AIP (DS §5.6, §6.3, §7). Counts: Project ${DR_PLLM + 1} verified, or Module ${DR_M10 + 1} (the LLM API with a small eval) passed plus Applied AI ${C.ai}+. Stretch level: Module ${DR_M10 + 1} passed.`
      : `Labs and AI startups want shipped LLM systems with evals and guardrails (FDE §6.6, §9, §10.3). Gate: Project ${DR_PLLM + 1} (Grounded Copilot: a 50+ question eval set incl. injection cases) verified, and Applied AI ${C.ai}+. Stretch level: Module ${DR_M10 + 1} passed.`,
    eta: t === 'ds' ? (llmOk ? day(0) : sooner(at(DR_PLLM_U), later(at((DR_M10 + 1) * 6), rEta(ai, C.ai, (DR_M10 + 1) * 6, 'ai')))) : later(p7 ? day(0) : at(DR_PLLM_U), rEta(ai, C.ai, aiU, 'ai')),
    etaCore: at((DR_M10 + 1) * 6) });
  const st = X.iv.stories, mk = X.iv.mocks, mot = X.iv.motivation;
  G.push({ k: 'iv', label: 'Interview minimums', val: `${st}/6 stories · ${mk}/1 mock${mot === false ? ' · why-story ✗' : ''}`, ok: st >= 6 && mk >= 1 && mot !== false, coreOk: st >= 3, go: X.iv.view, act: typeof VIEWS !== 'undefined' && VIEWS.ivstory ? (st < 6 || mot === false ? "nav('ivstory')" : "nav('ivmock')") : `nav('${X.iv.view}')`,
    detail: 'Hiring managers chase flagged gaps through your past work, so vague stories fail, and "why Palantir / why forward deployed" is screened explicitly (DS §5.4–5.5, FDE §6.1, §6.5). Gate: 6 polished stories with numbers, a why-role/why-company story and 1 full mock. Stretch level: 3 stories.',
    eta: later(ivEta(6 - st, 1, dcU, 'stories'), ivEta(1 - mk, 0.5, DR_M12 * 6 + 3, 'mocks')), etaCore: ivEta(3 - st, 1, dcU, 'stories') });
  const cvOk = X.job.cv.ok || !!o.cv;
  G.push({ k: 'cv', label: 'CV ready', val: cvOk ? 'done' : X.job.cv.detail || 'not done', ok: cvOk, coreOk: cvOk, go: X.job.cv.go || 'jobs', act: `nav('${X.job.cv.go || 'jobs'}')`,
    detail: 'No CV, no application. Built in the Module 12 sprint: one page a stranger understands in 2 minutes, PE deals recast as deployments with numbers (DS §6, FDE §8).',
    eta: cvOk ? day(0) : later(day(idle + 7), at(DR_M12 * 6 + 3)), etaCore: cvOk ? day(0) : later(day(idle + 7), at(DR_M12 * 6 + 3)) });

  const allOk = G.every(g => g.ok), allCore = G.every(g => g.coreOk), verdict = allOk ? 'apply' : allCore ? 'stretch' : 'not-yet';
  const fl = Object.entries(C.floors).map(([sk, [n]]) => drClamp((cs(sk) - 900) / (n - 900))).concat([drClamp((sv - 900) / (sn - 900))]);
  if (t === 'fde') fl.push(drClamp((ai - 900) / (C.ai - 900)));
  const pSk = 0.6 * drClamp((comp - 900) / (cn - 900)) + 0.4 * drAvg(fl);
  const pPr = 0.45 * drClamp(ver / pn) + 0.35 * drClamp(passed / C.mods) + 0.2 * (llmOk ? 1 : m10 ? 0.5 : 0);
  let pIv = 0.4 * drClamp(reps / rn) + 0.25 * drClamp(st / 6) + 0.2 * drClamp(mk) + 0.15 * drClamp((X.iv.cases + X.iv.learn) / 4);
  const ivg = X.iv.gate; if (ivg && ivg.length) pIv = 0.5 * pIv + 0.5 * ivg.filter(g => g.ok).length / ivg.length;
  const ji = X.job.items.filter(i => !/^app/i.test(i.k || '')), jOk = i => i.ok || (o.cv && i === X.job.cv), pSe = ji.length ? ji.filter(jOk).length / ji.length : 0;
  const parts = [
    { k: 'skills', label: 'Skills', score: pSk, weight: DR_W.skills, detail: `Proven ${Math.round(comp)}/${cn}; floors ${Object.keys(C.floors).map(k => `${SKILLS[k]} ${Math.round(cs(k))}/${C.floors[k][0]}`).join(', ')}, Strategy ${Math.round(sv)}/${sn}${t === 'fde' ? `, Applied AI ${Math.round(ai)}/${C.ai}` : ''}. Each scored from 900 up to its apply level.` },
    { k: 'proof', label: 'Proof of work', score: pPr, weight: DR_W.proof, detail: `${ver}/${pn} verified projects · ${passed}/${C.mods} modules passed · LLM build ${llmOk ? 'done' : m10 ? 'half (module only)' : 'not yet'}.` },
    { k: 'interview', label: 'Interview readiness', score: pIv, weight: DR_W.interview, detail: `${reps} decomposition reps · ${st} polished stories · ${mk} mocks · ${X.iv.cases} cases · ${X.iv.learn} learning rounds${ivg && ivg.length ? ` · Interview checks ${ivg.filter(g => g.ok).length}/${ivg.length}` : ''}${X.iv.live ? '' : ' (estimated: Interview module not reporting)'}.` },
    { k: 'search', label: 'Search assets', score: pSe, weight: DR_W.search, detail: ji.length ? ji.map(i => `${jOk(i) ? '✓' : '✗'} ${i.label}`).join(' · ') : 'Career module not reporting.' },
  ];
  let pct = Math.round(100 * parts.reduce((a, p) => a + p.weight * p.score, 0));
  if (!allOk) pct = Math.min(pct, 94);
  const eta = later(...G.map(g => g.eta)), etaStretch = later(...G.map(g => g.etaCore));
  return { t, pct, verdict, parts, gates: G, eta, etaStretch, comp: Math.round(comp), rate: used, rateInfo: rate };
}
function drLevers(t, m) {
  const X = drCtx(), C = DR_CFG[t], out = [];
  if (m.eta && m.rate > 1e-4) { const f = drModel(t, { rateAdd: 1 / 7 }); if (f.eta) { const d = drDays(f.eta, m.eta); if (d >= 3) out.push({ k: 'pace', label: '+1 session a week', effect: `ready ~${drSpan(d)} sooner (${drFmt(f.eta)})`, gain: 1000 + d, act: "nav('pact')" }); } }
  const push = (k, label, f, act, extra = '') => { const d = f.pct - m.pct, de = m.eta && f.eta ? drDays(f.eta, m.eta) : 0; if (d > 0 || de > 2) out.push({ k, label, effect: `${d > 0 ? '+' + d + '% readiness' : ''}${de > 2 ? (d > 0 ? ', ' : '') + 'ready ' + drSpan(de) + ' sooner' : ''}${extra}`, gain: d + de / 30, act }); };
  if (X.n < 26) push('mod', `Pass Module ${X.n + 1}`, drModel(t, { addMods: 1 }), `openWeek(${X.n})`);
  const np = PROJECTS.findIndex((_, p) => !X.verified[p]);
  if (np >= 0) push('proj', `Ship & verify Project ${np + 1}`, drModel(t, { addProj: 1 }), `openProject(${np})`);
  const rg = m.gates.filter(g => g.sk && !g.ok && g.k.startsWith('f-')).map(g => ({ g, sk: g.sk, gap: C.floors[g.sk][0] - cons(g.sk) })).sort((a, b) => b.gap * (TARGETS[t].w[b.sk] || 0) - a.gap * (TARGETS[t].w[a.sk] || 0))[0];
  const rgNext = rg ? WEEKS.findIndex((w, i) => (w.sk || []).includes(rg.sk) && !(S.wk && S.wk[i] && S.wk[i].passed)) : -2;
  if (rg && (rgNext === -1 || rgNext === X.n)) push('skill', `${SKILLS[rg.sk]} ${Math.round(cons(rg.sk))} → ${C.floors[rg.sk][0]}`, drModel(t, { boost: { [rg.sk]: rg.gap } }), rg.g.act, ` · about ${Math.ceil(rg.gap / 15)} Arena rounds`);
  if (X.iv.reps < C.reps[0]) { const k = Math.min(5, C.reps[0] - X.iv.reps); push('reps', `${k} more decomposition reps`, drModel(t, { addReps: k }), typeof VIEWS !== 'undefined' && VIEWS.ivcase ? "nav('ivcase')" : `nav('${X.iv.view}')`); }
  if (!X.job.cv.ok) push('cv', 'Finish your CV', drModel(t, { cv: true }), `nav('${X.job.cv.go || 'jobs'}')`);
  return out.sort((a, b) => b.gain - a.gain).slice(0, 3);
}
// Public: overall apply-readiness for 'ds' or 'fde'.
function drReady(target) {
  drInit();
  const t = DR_CFG[target] ? target : drT(), X = drCtx();
  if (drMemo['r' + t]) return drMemo['r' + t];
  const m = drModel(t), p = drModel(t, { plan: true }), miss = drModel(t, { idle: 1 });
  m.etaPlan = p.eta; m.etaStretchPlan = p.etaStretch;
  m.etaOrig = typeof weekTarget === 'function' ? weekTarget(DR_CFG[t].mods - 1) : null;
  m.missDays = m.eta && miss.eta ? Math.max(1, drDays(m.eta, miss.eta)) : null;
  m.sessDays = m.rate > 1e-4 ? Math.max(1, Math.round(1 / m.rate)) : null;
  const pat = m.eta && m.rate > 1 / 7 ? drModel(t, { rateAdd: -1 / 7 }) : null; m.patternDays = pat && pat.eta ? drDays(m.eta, pat.eta) : null; // one skipped session every week
  m.levers = drLevers(t, m); m.since = S.dr.prev && S.dr.prev.pct ? S.dr.prev.pct[t] : null;
  return drMemo['r' + t] = m;
}
// On-plan you vs actual you (modules and readiness).
function drGhost(t, R) {
  const X = drCtx(), pace = 6 / ((S.plan && S.plan.hours) || 6), el = Math.max(0, drDiff(X.start, X.t));
  const p = Math.min(26, el / (14 * pace)), a = X.U / 6, behindD = Math.round((p - a) * 14 * pace);
  // the on-plan runner's ready date: the plan-pace ETA, minus the sessions you are behind (plus those you're ahead)
  const plan = ((S.plan && S.plan.hours) || 6) / 14, gEta = R && R.etaPlan ? drPlus(R.etaPlan, -Math.round((p - a) * 6 / plan)) : null;
  return { p, a, behindD, gEta, eta: R ? R.eta : null };
}

/* ---------- daily tick: activity log and snapshots ---------- */
function drTick() {
  if (typeof S === 'undefined' || !S) return;
  const r = drInit(), t = localDay();
  if (!r.cur || r.cur.day !== t) { if (r.cur && r.cur.day) r.prev = r.cur; r.cur = { day: t }; drPrune(); }
  const U = drU(), st = drStepsTotal();
  if (typeof r.lastU !== 'number') r.lastU = U;
  if (U > r.lastU) { r.sess[t] = (r.sess[t] || 0) + U - r.lastU; drMemo = {}; }
  r.lastU = U;
  if (typeof r.lastSteps !== 'number') r.lastSteps = st;
  if (st > r.lastSteps) r.steps[t] = (r.steps[t] || 0) + st - r.lastSteps;
  r.lastSteps = st;
  if (!r.met[t] && drMetOn(t)) { r.met[t] = 1; if (drBooted) setTimeout(drLineHeld, 1600); }
  const X = drCtx(), a = drModel('ds'), b = drModel('fde');
  const row = [t, U, Math.round(composite('ds').cons), Math.round(composite('fde').cons), X.iv.reps, X.iv.stories, X.iv.mocks, Object.keys(SKILLS).map(k => Math.round(cons(k)))];
  const sn = r.snap; if (sn.length && sn[sn.length - 1][0] === t) sn[sn.length - 1] = row; else sn.push(row);
  if (sn.length > 240) sn.splice(0, sn.length - 240);
  r.cur = { day: t, pct: { ds: a.pct, fde: b.pct }, eta: { ds: a.eta ? +a.eta : null, fde: b.eta ? +b.eta : null }, streak: drStreak(), cons: { ds: row[2], fde: row[3] }, freezes: S.freezes || 0 };
  const sig = JSON.stringify([row, r.cur, r.sess[t], r.steps[t], r.met[t]]);
  if (sig !== drSig) { drSig = sig; save(); }
}
function drLineHeld() {
  if (document.querySelector('.fx-overlay')) return;
  drToast(drPick({ brutal: 'Line held. That’s the minimum, not a medal.', firm: 'Line held. Streak safe.', gentle: 'Line held. Streak safe, nice work.' }));
  drSfx('check');
}

/* ---------- misses, debt and the reckoning ---------- */
function drCheck() {
  const r = drInit(), t = localDay(), y = drAdd(t, -1);
  let d = drAdd(r.evalTo || y, 1); if (d < r.since) d = r.since;
  const fresh = [];
  for (let i = 0; d <= y && i < 400; d = drAdd(d, 1), i++) { const s = drDayStatus(d); if (s !== 'met') { r.miss[d] = s; fresh.push([d, s]); } }
  if (!r.evalTo || r.evalTo < y) r.evalTo = y;
  if (fresh.length) { drDebtAdd(fresh); drQ.push(drReckon); }
  const wk = drWeekKey(t);
  if (r.repWeek !== wk) {
    const rep = drWeekReport(drAdd(wk, -7)); r.repWeek = wk;
    if (rep) { r.reports[rep.wk] = rep; drQ.push(() => drShowReport(rep.wk, true)); }
  }
  if (!r.pact && !r.introShown) { r.introShown = 1; drQ.push(drIntro); }
  save();
}
function drNow() {
  const t = drT(), m = drModel(t);
  return { pct: m.pct, eta: m.eta ? +m.eta : null, streak: drStreak(), cons: Math.round(composite(t).cons), due: typeof dueCards === 'function' ? dueCards().length : 0, forgot: drForgot(),
    behind: typeof expectedDone === 'function' ? Math.max(0, expectedDone() - drPassed()) : 0, freezes: S.freezes || 0 };
}
function drDebtAdd(fresh) {
  const r = S.dr, t = drT(), p = r.prev;
  let d = r.debt;
  if (!d) d = r.debt = { at: localDay(), days: [], kinds: {}, before: p && p.pct ? { pct: p.pct[t], eta: p.eta ? p.eta[t] : null, streak: p.streak, cons: p.cons ? p.cons[t] : null, freezes: p.freezes } : null };
  for (const [day, s] of fresh) if (!d.days.includes(day)) { d.days.push(day); d.kinds[s] = (d.kinds[s] || 0) + 1; }
  d.days.sort(); d.t0 = Date.now(); d.shown = false; d.target = t;
  // the debt session: overdue cards first, then an Arena run; with neither available, today's line
  d.steps = { cards: drOverdue(d.t0) > 0 ? false : null, arena: typeof arenaPool === 'function' && arenaPool().length ? false : null };
  d.steps.act = d.steps.cards === null && d.steps.arena === null ? false : null;
  r.paying = null;
}
function drReckon() {
  const d = S.dr.debt; if (!d || d.shown) return false;
  d.shown = true; save();
  const n = d.days.length, k = d.kinds, onlyShield = (k.shield || 0) === n, short = (k.short || 0) === n;
  const when = n === 1 ? 'yesterday' : `${n} days`;
  const head = onlyShield ? drPick({ brutal: `You skipped ${when}. A shield took the hit.`, firm: `You missed ${when}. A shield covered it.`, gentle: `${n === 1 ? 'Yesterday' : n + ' days'} slipped by. A shield covered it.` })
    : short ? drPick({ brutal: `You opened the app ${n === 1 ? 'yesterday' : 'on ' + n + ' days'} and didn’t do the work.`, firm: `You showed up ${n === 1 ? 'yesterday' : n + ' days'} but missed the line.`, gentle: `You checked in ${n === 1 ? 'yesterday' : n + ' days'}, but the line wasn’t met.` })
      : drPick({ brutal: `You skipped ${when}.`, firm: `You missed ${when}.`, gentle: `${n === 1 ? 'Yesterday' : n + ' days'} slipped by.` });
  drOverlay(`<div class="eyebrow dr-bad">Reckoning · ${n} missed day${n > 1 ? 's' : ''}</div><h2 class="dr-h">${esc(head)}</h2><p class="muted">${drPick({ brutal: 'It cost you something. Look at it.', firm: 'Here is what it cost.', gentle: 'Here is what changed, honestly.' })}</p>
    <button class="wide dr-face" onclick="drReckon2(this)">${drPick({ brutal: 'Show me what it cost', firm: 'Show the cost', gentle: 'See what changed' })}</button>`, 'dr-reck');
  drBuzz([60, 40, 60]);
  return true;
}
function drReckon2(btn) {
  const card = btn.closest('.fx-card'), d = S.dr.debt; if (!card || !d) return;
  drSfx('bad'); drBuzz([90, 50, 90]);
  const now = drNow(), b = d.before || {}, t = drT(), pk = S.dr.pact, seat = t === 'fde' ? 'the same FDE seat' : 'the same Palantir seat';
  const slip = b.eta && now.eta ? drDays(b.eta, now.eta) : null;
  const sub = slip > 0 ? drPick({ brutal: `Your ready date slipped ${slip} day${slip > 1 ? 's' : ''} to ${drFmt(now.eta)}. Someone applying for ${seat} didn’t skip.`, firm: `Ready date moved ${slip} day${slip > 1 ? 's' : ''} to ${drFmt(now.eta)}. Get back on it today.`, gentle: `Your ready date moved ${slip} day${slip > 1 ? 's' : ''} to ${drFmt(now.eta)}. A short session today gets you back on track.` })
    : now.eta ? drPick({ brutal: 'The date held this time. Your ratings still rusted and your cards went stale.', firm: 'The date held. The rust and the review debt didn’t.', gentle: 'Your date held. A little rust and some overdue cards to clear.' })
      : drPick({ brutal: 'At this pace there is no ready date at all.', firm: 'At this pace there is no ready date.', gentle: 'At this pace the app can’t project a ready date yet.' });
  const row = (l, v, s) => `<div class="dr-cost"><div><span>${l}</span>${s ? `<small>${s}</small>` : ''}</div><b>${v}</b></div>`;
  const shielded = d.kinds.shield || 0, lost = (b.streak || 0) > 0 && now.streak < b.streak;
  const rows = [
    lost ? row('Streak', `${b.streak} → ${now.streak}`, drPick({ brutal: `${b.streak} days of showing up, gone.`, firm: 'Back to zero.', gentle: 'Streaks restart. Start a new one today.' }))
      : shielded ? row(shielded > 1 ? `${shielded} shields burned` : 'Shield burned', `${now.freezes} left`, drPick({ brutal: `Your ${now.streak}-day streak lives on borrowed time. ${now.freezes ? 'Shields run out.' : 'Next miss, it dies.'}`, firm: `${now.streak}-day streak kept by ${shielded > 1 ? 'shields' : 'a shield'}.${now.freezes ? '' : ' Next miss, it resets.'}`, gentle: `Your ${now.streak}-day streak is safe this time.` }))
        : row('Streak', String(now.streak), 'Nothing left to lose there.'),
    row(`${t.toUpperCase()} readiness`, b.pct !== undefined && b.pct !== null ? `${b.pct}% → ${now.pct}%` : `${now.pct}%`, b.cons ? `Rust: proven ${b.cons} → ${now.cons}. Ratings lose certainty every idle day.` : 'Ratings lose certainty every idle day.'),
    row('Ready date', b.eta && now.eta ? `${drFmtS(b.eta)} → ${drFmtS(now.eta)}` : now.eta ? drFmt(now.eta) : 'none', slip > 0 ? `+${slip} day${slip > 1 ? 's' : ''}` : now.eta ? '' : 'No date at your current pace'),
    row('Review debt', `${now.due} overdue`, now.due ? (Math.round(now.forgot) >= 1 ? `~${Math.round(now.forgot)} card${Math.round(now.forgot) > 1 ? 's' : ''} you’d learned ${Math.round(now.forgot) > 1 ? 'are' : 'is'} probably gone.` : 'Fading. Clear them before they go.') : 'None. Small mercy.'),
    now.behind ? row('Plan', `${now.behind} behind`, `module${now.behind > 1 ? 's' : ''} behind schedule`) : '',
  ].join('');
  const quote = pk ? `<div class="dr-quote"><small>You wrote</small><p>“${esc(pk.why)}”</p><small>What quitting costs you</small><p>“${esc(pk.cost)}”</p>${pk.partner ? `<small>${esc(pk.partner)} sees this week’s grade on Monday.</small>` : ''}</div>`
    : `<div class="dr-quote"><p>You haven’t written down why you’re doing this.</p><button class="wide" onclick="drClose(this);nav('pact')">Write it now</button></div>`;
  const steps = [d.steps.cards === false ? `${drOverdue(d.t0)} overdue cards` : '', d.steps.arena === false ? 'an Arena run' : '', d.steps.act === false ? 'today’s line' : ''].filter(Boolean).join(', then ');
  card.innerHTML = `<div class="eyebrow dr-bad">Reckoning</div><p class="dr-sub">${esc(sub)}</p><div class="dr-costs">${rows}</div>${quote}
    <div class="dr-act"><button class="primary wide" onclick="drPay()">Pay it back</button><p class="small muted center" style="margin:6px 0 0">${esc(steps)}. Clears the debt.</p>
    <button class="wide dr-later" onclick="drClose(this)">Later · the debt stays on HQ</button></div>`;
}
function drPay() {
  drCloseAll();
  const r = S.dr, d = r.debt; if (!d) return;
  if (drDebtProgress() === 'paid') return render();
  if (d.steps.cards === false && typeof beginReview === 'function') { r.paying = 'cards'; save(); beginReview(); if (tab === 'card') return; d.steps.cards = true; }
  if (d.steps.arena === false && typeof startArena === 'function') { r.paying = 'arena'; save(); startArena(); if (tab === 'quiz') return; d.steps.arena = null; if (d.steps.cards === null) d.steps.act = false; }
  if (d.steps.act === false) { r.paying = 'act'; save(); const na = typeof nextAction === 'function' ? nextAction() : null; if (na) { try { Function(na.go)(); } catch (e) { nav('home'); } } else nav('home'); return; }
  if (drDebtProgress() === 'paid') render();
}
function drDebtProgress() {
  const r = S.dr, d = r && r.debt; if (!d) return '';
  let moved = false;
  if (d.steps.cards === false && (drOverdue(d.t0) === 0 || (r.paying === 'cards' && tab === 'card' && typeof rq !== 'undefined' && rq.length && rpos >= rq.length))) { d.steps.cards = true; moved = true; }
  if (d.steps.arena === false && typeof RUN !== 'undefined' && RUN && RUN.kind === 'arena' && RUN.done && RUN.t0 >= d.t0) { d.steps.arena = true; moved = true; }
  if (d.steps.act === false && drMetOn(localDay())) { d.steps.act = true; moved = true; }
  const req = Object.values(d.steps).filter(v => v !== null);
  if (req.length && req.every(Boolean)) { drPaid(); return 'paid'; }
  if (moved) { save(); return 'moved'; }
  return '';
}
function drPaid() {
  const r = S.dr, d = r.debt; if (!d) return;
  const n = d.days.length, x = 25 + 10 * Math.min(n, 5);
  r.paidLog.push({ at: localDay(), from: d.days[0], n, x }); if (r.paidLog.length > 30) r.paidLog.shift();
  r.debt = null; r.paying = null; r.justPaid = { at: Date.now(), n, x }; save();
  if (typeof gain === 'function') gain(x, { silent: true });
  setTimeout(() => { drSfx('goal'); drBuzz([20, 40, 20, 40, 60]); drToast(`Debt paid · +${x} XP`); }, 350);
}
// Banners on the review / Arena completion screens while a debt session is running.
function drInject() {
  if (!app || app.querySelector('.dr-banner')) return;
  const r = S.dr, onDone = (tab === 'card' && typeof rq !== 'undefined' && rq.length && rpos >= rq.length) || (tab === 'quiz' && typeof RUN !== 'undefined' && RUN && RUN.done);
  if (!onDone) return;
  if (r.justPaid && Date.now() - r.justPaid.at < 10 * 60000) {
    const R = drReady(drT());
    app.insertAdjacentHTML('afterbegin', `<section class="panel dr-banner dr-paidb"><div class="eyebrow">Debt paid · +${r.justPaid.x} XP</div><h3>${esc(drPick({ brutal: 'Paid. Now don’t run it up again.', firm: 'Paid. Back on the line.', gentle: 'Paid. You’re back on track.' }))}</h3><p class="small muted">${R.eta ? 'Ready date: ' + drFmt(R.eta) : ''}</p><button class="wide" onclick="nav('home')">Back to HQ</button></section>`);
    return;
  }
  const d = r.debt; if (!d || !r.paying) return;
  const req = Object.entries(d.steps).filter(([, v]) => v !== null), done = req.filter(([, v]) => v).length, nx = req.find(([, v]) => !v);
  if (!nx) return;
  const lab = { cards: 'Overdue cards', arena: 'Arena run', act: 'Today’s line' }[nx[0]];
  app.insertAdjacentHTML('afterbegin', `<section class="panel dr-banner"><div class="eyebrow dr-bad">Debt · ${done}/${req.length} paid</div><button class="primary wide" onclick="drPay()">Next: ${lab} →</button></section>`);
}

/* ---------- weekly report card ---------- */
function drConsAt(day, t) {
  const i = t === 'fde' ? 3 : 2, sn = (S.dr.snap || []).filter(r => r[0] <= day).pop(); if (sn) return sn[i];
  const rh = (S.rhist || []).filter(r => r[0] <= day).pop(); return rh ? rh[i - 1] : null;
}
function drWeekReport(wk) {
  const r = S.dr, t = drT(), days = Array.from({ length: 7 }, (_, i) => drAdd(wk, i)), tracked = days.filter(d => d >= r.since && d < localDay());
  if (!tracked.length) return null;
  const hours = (S.plan && S.plan.hours) || 6, target = Math.max(1, Math.round(3 * hours / 6 * tracked.length / 7));
  const sessions = tracked.reduce((a, d) => a + (r.sess[d] || 0), 0), line = tracked.filter(drMetOn).length, end = days[6];
  const c1 = drConsAt(end, t), c0 = drConsAt(drAdd(wk, -1), t), delta = c1 !== null && c0 !== null && c1 !== undefined && c0 !== undefined ? c1 - c0 : null;
  const passed = WEEKS.filter((_, i) => S.wk && S.wk[i] && S.wk[i].passed && S.wk[i].passed <= end).length, pace = 6 / hours;
  const exp = Math.max(0, Math.min(26, Math.floor(drDiff((S.plan && S.plan.start) || r.since, end) / (14 * pace)))), behind = exp - passed;
  const sS = Math.min(1, sessions / target), sL = line / tracked.length, sR = delta === null ? 0.5 : drClamp((delta + 15) / 30), sM = behind <= 0 ? 1 : behind === 1 ? 0.5 : 0;
  const score = 0.4 * sS + 0.3 * sL + 0.15 * sR + 0.15 * sM, g = score >= 0.9 ? 'A' : score >= 0.75 ? 'B' : score >= 0.6 ? 'C' : score >= 0.45 ? 'D' : 'F';
  const m = drModel(t);
  return { wk, t, g, score: Math.round(score * 100), sessions, target, line, tracked: tracked.length, delta, c1, passed, exp, behind, pct: m.pct, eta: m.eta ? +m.eta : null };
}
function drReportText(wk) {
  const p = S.dr.reports[wk], pk = S.dr.pact; if (!p) return '';
  return `${pk && pk.partner ? `Hi ${pk.partner}, my` : 'My'} FIELDCRAFT week of ${drFmt(drD(p.wk))}: grade ${p.g}.\n`
    + `Sessions ${p.sessions}/${p.target} · daily line ${p.line}/${p.tracked} days · ${p.t.toUpperCase()} proven ${p.c1 === null || p.c1 === undefined ? '—' : p.c1}${p.delta === null ? '' : ` (${p.delta >= 0 ? '+' : ''}${p.delta})`} · modules ${p.passed}/26 (${p.behind > 0 ? p.behind + ' behind plan' : 'on plan'}).\n`
    + `Ready to apply (${p.t.toUpperCase()}): ${p.pct}%, ETA ${p.eta ? drFmt(p.eta) : 'none at this pace'}.`
    + (pk && pk.why ? `\nWhy I'm doing this: ${pk.why}` : '') + (p.g >= 'C' && pk ? '\nHold me to it.' : '');
}
function drShowReport(wk, auto) {
  const p = S.dr.reports[wk]; if (!p) return false;
  const pk = S.dr.pact, low = p.g >= 'C', who = pk && pk.partner ? esc(pk.partner) : 'your partner';
  const line = { A: { brutal: 'On plan. That’s the minimum, not a trophy.', firm: 'On plan. Repeat it.', gentle: 'A great week. Keep it going.' }, B: { brutal: 'Close. Close doesn’t get the seat.', firm: 'Close. Tighten one thing next week.', gentle: 'A solid week, nearly on plan.' }, C: { brutal: 'Mediocre week. At this pace you apply later than you planned.', firm: 'Below plan. Book the three sessions now.', gentle: 'A mixed week. Book next week’s sessions now.' }, D: { brutal: `That week cost you. ${pk && pk.partner ? pk.partner + ' gets this grade.' : 'Your ready date knows.'}`, firm: 'Well below plan. Fix the schedule, not the excuse.', gentle: 'A tough week. Next week is a fresh start.' } }[p.g === 'F' ? 'D' : p.g];
  if (auto) { if (low) drSfx('bad'); else drSfx('goal'); drBuzz(low ? [60, 40, 60] : 30); }
  const cell = (l, v, ok) => `<div class="stat"><small>${l}</small><b class="${ok ? 'dr-okc' : 'dr-bad'}">${v}</b></div>`;
  drOverlay(`<div class="eyebrow">Report card · week of ${drFmt(drD(p.wk))}</div><div class="dr-grade dr-g${p.g}">${p.g}</div><p class="dr-sub">${esc(drPick(line))}</p>
    <div class="grid dr-rgrid">${cell('Sessions', `${p.sessions}/${p.target}`, p.sessions >= p.target)}${cell('Daily line', `${p.line}/${p.tracked}`, p.line >= p.tracked - 1)}${cell(`${p.t.toUpperCase()} rating`, p.delta === null ? '—' : (p.delta >= 0 ? '+' : '') + p.delta, p.delta === null || p.delta >= 0)}${cell('Modules', `${p.passed}/26`, p.behind <= 0)}${cell('Ready', `${p.pct}%`, true)}${cell('ETA', p.eta ? drFmtM(p.eta) : '—', !!p.eta)}</div>
    ${p.tracked < 7 ? `<p class="small muted">Partial week: tracking began ${drFmt(drD(S.dr.since))}.</p>` : ''}
    ${low && pk ? `<div class="dr-quote"><small>You wrote</small><p>“${esc(pk.why)}”</p></div>` : ''}
    <button class="primary wide" onclick="drShare('${p.wk}')">Send to ${who}</button><button class="wide dr-later" onclick="drClose(this)">Close</button>`, 'dr-rep');
  return true;
}
async function drShare(wk) {
  const text = drReportText(wk), pk = S.dr.pact;
  try { if (navigator.share) { await navigator.share({ title: 'FIELDCRAFT weekly report', text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); drToast(`Copied · paste it to ${pk && pk.partner ? pk.partner : 'your partner'}`); } catch (e) { window.prompt('Copy your report:', text); }
}

/* ---------- overlays ---------- */
function drOverlay(html, cls = '') {
  let o = null;
  if (typeof overlay === 'function') {
    o = overlay(html, { sticky: true }) || null; // sticky: no auto button, no backdrop or Escape dismissal
  }
  if (!o) { o = document.createElement('div'); o.className = 'fx-overlay'; o.innerHTML = `<div class="fx-card">${html}</div>`; document.body.appendChild(o); }
  o.classList.add('dr-ov'); const card = o.querySelector('.fx-card'); if (card) card.classList.add('dr-card'); if (cls && card) card.classList.add(cls);
  return o;
}
function drClose(el) { const o = el && el.closest('.fx-overlay'); if (o) o.remove(); setTimeout(drFlush, 80); }
function drCloseAll() { document.querySelectorAll('.dr-ov').forEach(o => o.remove()); }
function drFlush() {
  if (!drQ.length || document.querySelector('.dr-ov') || !['home', 'ready'].includes(tab)) return;
  while (drQ.length) { const f = drQ.shift(); if (f() !== false) break; }
}
function drIntro() {
  if (S.dr.pact) return false;
  drOverlay(`<div class="eyebrow">Before you start</div><h2 class="dr-h">This app will hold you to it.</h2><p class="muted">Two minutes: why you’re doing this, what quitting costs, who sees your weekly grade, and your three session slots. When you slip, FIELDCRAFT quotes it back to you.</p>
    <button class="primary wide" onclick="drClose(this);nav('pact')">Sign the contract</button><button class="wide dr-later" onclick="drClose(this)">Later</button>`);
  return true;
}

/* ---------- calendar reminders (.ics, RFC 5545) ---------- */
const DR_TZ = { // EU zones share DST rules (last Sunday of March / October at 01:00 UTC)
  EET: { std: '+0200', dst: '+0300', ds: '19700329T030000', ss: '19701025T040000', z: ['Europe/Vilnius', 'Europe/Riga', 'Europe/Tallinn', 'Europe/Helsinki', 'Europe/Kyiv', 'Europe/Kiev', 'Europe/Sofia', 'Europe/Athens', 'Europe/Bucharest'] },
  CET: { std: '+0100', dst: '+0200', ds: '19700329T020000', ss: '19701025T030000', z: ['Europe/Berlin', 'Europe/Paris', 'Europe/Madrid', 'Europe/Amsterdam', 'Europe/Brussels', 'Europe/Vienna', 'Europe/Rome', 'Europe/Stockholm', 'Europe/Oslo', 'Europe/Copenhagen', 'Europe/Warsaw', 'Europe/Prague', 'Europe/Zurich', 'Europe/Budapest', 'Europe/Luxembourg', 'Europe/Bratislava', 'Europe/Ljubljana', 'Europe/Zagreb', 'Europe/Belgrade', 'Europe/Monaco', 'Europe/Malta'] },
  WET: { std: '+0000', dst: '+0100', ds: '19700329T010000', ss: '19701025T020000', z: ['Europe/London', 'Europe/Dublin', 'Europe/Lisbon'] },
};
const drIcsEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
function drFold(line) { // fold at 75 octets (UTF-8), continuation lines start with one space
  const enc = new TextEncoder(); let out = '', cur = '', n = 0;
  for (const ch of line) { const b = enc.encode(ch).length; if (n + b > 75) { out += cur + '\r\n '; cur = ''; n = 1; } cur += ch; n += b; }
  return out + cur;
}
function drPactDefault() { return { why: '', cost: '', partner: '', days: [{ d: 2, t: '19:00' }, { d: 4, t: '19:00' }, { d: 6, t: '10:00' }], recall: '08:30', last: '21:30' }; }
function drICS() {
  const p = Object.assign(drPactDefault(), S.dr.pact || {}), id = S.dr.id || 'x';
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
  const g = Object.values(DR_TZ).find(x => x.z.includes(tz)), pad = v => String(v).padStart(2, '0');
  const fmt = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const dt = (name, d) => g ? `${name};TZID=${tz}:${fmt(d)}` : `${name}:${fmt(d)}`; // TZID for known EU zones, floating local time otherwise
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), url = /^https?:/.test(location.href) ? location.href.split('#')[0] : '';
  const hm = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? [+m[1], +m[2]] : [19, 0]; };
  const first = (dow, s) => { const [h, mi] = hm(s), d = new Date(); d.setHours(h, mi, 0, 0); while (((d.getDay() + 6) % 7) + 1 !== dow) d.setDate(d.getDate() + 1); return d; };
  const today = s => { const [h, mi] = hm(s), d = new Date(); d.setHours(h, mi, 0, 0); return d; };
  const why = p.why ? `\nWhy: ${p.why}` : '';
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FIELDCRAFT//Drive reminders 1.0//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:FIELDCRAFT training'];
  if (g) L.push('X-WR-TIMEZONE:' + tz, 'BEGIN:VTIMEZONE', 'TZID:' + tz, 'BEGIN:DAYLIGHT', 'TZOFFSETFROM:' + g.std, 'TZOFFSETTO:' + g.dst, 'DTSTART:' + g.ds, 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
    'BEGIN:STANDARD', 'TZOFFSETFROM:' + g.dst, 'TZOFFSETTO:' + g.std, 'DTSTART:' + g.ss, 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD', 'END:VTIMEZONE');
  const ev = (uid, start, mins, rrule, summary, desc, alarms) => {
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate(), start.getHours(), start.getMinutes() + mins);
    L.push('BEGIN:VEVENT', `UID:fieldcraft-${id}-${uid}@fieldcraft.app`, 'DTSTAMP:' + stamp, dt('DTSTART', start), dt('DTEND', end), 'RRULE:' + rrule, 'SUMMARY:' + drIcsEsc(summary), 'DESCRIPTION:' + drIcsEsc(desc + (url ? `\n${url}` : '')));
    if (url) L.push('URL:' + url);
    L.push('TRANSP:OPAQUE', 'CATEGORIES:FIELDCRAFT');
    for (const [trig, text] of alarms) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + drIcsEsc(text), 'TRIGGER:' + trig, 'END:VALARM');
    L.push('END:VEVENT');
  };
  p.days.forEach((s, i) => ev(`session-${i + 1}`, first(s.d, s.t), 120, `FREQ=WEEKLY;BYDAY=${DR_BYDAY[s.d - 1]}`, `FIELDCRAFT session ${i + 1}/3 (2 h)`,
    `One of your three ~2 h sessions this week. Open your current module and do the next session. Skipping one moves your ready date.${why}`, [['-PT15M', `FIELDCRAFT session in 15 min: phone away, laptop open.`], ['PT0M', 'FIELDCRAFT session starts now.']]));
  ev('recall', today(p.recall), 10, 'FREQ=DAILY', 'FIELDCRAFT · 10-min recall (daily line)', `10 recall cards keeps the daily line and your streak. Takes about 8 minutes.${why}`, [['PT0M', 'FIELDCRAFT: 10 cards now keeps your streak.']]);
  if (p.last) ev('lastcall', today(p.last), 5, 'FREQ=DAILY', 'FIELDCRAFT · last call: is today’s line done?', 'If not: 10 recall cards before midnight, or the miss is recorded and your ready date slips.', [['PT0M', 'FIELDCRAFT last call: is today’s line done?']]);
  L.push('END:VCALENDAR');
  return L.map(drFold).join('\r\n') + '\r\n';
}
function drICSDownload() { if (typeof download === 'function') download('fieldcraft-reminders.ics', drICS(), 'text/calendar'); drToast('Open the file to add the reminders to your calendar'); }

/* ---------- HQ block ---------- */
function drHQ() { try { return drHQHtml(); } catch (e) { console.warn('drHQ', e); return ''; } }
function drSameAsToday(fa) { try { const na = typeof nextAction === 'function' && nextAction(); return !!na && na.go === fa.go; } catch (e) { return false; } } // HQ's Today card already offers it
function drFastest() {
  const c = typeof dueCards === 'function' ? dueCards().length + (typeof newCards === 'function' && typeof newLeft === 'function' ? Math.min(newLeft(), newCards().length) : 0) : 0;
  if (c) return { label: `${Math.min(c, 10)} cards`, go: 'beginReview()' };
  if (typeof arenaPool === 'function' && arenaPool().length) return { label: 'Arena', go: 'startArena()' };
  const na = typeof nextAction === 'function' ? nextAction() : null; return { label: 'Session', go: na ? na.go : "nav('plan')" };
}
function drStakes(L, s, R) {
  const left = drLeft().txt, slip = R.missDays ? `, ready date +${R.missDays} d` : '';
  if (L.met) return `${s ? s + '-day streak safe' : 'Streak started'}. Next line opens at midnight.`;
  return s ? drPick({ brutal: `Miss it and your ${s}-day streak dies${slip}.`, firm: `${left} to keep your ${s}-day streak.`, gentle: `Ten cards keeps your ${s}-day streak going.` })
    : drPick({ brutal: `Zero-day streak. Start one or stay at zero${slip}.`, firm: 'Start a streak today.', gentle: 'Ten cards starts a streak.' });
}
function drHQHtml() {
  const r = drInit(), t = drT(), R = drReady(t), L = drLine(), s = drStreak(), lt = drLeft(), late = lt.h < 6, d = r.debt;
  const danger = (!L.met && late) || !!d, [vl, vc] = DR_VERDICT[R.verdict], dl = R.since === null || R.since === undefined ? 0 : R.pct - R.since, g = drGhost(t, R), fa = drFastest();
  const pa = Math.min(100, g.a / 26 * 100), pp = Math.min(100, g.p / 26 * 100), behind = g.behindD > 3;
  return `<section class="panel dr-hq ${danger ? 'dr-danger' : ''}">
  ${r.pact ? '' : `<button class="dr-sign" onclick="nav('pact')">No contract signed yet · <b>Sign it (2 min) →</b></button>`}
  <div class="dr-r"><span class="dr-dot ${L.met ? 'ok' : danger ? 'bad' : ''}"></span><div class="dr-grow"><b>${L.met ? 'Line held today' : 'Today’s line'}</b> <small class="mono ${!L.met && late ? 'dr-bad' : 'muted'}" data-dr-left="${L.met ? 0 : 1}">${L.met ? '' : lt.txt}</small><br><small class="${!L.met && danger ? 'dr-bad' : 'muted'}">${esc(drStakes(L, s, R))}</small></div>${L.met || drSameAsToday(fa) ? '' : `<button class="dr-go ${danger ? 'primary' : ''}" onclick="${fa.go}">${esc(fa.label)}</button>`}</div>
  <div class="dr-r dr-ready tap" onclick="nav('ready')"><div class="dr-grow"><small class="eyebrow">${t.toUpperCase()} · ready to apply</small><div class="dr-pl"><b class="dr-pct">${R.pct}%</b><span class="tag ${vc}">${vl}</span>${dl ? `<span class="delta ${dl > 0 ? 'up' : 'down'}">${dl > 0 ? '+' : ''}${dl}</span><small class="muted">since last visit</small>` : ''}</div><small class="muted">${R.verdict === 'apply' ? 'Apply now · nearest door first' : `ETA ${R.eta ? drFmt(R.eta) + ' · ' + drIn(R.eta) : 'none at your current pace'}`}</small></div><em class="dr-arrow">→</em></div>
  <div class="dr-ghost"><div class="dr-gl3 small"><span>You <b class="mono">M${g.a.toFixed(1)}</b> · ready ${g.eta ? drFmt(g.eta) : '—'}</span><span class="muted">On-plan you <b class="mono">M${g.p.toFixed(1)}</b> · ${g.gEta ? drFmt(g.gEta) : '—'}</span><span class="${behind ? 'dr-bad' : 'dr-okc'}">${behind ? g.behindD + ' d behind' : g.behindD < -3 ? -g.behindD + ' d ahead' : 'on pace'}</span></div><div class="dr-track" title="Modules: you vs the plan"><i class="dr-fill ${behind ? 'bad' : ''}" style="width:${pa}%"></i><b class="dr-ghostm" style="left:${pp}%"></b></div></div>
  ${d ? `<div class="dr-debt"><div class="dr-grow"><b class="dr-bad">Debt</b> <small>${d.days.length} missed day${d.days.length > 1 ? 's' : ''}${typeof dueCards === 'function' ? ' · ' + dueCards().length + ' overdue cards' : ''}</small></div><button class="primary dr-go" onclick="drPay()">Pay it back</button></div>` : ''}
</section>`;
}
function drLive() {
  const r = S.dr; if (!r) return;
  if (r.cur && r.cur.day !== localDay()) return drWake();
  const lt = drLeft();
  document.querySelectorAll('[data-dr-left="1"]').forEach(el => { el.textContent = lt.txt; });
}
function drWake() { try { drTick(); drCheck(); if (tab === 'home' || tab === 'ready') render(); else drFlush(); } catch (e) { console.warn('drive', e); } }

/* ---------- view: Ready to apply? ---------- */
function drTarget(k) { S.target = k; save(); render(); }
function drToneSet(k) { if (!DR_TONES[k]) return; S.dr.tone = k; save(); render(); }
function drStrip(n) {
  const t = localDay(); let h = '';
  for (let i = n - 1; i >= 0; i--) { const d = drAdd(t, -i), st = d < S.dr.since ? 'pre' : d === t ? (drMetOn(d) ? 'met' : 'open') : drDayStatus(d); h += `<i class="${st}${d === t ? ' today' : ''}" title="${d} · ${st}"></i>`; }
  return `<div class="dr-strip" aria-label="Daily line, last ${n} days">${h}</div>`;
}
function drGateRow(g) {
  const act = g.act || `nav('${g.go}')`;
  return `<details class="dr-gate ${g.ok ? 'ok' : g.coreOk ? 'mid' : 'no'}"><summary><span class="dr-ic">${g.ok ? '✓' : g.coreOk ? '~' : '✗'}</span><span class="dr-glab">${esc(g.label)}<small class="mono">${esc(g.val)}</small></span>${g.ok ? '' : `<button class="dr-gb" onclick="event.preventDefault();event.stopPropagation();${act}">Go</button>`}</summary>
  <p class="small muted">${esc(g.detail)}</p>${g.ok ? '' : `<p class="small">${g.eta ? 'At your pace this closes ~' + drFmt(g.eta) : 'No date at your current pace.'}</p>`}</details>`;
}
function drFit(w) { const ks = Object.keys(w || {}).filter(k => SKILLS[k] && w[k] > 0), sum = ks.reduce((a, k) => a + w[k], 0) || 1; return { fit: Math.round(ks.reduce((a, k) => a + w[k] * cons(k), 0) / sum), gap: ks.map(k => ({ k, g: w[k] * Math.max(0, BAR - cons(k)) })).sort((a, b) => b.g - a.g)[0] }; }
function drDoors() {
  const rs = typeof ROLES !== 'undefined' && Array.isArray(ROLES) ? ROLES : [], R = { ds: drReady('ds'), fde: drReady('fde') }, X = drCtx(), start = drD(X.start);
  return rs.map((r, i) => {
    const meta = DR_DOORS[r.id] || { tier: 3, when: 'Later' }, f = drFit(r.weights), rr = R[r.track] || R.ds;
    let when = meta.when || '', date = null, now = false;
    if (meta.tier <= 2) {
      if (rr.verdict === 'apply' || (meta.stretch && rr.verdict === 'stretch')) { now = true; when = meta.cohort ? 'Apply when a cohort opens' : 'Apply now'; }
      else {
        date = meta.stretch ? rr.etaStretch || rr.eta : rr.eta;
        if (date && meta.minMonth) date = new Date(Math.max(+date, +drPlus(start, Math.round(meta.minMonth * 30.4))));
        const mo = date ? Math.floor(drDays(start, date) / 30.4) + 1 : null;
        when = date ? `${meta.cohort ? 'Next cohort after ' : '~'}${drFmtM(date)} · month ${mo}` : 'No date at your pace';
      }
    }
    return { r, i, meta, fit: f.fit, gap: f.gap, when, date, now };
  }).sort((a, b) => (b.now - a.now) || (a.meta.tier - b.meta.tier > 1 || b.meta.tier - a.meta.tier > 1 ? a.meta.tier - b.meta.tier : 0) || ((a.date ? +a.date : 9e15) - (b.date ? +b.date : 9e15)) || a.meta.tier - b.meta.tier || b.fit - a.fit);
}
function drDoorRow(x) {
  const r = x.r, m = x.meta, title = m.title || String(r.title || '').split(/ \(|;/)[0], name = m.name || String(r.company || '').split(/ \(|,/)[0];
  const fp = Math.max(0, Math.min(100, (x.fit - 600) / (BAR - 600) * 100)), pay = String(r.pay || '').split(/(?<=\.)\s/)[0];
  return `<details class="dr-door"><summary><div class="row"><span class="eyebrow">${esc(name)}</span><span class="tag ${x.now ? 'ok' : r.track === 'fde' ? 'warn' : ''}">${r.track === 'fde' ? 'FDE' : 'DS'}</span></div><b class="dr-dt">${esc(title)}</b>
    <div class="row small"><span class="${x.now ? 'dr-okc' : ''}">${esc(x.when)}</span><span class="mono muted">fit ${x.fit}/${BAR}</span></div><div class="meter thin"><i style="width:${fp}%"></i></div></summary>
    ${m.note ? `<p class="small">${esc(m.note)}</p>` : ''}<p class="small"><b>Where</b> <span class="muted">${esc((r.where || []).slice(0, 3).join(' · '))}</span></p><p class="small"><b>Pay</b> <span class="muted">${esc(pay)}</span></p>
    ${(r.loop || []).length ? `<p class="small" style="margin:0"><b>What the loop tests</b></p><ol class="dr-loop small">${r.loop.map(l => `<li><b>${esc(l.stage)}</b>${l.what ? ` <span class="muted">${esc(String(l.what).slice(0, 180))}</span>` : ''}</li>`).join('')}</ol>` : ''}
    ${x.gap && x.gap.g > 0 ? `<p class="small"><b>Your biggest weighted gap</b> <span class="muted">${esc(SKILLS[x.gap.k])} ${Math.round(cons(x.gap.k))}/${BAR}</span></p>` : ''}
    ${typeof jobRoleToPipe === 'function' ? `<button class="wide" onclick="jobRoleToPipe(${x.i})">+ Track in pipeline</button>` : ''}</details>`;
}
function drReadyView() {
  const r = drInit(), t = drT(), R = drReady(t), [vl, vc] = DR_VERDICT[R.verdict], okN = R.gates.filter(g => g.ok).length, n = R.gates.length, g = drGhost(t, R);
  const dl = R.since === null || R.since === undefined ? 0 : R.pct - R.since, ri = R.rateInfo, perWk = x => (x * 7).toFixed(1).replace(/\.0$/, '');
  const vline = R.verdict === 'apply' ? 'Every gate is met. Apply, nearest door first.' : R.verdict === 'stretch' ? 'Core gates met: send stretch applications now (EU AI startups, Palantir partners, Anthropic’s Associate cohort). Save your top seats for the apply line.'
    : `${okN}/${n} gates met.${R.etaStretch ? ` Stretch doors open ~${drFmt(R.etaStretch)}.` : ''}`;
  const doors = drDoors(), near = doors.filter(x => x.meta.tier <= 2), far = doors.filter(x => x.meta.tier > 2), lastWk = Object.keys(r.reports).sort().pop();
  const misses30 = Object.keys(r.miss).filter(k => k >= drAdd(localDay(), -30)).length;
  app.innerHTML = `<div class="row" style="margin-bottom:12px"><button onclick="nav('home')">← HQ</button><div class="seg" style="width:auto">${['ds', 'fde'].map(k => `<button class="${t === k ? 'on' : ''}" onclick="drTarget('${k}')">${k.toUpperCase()}</button>`).join('')}</div></div>
  <section class="panel hero"><div class="eyebrow">Ready to apply? · ${esc(drTitle(t))}</div>
    <div class="dr-headline"><div class="big-num" data-count="${R.pct}">${R.pct}<small>%</small></div><div class="dr-grow"><span class="tag ${vc} dr-verdict">${vl}</span>${dl ? ` <span class="delta ${dl > 0 ? 'up' : 'down'}">${dl > 0 ? '+' : ''}${dl}</span>` : ''}<p class="small" style="margin:6px 0 0">${esc(vline)}</p></div></div>
    <div class="meter"><i style="width:${R.pct}%"></i></div>
    <p class="dr-eta"><b>${R.verdict === 'apply' ? 'Apply now.' : R.eta ? `Apply line: ${drFmt(R.eta)}` : 'No apply date at your current pace.'}</b> ${R.eta && R.verdict !== 'apply' ? `<small class="muted">${drIn(R.eta)}</small>` : ''}</p>
    <p class="small muted" style="margin:0">At your pace: ${perWk(R.rate)} sessions/week (from ${esc(ri.basis)}). On plan (${perWk(ri.plan)}/week): ${drFmt(R.etaPlan)}. Original schedule: ${drFmt(R.etaOrig)}.${R.missDays ? ` A skipped day costs ~${R.missDays} d at your recent pace${R.patternDays ? `; one skipped session a week costs ~${drSpan(R.patternDays)}` : ''}.` : ''}</p>
    <p class="small" style="margin:8px 0 0">You: M${g.a.toFixed(1)}, ready ${g.eta ? drFmt(g.eta) : '—'} <span class="muted">· on-plan you: M${g.p.toFixed(1)}, ready ${g.gEta ? drFmt(g.gEta) : '—'}</span> <span class="${g.behindD > 3 ? 'dr-bad' : 'dr-okc'}">${g.behindD > 3 ? g.behindD + ' days behind' : g.behindD < -3 ? -g.behindD + ' days ahead' : 'on pace'}</span></p>
  </section>
  <section class="panel"><div class="row"><h2 style="margin:0">Gates</h2><span class="tag ${okN === n ? 'ok' : ''}">${okN}/${n}</span></div><p class="small muted" style="margin:4px 0 6px">Hard minimums from the hiring research. ✓ met · ~ stretch level · ✗ open. Tap a row for the reasoning.</p>${R.gates.map(drGateRow).join('')}</section>
  <section class="panel"><h2>Biggest levers</h2>${R.levers.length ? R.levers.map(l => `<div class="dr-lever tap" onclick="${l.act}"><div class="dr-grow"><b>${esc(l.label)}</b><br><small class="muted">→ ${esc(l.effect)}</small></div><em class="dr-arrow">→</em></div>`).join('') : '<p class="muted small">Nothing big left to pull. Apply.</p>'}</section>
  <section class="panel"><h2>Apply plan</h2><p class="small muted" style="margin-top:-6px">Nearest door first. Fit = the role’s own skill weights × your proven ratings, against the junior bar ${BAR}. Dates come from your gates at your pace.</p>${near.map(drDoorRow).join('')}
    ${far.length ? `<details class="dr-far"><summary>Later doors · experienced hires (${far.length})</summary>${far.map(x => drDoorRow(x)).join('')}</details>` : ''}</section>
  <details class="panel"><summary>How the ${R.pct}% is built</summary>${R.parts.map(p => `<div class="dr-part"><div class="row"><b>${esc(p.label)}</b><small class="mono">${Math.round(p.score * 100)}% × ${Math.round(p.weight * 100)}</small></div><div class="meter thin"><i style="width:${p.score * 100}%"></i></div><small class="muted">${esc(p.detail)}</small></div>`).join('')}
    <p class="small muted">Readiness = Σ weight × part, each part reading 100% at the apply level. While any gate is open the total is capped at 94%. The verdict comes from the gates, not the %: all gates met → Apply; all stretch levels met → Stretch now. The ETA is the latest gate date, projected from your observed pace (sessions completed, rating trends, interview reps).</p></details>
  <details class="panel" id="dr-acct"><summary>Accountability settings</summary>
    <p class="small"><b>Daily line</b>: 10 recall cards, or 1 auto-graded item, or a module session step, or your XP quota. <b>Weekly</b>: ${Math.max(1, Math.round(3 * ((S.plan && S.plan.hours) || 6) / 6))} sessions.</p>
    ${drStrip(28)}<p class="small muted" style="margin:0 0 12px">${misses30} miss${misses30 === 1 ? '' : 'es'} in 30 days · ${r.paidLog.length} debt${r.paidLog.length === 1 ? '' : 's'} paid${r.debt ? ' · <b class="dr-bad">debt open</b>' : ''}</p>
    <div class="small" style="margin-bottom:6px">Tone</div><div class="seg">${Object.entries(DR_TONES).map(([k, v]) => `<button class="${drTone() === k ? 'on' : ''}" onclick="drToneSet('${k}')">${v[0]}</button>`).join('')}</div><p class="small muted">${DR_TONES[drTone()][1]}</p>
    ${r.pact ? `<div class="dr-quote"><small>Why you’re doing this</small><p>“${esc(r.pact.why)}”</p></div>` : '<p class="small muted">No contract signed.</p>'}
    <div class="stack"><button class="wide" onclick="nav('pact')">${r.pact ? 'Edit contract' : 'Sign the contract'}</button>${typeof rmView === 'function' ? `<button class="wide" onclick="nav('remind')">Phone reminders & partner alerts</button>` : ''}<button class="wide" onclick="drICSDownload()">Calendar reminders (.ics)</button>${lastWk ? `<button class="wide" onclick="drShowReport('${lastWk}')">Last weekly grade: ${esc(r.reports[lastWk].g)}</button>` : ''}</div></details>`;
}

/* ---------- view: commitment contract ---------- */
function drPactView() {
  const r = drInit(), first = !r.pact, p = Object.assign(drPactDefault(), r.pact || {});
  app.innerHTML = `<div class="row" style="margin-bottom:12px"><button onclick="nav('${first ? 'home' : 'ready'}')">← Back</button>${first ? '' : `<span class="chip">Signed ${esc(p.at || '')}</span>`}</div>
  <section class="panel hero"><div class="eyebrow">Commitment contract</div><h1>${first ? 'Sign it.' : 'Your contract'}</h1><p class="muted" style="margin:0">Your words, not the app’s. FIELDCRAFT quotes them back when you slip: on the reckoning after a missed day, on bad weekly grades, and on the Ready screen.</p></section>
  <section class="panel dr-form"><label>Why I’m doing this<textarea id="dr-why" placeholder="e.g. I want a job where I build the thing, not just model it. Palantir first, Anthropic one day, €3.6–5k a month.">${esc(p.why)}</textarea></label>
    <label>What quitting costs me<textarea id="dr-cost" placeholder="e.g. Another year in a role I’ve outgrown, and knowing I stopped because it got boring.">${esc(p.cost)}</textarea></label>
    <label>Accountability partner (optional)<input type="text" id="dr-partner" maxlength="40" value="${esc(p.partner)}" placeholder="Name of someone who gets your weekly grade"></label></section>
  <section class="panel dr-form"><h3>My three ~2 h sessions</h3>${[0, 1, 2].map(i => `<div class="dr-slot"><select id="dr-d${i}" aria-label="Session ${i + 1} day">${DR_WD.map((w, j) => `<option value="${j + 1}" ${p.days[i] && p.days[i].d === j + 1 ? 'selected' : ''}>${w}</option>`).join('')}</select><input type="time" id="dr-t${i}" aria-label="Session ${i + 1} time" value="${esc(p.days[i] ? p.days[i].t : '19:00')}"></div>`).join('')}
    <div class="dr-slot"><label>Daily 10-min recall<input type="time" id="dr-recall" value="${esc(p.recall)}"></label><label>Last call<input type="time" id="dr-last" value="${esc(p.last)}"></label></div></section>
  <section class="panel"><h3>Tone</h3><div class="seg">${Object.entries(DR_TONES).map(([k, v]) => `<button class="${drTone() === k ? 'on' : ''}" onclick="drToneSet('${k}')">${v[0]}</button>`).join('')}</div><p class="small muted" style="margin:8px 0 0">${DR_TONES[drTone()][1]} It never comments on you as a person, only on what a miss costs.</p></section>
  <button class="primary wide" onclick="drSign()">${first ? 'Sign the contract' : 'Save changes'}</button>
  ${typeof rmView === 'function' ? `<button class="wide" style="margin-top:10px" onclick="nav('remind')">Phone reminders & partner alerts</button>` : ''}
  <button class="wide" style="margin-top:10px" onclick="drICSDownload()">Calendar reminders (.ics)</button>`;
}
function drSign() {
  const v = id => ((document.getElementById(id) || {}).value || '').trim();
  const p = { why: v('dr-why'), cost: v('dr-cost'), partner: v('dr-partner'), days: [0, 1, 2].map(i => ({ d: +v('dr-d' + i) || [2, 4, 6][i], t: v('dr-t' + i) || '19:00' })), recall: v('dr-recall') || '08:30', last: v('dr-last'), at: localDay() };
  if (drWords(p.why) < 4 || drWords(p.cost) < 3) { drToast('Write a real sentence for both. It gets quoted back to you.'); return; }
  if (new Set(p.days.map(x => x.d)).size < 3) { drToast('Pick three different days.'); return; }
  const first = !S.dr.pact; S.dr.pact = p; save(); drSfx('check'); drBuzz(20);
  drOverlay(`<div class="eyebrow">${first ? 'Signed' : 'Saved'}</div><h2 class="dr-h">${first ? 'Contract signed.' : 'Contract updated.'}</h2><p class="muted">Now put it where you can’t ignore it: three session blocks, a daily 10-minute recall and a last call, each with an alert. One file for iOS, Google or Outlook calendars.</p>
    <button class="primary wide" onclick="drICSDownload();drClose(this);nav('home')">Add to calendar (.ics)</button><button class="wide dr-later" onclick="drClose(this);nav('home')">Done</button>`);
}

/* ---------- CSS (inherits the app's variables; no hard-coded colours) ---------- */
function drCSS() {
  if (document.getElementById('dr-css')) return;
  const s = document.createElement('style'); s.id = 'dr-css';
  s.textContent = `.dr-hq{display:grid;gap:12px;padding:14px 16px}
.dr-hq.dr-danger{border-color:var(--bad);background:linear-gradient(color-mix(in srgb,var(--bad) 11%,transparent),transparent 80%),var(--panel)}
.dr-r{display:flex;align-items:center;gap:10px}.dr-grow{flex:1;min-width:0}
.dr-dot{width:10px;height:10px;border-radius:50%;background:var(--line2);flex:none;align-self:flex-start;margin-top:6px}.dr-dot.ok{background:var(--ok)}.dr-dot.bad{background:var(--bad);animation:drPulse 1.1s ease-in-out infinite}
@keyframes drPulse{50%{opacity:.25}}
.dr-bad{color:var(--bad)}.dr-okc{color:var(--ok)}
button.dr-go{padding:9px 12px;font-size:12px;flex:none}
.dr-ready{border-top:1px solid var(--line);padding-top:10px;cursor:pointer}.dr-pl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:2px 0}
.dr-pct{font:800 26px/1 var(--mono);letter-spacing:-.04em}.dr-arrow{font:800 20px var(--sans);font-style:normal;color:var(--sig)}
.dr-gl3{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
.dr-track{position:relative;height:8px;background:var(--line);border-radius:4px;margin:7px 0 2px}
.dr-fill{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--sig)}.dr-fill.bad{background:var(--bad)}
.dr-ghostm{position:absolute;top:-4px;width:3px;height:16px;margin-left:-1px;border-radius:1px;background:var(--ink);opacity:.8}
.dr-debt{display:flex;align-items:center;gap:10px;border:1px solid var(--bad);border-radius:6px;padding:8px 10px;background:color-mix(in srgb,var(--bad) 8%,transparent)}
button.dr-sign{width:100%;text-align:left;border-style:dashed;font-size:13px;padding:9px 12px}button.dr-sign b{color:var(--sig)}
.fx-card.dr-card{text-align:left;width:min(400px,100%);max-height:88vh;overflow:auto}.fx-card.dr-reck{border-color:var(--bad);box-shadow:0 0 70px color-mix(in srgb,var(--bad) 30%,transparent)}
.dr-card .dr-h{font-size:26px;margin:6px 0 8px}.dr-sub{font-size:16px;font-weight:650;line-height:1.4}
button.dr-later{background:transparent;border-color:transparent;color:var(--muted);margin-top:6px;font-size:13px}
button.dr-face{margin-top:6px;border-color:var(--bad);color:var(--bad)}
.dr-costs{margin:6px 0 4px}.dr-cost{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:9px 0;border-bottom:1px solid var(--line);animation:rise .4s var(--ease) both}
.dr-cost small{display:block;color:var(--muted);font-size:12px}.dr-cost b{font:800 14px var(--mono);color:var(--bad);text-align:right;white-space:nowrap}
.dr-cost:nth-child(2){animation-delay:.12s}.dr-cost:nth-child(3){animation-delay:.24s}.dr-cost:nth-child(4){animation-delay:.36s}.dr-cost:nth-child(5){animation-delay:.48s}
.dr-act{position:sticky;bottom:-20px;margin:0 -22px -20px;padding:10px 22px 16px;background:linear-gradient(180deg,transparent,var(--panel) 14px);z-index:1}.dr-act .primary{margin-top:0}
.dr-quote{border-left:3px solid var(--sig);padding:8px 12px;margin:14px 0;background:var(--bg2);border-radius:0 6px 6px 0}.dr-quote p{margin:2px 0 8px;font-size:15px;font-weight:650;line-height:1.4}.dr-quote small{font:600 10px var(--mono);letter-spacing:.1em;text-transform:uppercase}
.dr-grade{font:900 110px/1 var(--sans);font-stretch:125%;letter-spacing:-.06em;margin:4px 0 6px;text-align:center}.dr-gA,.dr-gB{color:var(--ok)}.dr-gC{color:var(--sig2)}.dr-gD,.dr-gF{color:var(--bad)}
.dr-rgrid{grid-template-columns:repeat(3,1fr);margin:10px 0}.dr-rgrid .stat b{font-size:17px}
.dr-headline{display:flex;align-items:center;gap:16px}.dr-headline .big-num{margin:6px 0}.dr-verdict{font-size:12px;padding:4px 10px}
.dr-eta{margin:4px 0 6px;font-size:16px}
details.dr-gate{border:0;border-bottom:1px solid var(--line);border-radius:0;padding:10px 0;margin:0;background:none}details.dr-gate:last-child{border:0}
details.dr-gate>summary{display:flex;align-items:center;gap:10px}details.dr-gate>summary::before{display:none}details.dr-gate[open]>summary{margin-bottom:6px}
.dr-ic{width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font:800 13px var(--mono);flex:none;border:1px solid var(--line2)}
.dr-gate.ok .dr-ic{background:var(--ok);border-color:var(--ok);color:var(--bg)}.dr-gate.mid .dr-ic{color:var(--sig2);border-color:var(--sig2)}.dr-gate.no .dr-ic{color:var(--bad);border-color:var(--bad)}
.dr-glab{flex:1;min-width:0;font-size:14px;font-weight:650;line-height:1.3}.dr-glab small{display:block;font-weight:500;color:var(--muted);font-size:12px;margin-top:2px}
button.dr-gb{padding:6px 12px;font-size:12px;flex:none}
.dr-lever{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--line)}.dr-lever:last-child{border:0}
details.dr-door{background:var(--bg2);padding:12px 14px}details.dr-door>summary::before{display:none}.dr-dt{display:block;margin:2px 0 4px;font-size:15px}
.dr-loop{padding-left:20px;margin:4px 0 10px}.dr-loop li{margin:4px 0}details.dr-far{background:none;padding:10px 0 0;border:0}
.dr-part{margin:12px 0}
.dr-strip{display:grid;grid-template-columns:repeat(28,minmax(0,1fr));gap:3px;margin:8px 0 6px}.dr-strip i{aspect-ratio:1;border-radius:2px;background:var(--line);display:block}
.dr-strip i.met{background:var(--sig)}.dr-strip i.short{background:var(--sig2);opacity:.55}.dr-strip i.missed{background:var(--bad)}.dr-strip i.shield{background:repeating-linear-gradient(45deg,var(--muted) 0 2px,var(--line) 2px 5px)}.dr-strip i.pre{opacity:.3}.dr-strip i.today{outline:1.5px solid var(--ink);outline-offset:1px}
.dr-form label{display:block;margin-bottom:12px;font-size:13px;color:var(--muted)}.dr-form textarea{min-height:84px;color:var(--ink);font-size:15px;margin-top:6px}.dr-form input{color:var(--ink)}
.dr-slot{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.dr-slot label{margin:0}.dr-slot select,.dr-slot input{margin-top:0}.dr-slot label input{margin-top:6px}
.dr-banner{border-color:var(--bad)}.dr-banner.dr-paidb{border-color:var(--ok)}`;
  document.head.appendChild(s);
}

/* ---------- registration and boot ---------- */
VIEWS.ready = drReadyView; VIEW_NAV.ready = 'home';
VIEWS.pact = drPactView; VIEW_NAV.pact = 'home';
function drAfter() {
  if (tab === 'home' && app && !app.querySelector('.dr-hq')) app.insertAdjacentHTML('afterbegin', drHQ()); // until home() calls drHQ() itself
  drTick(); drDebtProgress(); drInject(); drFlush();
}
function drBoot() {
  if (drBooted) return;
  try {
    drInit(); drCSS();
    const prev = render;
    render = function () { drMemo = {}; const out = prev.apply(this, arguments); try { drAfter(); } catch (e) { console.warn('drive', e); } return out; };
    drTick(); drCheck(); drBooted = true;
    if (tab === 'home' && app && !app.querySelector('.dr-hq')) app.insertAdjacentHTML('afterbegin', drHQ());
    drFlush();
    setInterval(drLive, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(drWake, 80); }); // after fx.js's applyShields
  } catch (e) { console.warn('drive boot', e); }
}
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', drBoot); else setTimeout(drBoot, 0);
