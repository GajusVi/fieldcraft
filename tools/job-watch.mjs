#!/usr/bin/env node
/* FIELDCRAFT job watcher: finds FDE / Deployment Strategist-family roles that someone living in Lithuania can take.

   usage: node tools/job-watch.mjs [previous.json] [out.json]
   Runs daily from .github/workflows/job-watch.yml, which publishes out.json to the `jobs-data` branch;
   the Jobs tab reads it from there. Node 20+, no dependencies.

   Sources: company job boards in tools/job-sources.json (Greenhouse, Lever, Ashby, Workable public APIs),
   remote boards (Himalayas, Remotive, RemoteOK, We Work Remotely, Jobicy), the latest Hacker News
   "Who is hiring?" thread, and Lithuanian boards (cvbankas.lt, cvonline.lt).

   Buckets kept:  lt      based in Lithuania (on-site, hybrid or remote within LT)
                  remote  international remote that is open to Lithuania (named, EU/EMEA-wide or worldwide)
                  fin     finance-AI / fintech employers' on-site European roles (where PE experience counts) */
import fs from 'node:fs';
import path from 'node:path';

const [prevPath, outPath = 'live-jobs.json'] = process.argv.slice(2);
const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);
const errors = [], stats = {};
const count = (k, n = 1) => { stats[k] = (stats[k] || 0) + n; };

async function get(url, { json = true, tries = 3, headers = {} } = {}) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'user-agent': UA, accept: json ? 'application/json' : '*/*', ...headers }, signal: AbortSignal.timeout(30000) });
      if (r.status === 404) return null;
      if (r.status === 429 || r.status >= 500) { last = new Error('HTTP ' + r.status); await sleep(2500 * (i + 1) ** 2); continue; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return json ? await r.json() : await r.text();
    } catch (e) { last = e; await sleep(1500 * (i + 1)); }
  }
  throw last || new Error('failed');
}
async function pool(list, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, list.length) }, async () => { while (i < list.length) { const k = i++; try { out[k] = await fn(list[k], k); } catch (e) { out[k] = null; } } }));
  return out;
}
const strip = h => String(h || '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&amp;/g, '&')
  .replace(/<[^>]+>/g, ' ').replace(/&lt;|&gt;/g, ' ').replace(/\s+/g, ' ').trim();
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
const payFmt = (cur, lo, hi) => { lo = +lo; hi = +hi || lo; if (!lo) return ''; const f = n => n.toLocaleString('en'); return `${cur || ''} ${f(lo)}${hi !== lo ? '–' + f(hi) : ''}${hi < 300 ? ' /hour' : ''}`.trim(); };
const iso = v => { if (!v) return ''; const d = typeof v === 'number' ? new Date(v < 1e12 ? v * 1000 : v) : new Date(v); return isNaN(d) ? '' : d.toISOString().slice(0, 10); };

/* ---------- classification ---------- */
const CORE = /forward[- ]?deploy|deployment strateg|deploy(?:ed|ment) (?:ai |software |ml |agentic )?engineer|\bfdse?\b|ai strateg|ai deployment|partner deployed|agent (?:strateg|engineer)|applied ai (?:engineer|architect|value)|client strateg|ai (?:implementation|solutions?) (?:engineer|strateg|specialist|consultant|architect|lead)/i;
const ADJ = /solutions? (?:engineer|architect|consultant)|implementation (?:engineer|consultant|specialist|manager)|customer (?:ai )?engineer|value engineer|technical (?:consultant|account manager)|\bai (?:engineer|consultant|specialist|enablement)|integration engineer|onboarding engineer|genai engineer|automation (?:engineer|analyst|developer)|business system engineer|ai (?:&|and) automation/i;
const LTX = /(?<![\p{L}])(?:dirbtin\p{L}* intelekt|procesų automatiz|data (?:analyst|engineer|scientist)|analytics engineer|machine learning|ml engineer|duomenų (?:analit|inžinier|mokslinink)|python|solutions? (?:engineer|architect|consultant|analyst)|ai solutions?)/iu;
const LTX_CASE = /(?<![\p{L}\-])(?:AI|DI|LLM|GenAI|GPT)(?![\p{L}])/u; // case-sensitive: "(-ai)" is a Lithuanian ending
const LTCITY = /vilni|kaun|remote|namuose|nuotol/i;
const NOTROLE = /\b(?:procurement|pirkim\p{L}*|logist\p{L}*|ekspedic\p{L}*|sales|account executive|sdr|bdr|recruit|marketing|designer|counsel|payroll|accountant)\b|buhalter|dizain|pardavim|vadybinink|teisinink|test automation|network automation|\bqa\b|gamybos|compliance engineer/iu;
const GOVUS = /public sector|federal|state & local|govtech|government/i;
const LT = /vilni|lithuan|lietuv|kaun|klaip/i;
const EUW = /europe|emea|\beu\b|european|anywhere|worldwide|global|international|baltic/i;
const NONEU = /\b(?:us|usa|u\.s\.|united states|canada|north america|americas|latam|latin america|apac|asia|india|australia|singapore|japan|brazil|mexico)\b/i;
const EUCITY = /london|united kingdom|\buk\b|england|ireland|dublin|paris|france|berlin|munich|germany|amsterdam|netherlands|madrid|barcelona|spain|lisbon|portugal|stockholm|sweden|copenhagen|denmark|oslo|norway|helsinki|finland|warsaw|poland|prague|czech|vienna|austria|zurich|switzerland|milan|italy|brussels|belgium|tallinn|estonia|riga|latvia/i;
const USREQ = /(?:must|need to|required to) (?:be )?(?:based|located|reside|live)[^.]{0,40}(?:united states|u\.s\.|\busa?\b)|\bus[- ]based\b|\bus only\b|u\.s\. only|within the (?:us|united states)|authori[sz]ed to work in the (?:us|united states)|eastern time|pacific time|\best\b hours|\bpst\b hours/i;

function tierOf(title, ltBoard) {
  if (CORE.test(title)) return 'core';
  if (NOTROLE.test(title)) return null;
  if (ADJ.test(title)) return 'adj';
  if (ltBoard && (LTX_CASE.test(title) || LTX.test(title))) return 'lt';
  return null;
}
function bucketOf(j) {
  const L = j.loc || '', remote = j.remote === true || /remote|anywhere|distributed|work from home|darbas namuose|nuotolin/i.test(L);
  const d = (j.desc || '').slice(0, 6000);
  if (j.tier === 'lt' && !LTCITY.test(L)) return null; // generic LT roles: Vilnius, Kaunas or remote only
  if (LT.test(L)) { const n = (L.match(/[\/,;]/g) || []).length; return remote && n >= 2 && !j.ltBoard ? { b: 'remote', named: n < 40 } : { b: 'lt' }; }
  if (j.ltBoard) return { b: 'lt' };
  if (remote) {
    if (USREQ.test(d)) return null;
    if (LT.test(d) && /remote/i.test(d)) return { b: 'remote', named: true };
    if (EUW.test(L) && !(NONEU.test(L) && !/europe|emea/i.test(L))) return { b: 'remote' };
    if (/^\s*(?:remote|fully remote|100% remote)?\s*$/i.test(L) && /\b(?:europe|emea|worldwide|anywhere in the world|any time ?zone|cet)\b/i.test(d) && !NONEU.test(L)) return { b: 'remote' };
    return null; // remote, but tied to another country
  }
  if (j.fin && EUCITY.test(L) && j.tier === 'core') return { b: 'fin' };
  return null;
}
function senOf(t) {
  if (/\b(?:senior|sr\.?|staff|principal|lead|manager|head|director|vp|chief|vyresn)\b/i.test(t)) return 'senior';
  if (/\b(?:junior|jr\.?|associate|new grad|graduate|entry|intern|internship|early[- ]career|apprentice|praktik|jaunes)\b/i.test(t)) return 'junior';
  return '';
}
function yearsOf(d) { // the binding minimum: the largest "N+ years ... experience/in a role" figure, else the smallest figure stated
  const t = String(d || ''), all = [], req = [];
  for (const m of t.matchAll(/(\d{1,2})\s*(\+?)\s*(?:(?:-|–|to)\s*\d{1,2}\s*)?\+?\s*years?(?!\s*old)/gi)) {
    const n = +m[1]; if (n < 1 || n > 12) continue; all.push(n);
    if (m[2] || /^.{0,40}(?:experience|in (?:a |an )?(?:technical|relevant|similar|client|customer|front|professional)|of (?:professional|hands-on|work|full|front|software|engineering)|in roles?)/i.test(t.slice(m.index + m[0].length, m.index + m[0].length + 60))) req.push(n);
  }
  return req.length ? Math.max(...req) : all.length ? Math.min(...all) : null;
}
const travelOf = d => { const m = String(d || '').match(/(\d{1,2}\s*(?:-|–|to)?\s*\d{0,2}\s*%)[^.]{0,25}travel|travel[^.]{0,40}?(\d{1,2}\s*(?:-|–|to)?\s*\d{0,2}\s*%)/i); return m ? (m[1] || m[2]).replace(/\s+/g, '') : ''; };
const langOf = (d, t) => [...new Set([...String((t || '') + ' ' + (d || '').slice(0, 8000)).matchAll(/\b(German|French|Spanish|Italian|Dutch|Swedish|Polish|Portuguese|Japanese|Arabic|Hebrew)(?:[- ]speaking| speaker| fluency|\s+\(?(?:fluent|native|C1|C2))/g)].map(m => m[1]))];

/* ---------- company boards ---------- */
async function boards() {
  const src = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/job-sources.json'), 'utf8')).boards;
  const all = [];
  await pool(src, 8, async b => {
    try {
      let jobs = [];
      if (b.ats === 'greenhouse') {
        const d = await get(`https://boards-api.greenhouse.io/v1/boards/${b.slug}/jobs`);
        jobs = (d?.jobs || []).map(j => ({ ext: j.id, title: j.title, loc: j.location?.name || '', url: j.absolute_url, posted: iso(j.first_published || j.updated_at), gh: true }));
      } else if (b.ats === 'lever') {
        const d = await get(`https://api.lever.co/v0/postings/${b.slug}?mode=json`);
        jobs = (Array.isArray(d) ? d : []).map(j => {
          const c = j.categories || {}, locs = [...new Set([c.location, ...(c.allLocations || [])].filter(Boolean))];
          const desc = [j.descriptionPlain, ...(j.lists || []).map(l => strip(l.content)), j.additionalPlain].join(' ');
          const sr = j.salaryRange; const pay = sr && sr.min ? `${sr.currency || ''} ${sr.min.toLocaleString('en')}–${(sr.max || sr.min).toLocaleString('en')}${sr.interval ? ' ' + sr.interval.replace('per-', '/') : ''}`.trim() : '';
          return { ext: j.id, title: j.text, loc: locs.join(' / '), url: j.hostedUrl, posted: iso(j.createdAt), remote: j.workplaceType === 'remote', desc, pay };
        });
      } else if (b.ats === 'ashby') {
        const d = await get(`https://api.ashbyhq.com/posting-api/job-board/${b.slug}?includeCompensation=true`);
        jobs = (d?.jobs || []).filter(j => j.isListed !== false).map(j => ({
          ext: j.id, title: j.title, loc: [...new Set([j.location, ...(j.secondaryLocations || []).map(s => s.location)].filter(Boolean))].join(' / '),
          url: j.jobUrl, posted: iso(j.publishedAt), remote: !!j.isRemote || /remote/i.test(j.workplaceType || ''), desc: j.descriptionPlain || '', pay: j.compensation?.compensationTierSummary || ''
        }));
      } else if (b.ats === 'workable') {
        const d = await get(`https://apply.workable.com/api/v1/widget/accounts/${b.slug}`);
        jobs = (d?.jobs || []).map(j => ({ ext: j.shortcode, title: j.title, loc: [j.city, j.state, j.country].filter(Boolean).join(', '), url: j.url, posted: iso(j.published_on), remote: !!j.telecommuting }));
      }
      count('boards'); count('postings', jobs.length);
      for (const j of jobs) all.push({ ...j, src: b.ats, co: b.name, fin: !!b.fin, id: `${b.ats}:${b.slug}:${j.ext}`, slug: b.slug });
    } catch (e) { errors.push(`${b.ats}/${b.slug}: ${e.message}`); }
  });
  return all;
}
async function ghDetails(list) { // Greenhouse lists carry no description: fetch it for the candidates only
  await pool(list.filter(j => j.gh).slice(0, 400), 8, async j => {
    const d = await get(`https://boards-api.greenhouse.io/v1/boards/${j.slug}/jobs/${j.ext}`);
    if (d) j.desc = strip(strip(d.content));
  });
}

/* ---------- remote boards ---------- */
async function remoteBoards() {
  const out = [];
  const add = (src, o) => { if (o.title) out.push({ src, ...o, id: src + ':' + hash(o.url || o.co + o.title) }); };
  const Q = ['forward deployed', 'deployment strategist', 'ai strategist', 'ai deployment', 'solutions engineer', 'solutions consultant', 'implementation consultant', 'applied ai', 'ai engineer', 'technical consultant'];
  for (const q of Q) for (const p of [1, 2]) {
    try {
      const d = await get(`https://himalayas.app/jobs/api/search?q=${encodeURIComponent(q)}&page=${p}`);
      for (const j of d?.jobs || []) add('himalayas', { co: j.companyName, title: j.title, loc: (j.locationRestrictions || []).join(', ') || 'Worldwide', url: j.applicationLink || j.guid, desc: strip(j.description || j.excerpt), posted: iso(j.pubDate), remote: true, pay: payFmt(j.currency, j.minSalary, j.maxSalary) });
      count('himalayas', (d?.jobs || []).length); await sleep(400);
    } catch (e) { errors.push(`himalayas "${q}": ${e.message}`); }
  }
  try {
    const d = await get('https://remotive.com/api/remote-jobs');
    for (const j of d?.jobs || []) add('remotive', { co: j.company_name, title: j.title, loc: j.candidate_required_location || '', url: j.url, desc: strip(j.description), posted: iso(j.publication_date), remote: true, pay: j.salary || '' });
    count('remotive', (d?.jobs || []).length);
  } catch (e) { errors.push('remotive: ' + e.message); }
  try {
    const d = await get('https://remoteok.com/api');
    for (const j of (Array.isArray(d) ? d.slice(1) : [])) add('remoteok', { co: j.company, title: j.position, loc: j.location || '', url: j.url, desc: strip(j.description), posted: iso(j.date), remote: true, pay: payFmt('USD', j.salary_min, j.salary_max) });
    count('remoteok', Array.isArray(d) ? d.length - 1 : 0);
  } catch (e) { errors.push('remoteok: ' + e.message); }
  for (const c of ['remote-programming-jobs', 'remote-full-stack-programming-jobs', 'remote-back-end-programming-jobs', 'remote-devops-sysadmin-jobs', 'remote-management-and-finance-jobs', 'remote-customer-support-jobs', 'all-other-remote-jobs']) {
    try {
      const x = await get(`https://weworkremotely.com/categories/${c}.rss`, { json: false });
      for (const it of String(x || '').split('<item>').slice(1)) {
        const g = t => (it.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [, ''])[1].replace(/^<!\[CDATA\[|\]\]>$/g, '');
        const [co, ...rest] = strip(g('title')).split(':');
        add('weworkremotely', { co: co.trim(), title: rest.join(':').trim(), loc: strip(g('region')), url: strip(g('link')), desc: strip(g('description')), posted: iso(g('pubDate')), remote: true });
        count('weworkremotely');
      }
      await sleep(400);
    } catch (e) { errors.push(`weworkremotely ${c}: ${e.message}`); }
  }
  try {
    const d = await get('https://jobicy.com/api/v2/remote-jobs?count=100');
    for (const j of d?.jobs || []) add('jobicy', { co: j.companyName, title: j.jobTitle, loc: j.jobGeo || '', url: j.url, desc: strip(j.jobDescription), posted: iso(j.pubDate), remote: true, pay: payFmt(j.salaryCurrency, j.annualSalaryMin, j.annualSalaryMax) });
    count('jobicy', (d?.jobs || []).length);
  } catch (e) { errors.push('jobicy: ' + e.message); }
  return out;
}
async function hackerNews() {
  const out = [];
  try {
    const u = await get('https://hacker-news.firebaseio.com/v0/user/whoishiring.json');
    let thread = null;
    for (const id of (u?.submitted || []).slice(0, 6)) { const t = await get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`); if (t && /who is hiring/i.test(t.title || '')) { thread = t; break; } }
    if (!thread) return out;
    const kids = await pool(thread.kids || [], 16, id => get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`));
    for (const k of kids) {
      if (!k || k.dead || k.deleted || !k.text) continue;
      const t = strip(k.text), head = t.slice(0, 700), first = t.split(/\s\|\s|\|/);
      if (!/remote/i.test(head)) continue;
      out.push({ src: 'hackernews', id: 'hn:' + k.id, co: first[0].slice(0, 60).trim(), title: head.slice(0, 160), loc: head.slice(0, 400), url: `https://news.ycombinator.com/item?id=${k.id}`, desc: t, posted: iso(k.time), remote: true, hn: true });
    }
    count('hackernews', kids.length); stats.hnThread = thread.title;
  } catch (e) { errors.push('hackernews: ' + e.message); }
  return out;
}

/* ---------- Lithuanian boards ---------- */
async function cvbankas() {
  const out = [], seen = new Set();
  const pages = await pool(Array.from({ length: 170 }, (_, i) => i + 1), 3, async p => {
    const h = await get(`https://www.cvbankas.lt/?page=${p}`, { json: false }); await sleep(300); return h;
  });
  for (const h of pages) {
    if (!h) continue;
    for (const m of h.matchAll(/<article class="list_article[^"]*" id="job_ad_(\d+)">([\s\S]*?)<\/article>/g)) {
      if (seen.has(m[1])) continue; seen.add(m[1]);
      const b = m[2], g = re => strip((b.match(re) || [, ''])[1]);
      const sal = g(/<span class="salary_amount">([\s\S]*?)<\/span>/), per = g(/<span class="salary_period">([\s\S]*?)<\/span>/), city = g(/<span class="list_city">([\s\S]*?)<\/span>/);
      out.push({ src: 'cvbankas', id: 'cvb:' + m[1], title: g(/<h3 class="list_h3"[^>]*>([\s\S]*?)<\/h3>/), co: g(/<span class="dib mt5 mr5">([\s\S]*?)<\/span>/), loc: city || 'Lithuania', url: (b.match(/href="([^"]+)"/) || [, ''])[1], pay: sal ? `${sal} ${per}`.replace('€/mėn.', '€/month').replace('€/val.', '€/hour') : '', remote: /namuose|nuotolin/i.test(city), ltBoard: true });
    }
  }
  count('cvbankas', out.length);
  if (out.length < 500) errors.push(`cvbankas: only ${out.length} ads parsed (layout change?)`);
  return out;
}
async function cvonline() {
  const out = [], seen = new Set(), TOWN = { 540: 'Vilnius', 501: 'Kaunas', 502: 'Klaipėda' };
  for (const kw of ['forward deployed', 'deployment', 'AI', 'artificial intelligence', 'LLM', 'solutions engineer', 'solution architect', 'strategist', 'automation', 'implementation', 'consultant', 'data analyst', 'python']) {
    try {
      const d = await get(`https://www.cvonline.lt/api/v1/vacancies-service/search?offset=0&limit=100&keywords%5B%5D=${encodeURIComponent(kw)}&fuzzy=true&suitableForRefugees=false&isHourlySalary=false&isRemoteWork=false&isQuickApply=false&sorting=LATEST`);
      for (const v of d?.vacancies || []) {
        if (seen.has(v.id)) continue; seen.add(v.id);
        const pay = v.salaryFrom || v.salaryTo ? `${v.salaryFrom ? Math.round(v.salaryFrom) : ''}${v.salaryTo ? '–' + Math.round(v.salaryTo) : '+'} €/${v.hourlySalary ? 'hour' : 'month'}` : '';
        out.push({ src: 'cvonline', id: 'cvo:' + v.id, title: v.positionTitle || '', co: v.employerName || '', loc: (TOWN[v.townId] || 'Lithuania') + (v.remoteWork ? ` (${String(v.remoteWorkType || 'remote').toLowerCase()})` : ''), url: `https://www.cvonline.lt/en/vacancy/${v.id}`, pay, posted: iso(v.publishDate), ltBoard: true });
      }
      await sleep(300);
    } catch (e) { errors.push(`cvonline "${kw}": ${e.message}`); }
  }
  count('cvonline', out.length);
  return out;
}

/* ---------- main ---------- */
const t0 = Date.now();
const [b, r, hn, cvb, cvo] = await Promise.all([boards(), remoteBoards(), hackerNews(), cvbankas(), cvonline()]);
let cand = [];
const direct = new Set(b.map(j => String(j.co).toLowerCase()));
for (const j of [...b, ...r, ...hn, ...cvb, ...cvo]) {
  const agg = ['himalayas', 'remotive', 'remoteok', 'weworkremotely', 'jobicy'].includes(j.src);
  if (agg && direct.has(String(j.co || '').toLowerCase())) continue; // we read that company's own board
  if (agg && GOVUS.test(j.title) && !/europe|emea|\buk\b|lithuan/i.test(j.loc + ' ' + (j.desc || '').slice(0, 3000))) continue;
  if (j.src === 'weworkremotely' && !/europe|emea|\bcet\b|\beu\b|lithuan|baltic|any ?time ?zone|work from anywhere in the world/i.test(j.desc || '')) continue; // WWR's "Anywhere" label is often US-only
  const text = j.hn ? j.desc.slice(0, 700) : j.title;
  j.tier = tierOf(text, j.ltBoard);
  if (!j.tier) continue;
  if (!j.gh) { const bk = bucketOf(j); if (!bk) continue; Object.assign(j, bk); }
  cand.push(j);
}
await ghDetails(cand.filter(j => j.gh && (LT.test(j.loc) || /remote|europe|emea|anywhere/i.test(j.loc) || (j.fin && EUCITY.test(j.loc) && j.tier === 'core'))));
cand = cand.filter(j => { if (!j.gh) return true; const bk = bucketOf(j); if (!bk) return false; Object.assign(j, bk); return true; });

let prev = {};
try { prev = JSON.parse(fs.readFileSync(prevPath, 'utf8')); } catch (e) { /* first run */ }
const firstSeen = Object.fromEntries((prev.jobs || []).map(j => [j.id, j.first]));
const dedup = new Map();
for (const j of cand) {
  const coKey = String(j.co || '').toLowerCase().replace(/\b(?:uab|ab|mb|všį|vši|ltd|inc|gmbh)\b|[„“"',.]/gu, '').replace(/\s+/g, ' ').trim();
  const k = (coKey + '|' + (j.hn ? j.id : String(j.title).toLowerCase().replace(/\s+/g, ' ').trim()) + '|' + j.b);
  if (dedup.has(k)) continue;
  const yrs = yearsOf(j.desc), sen = senOf(j.title);
  dedup.set(k, {
    id: j.id, b: j.b, tier: j.tier, co: String(j.co || '').slice(0, 60), title: String(j.title || '').slice(0, 160), loc: String(j.loc || '').slice(0, 160), url: j.url, src: j.src,
    remote: !!(j.remote || j.b === 'remote'), named: !!j.named, sen, yrs, jr: sen === 'junior' || (yrs !== null && yrs <= 2 && sen !== 'senior'),
    travel: travelOf(j.desc), lang: langOf(j.desc, j.title), pay: String(j.pay || '').slice(0, 60), posted: j.posted || '', first: firstSeen[j.id] || today, seen: today
  });
}
// A source that failed today keeps yesterday's roles (for up to 3 days), so an outage neither hides them nor re-flags them as new.
const failedBoards = new Set(errors.map(e => (e.match(/^(\w+)\/([\w.-]+):/) || []).slice(1).join(':')).filter(Boolean));
const failedSrc = new Set(errors.map(e => (e.match(/^(himalayas|remotive|remoteok|weworkremotely|jobicy|hackernews|cvbankas|cvonline)\b/) || [])[1]).filter(Boolean));
const stale = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
const have = new Set([...dedup.values()].map(j => j.id));
let carried = 0;
for (const j of prev.jobs || []) {
  if (have.has(j.id) || (j.seen || j.first) < stale) continue;
  if (failedSrc.has(j.src) || failedBoards.has(j.id.split(':').slice(0, 2).join(':'))) { dedup.set('carry|' + j.id, j); have.add(j.id); carried++; }
}
stats.carried = carried;
const RANK = { core: 0, adj: 1, lt: 2 };
const jobs = [...dedup.values()].sort((a, b) => RANK[a.tier] - RANK[b.tier] || (b.first > a.first) - (b.first < a.first) || (b.jr - a.jr) || a.co.localeCompare(b.co)).slice(0, 600);
if ((stats.postings || 0) < 3000 || jobs.length < 15) { console.error(`Too little data (${stats.postings || 0} postings, ${jobs.length} roles kept): not publishing.`, errors.slice(0, 10)); process.exit(1); }
const out = { v: 1, generated: new Date().toISOString(), secs: Math.round((Date.now() - t0) / 1000), stats, errors: errors.slice(0, 40), jobs };
fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out));
const by = {}; jobs.forEach(j => { const k = j.b + '/' + j.tier; by[k] = (by[k] || 0) + 1; });
console.log(`${jobs.length} roles kept in ${out.secs}s`, by, `| new today: ${jobs.filter(j => j.first === today && firstSeen[j.id] === undefined).length}`, `| errors: ${errors.length}`);
