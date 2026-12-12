/* FIELDCRAFT · Live roles: reads the daily job-watch results (tools/job-watch.mjs, run by
   .github/workflows/job-watch.yml) from the repo's `jobs-data` branch. The cache, the "seen" set
   and hidden roles live in their own localStorage key, outside S, so they never enter a progress export. */
const JL_KEY = 'fieldcraft-jobs-live';
const JL_URL = (() => { // follows the site's own repo when hosted on GitHub Pages (forks work too)
  const h = location.hostname, seg = location.pathname.split('/').filter(Boolean)[0];
  if (/\.github\.io$/i.test(h) && seg) return `https://raw.githubusercontent.com/${h.split('.')[0]}/${seg}/jobs-data/live-jobs.json`;
  return 'https://raw.githubusercontent.com/GajusVi/fieldcraft/jobs-data/live-jobs.json';
})();
const JL_TTL = 3 * 3600e3;
const JL_BUCKET = { lt: 'Vilnius / LT', remote: 'Remote · LT ok', fin: 'Finance AI' };
const JL_TIER = { core: ['FDE / DS', 'ok'], adj: ['Adjacent', ''], lt: ['LT data / AI', ''] };
let jlF = 'all', jlJr = false, jlNewOnly = false, jlCore = false, jlQ = '', jlBusy = false, jlErr = '', jlNew = null, jlShowHidden = false;

(function jlCSS() {
  if (document.getElementById('jl-css')) return;
  const s = document.createElement('style'); s.id = 'jl-css';
  s.textContent = `.jl-card{padding:14px 16px}.jl-card.jl-new{border-left:3px solid var(--sig2)}.jl-t{margin:4px 0 2px;font-size:17px}.jl-t a{color:var(--ink);text-decoration:none}.jl-t a:hover{text-decoration:underline}
.jl-tags{display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end}.jl-card>.jl-tags{justify-content:flex-start}.jl-facts{margin:8px 0 6px}.jl-act{justify-content:flex-start;gap:6px;flex-wrap:wrap}
a.jl-btn{display:inline-flex;align-items:center;min-height:44px;padding:7px 11px;border:1px solid var(--line2);border-radius:var(--r);background:var(--panel2);color:var(--ink);font:600 12px/1.2 var(--sans);text-decoration:none}a.jl-btn:hover{border-color:var(--line3);background:var(--panel3)}
.jl-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.jl-chips .chip{min-height:36px;background:var(--bg2);cursor:pointer}.jl-chips .chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
input.jl-q{display:block;width:100%;min-height:46px;background:var(--bg2);border:1px solid var(--line2);border-radius:var(--r);padding:10px 12px;font-size:16px}
button.jl-link{min-height:32px;padding:4px 8px;background:none;border:0;color:var(--sig);font:600 12px var(--mono);text-decoration:underline}
.jl-hot{border-left:3px solid var(--sig2)}.seg button small{opacity:.6;margin-left:4px}`;
  document.head.appendChild(s);
})();

function jlStore() { try { return JSON.parse(localStorage.getItem(JL_KEY)) || {}; } catch (e) { return {}; } }
function jlSave(o) { try { localStorage.setItem(JL_KEY, JSON.stringify(o)); } catch (e) { /* quota: the cache is optional */ } }
function jlData() { const d = jlStore().data; return d && Array.isArray(d.jobs) ? d : null; }
function jlValid(d) { return d && d.v === 1 && Array.isArray(d.jobs) && typeof d.generated === 'string'; }
function jlAgo(t) {
  const m = Math.max(0, (Date.now() - new Date(t).getTime()) / 60000);
  return m < 60 ? Math.round(m) + ' min ago' : m < 2880 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago';
}
function jlUnseen(d = jlData()) { if (!d) return []; const k = jlStore().known; return k ? d.jobs.filter(j => !k[j.id]) : []; }

async function jlFetch(force) {
  const st = jlStore();
  if (jlBusy || (!force && st.fetched && Date.now() - st.fetched < JL_TTL && jlData())) return null; // skipped
  jlBusy = true; jlErr = '';
  try {
    const r = await fetch(JL_URL + '?t=' + Math.floor(Date.now() / 300e3), { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (r.status === 404) throw new Error('No scan published yet');
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const d = await r.json();
    if (!jlValid(d)) throw new Error('Unexpected data format');
    const s = jlStore(); s.data = d; s.fetched = Date.now();
    if (!s.known) s.known = Object.fromEntries(d.jobs.map(j => [j.id, 1])); // first load: nothing is "new" yet
    jlSave(s); return true;
  } catch (e) { jlErr = e.message || 'Offline'; return false; }
  finally { jlBusy = false; }
}
function jlRefresh(force) {
  const was = tab; jlFetch(force).then(r => { if (r !== null && tab === was && (tab === 'jobs' || tab === 'jobLive')) render(); });
  if (force) render();
}

function jlHubCard(card) {
  jlRefresh(false);
  const d = jlData(), hidden = jlStore().hidden || {};
  if (!d) return card("jlEnter()", '◉', 'Live roles', jlBusy ? 'Loading today’s scan…' : 'Daily scan of FDE / DS roles open to Lithuania');
  const open = d.jobs.filter(j => !hidden[j.id]), core = open.filter(j => j.tier === 'core').length, nw = jlUnseen(d).filter(j => !hidden[j.id]).length;
  return card("jlEnter()", '◉', 'Live roles', `${open.length} open · ${core} FDE/DS-titled${nw ? ` · <span class="job-okc">${nw} new</span>` : ''} · ${esc(jlAgo(d.generated))}`, nw ? 'jl-hot' : '');
}

function jlTrack(id) {
  const d = jlData(), j = d && d.jobs.find(x => x.id === id); if (!j) return;
  const url = jobUrl(j.url), c = jobInit();
  if (c.apps.some(a => (url && a.url === url) || (a.co === j.co && a.role === j.title))) { toast('Already in your pipeline'); return; }
  jobNewApp({ co: j.co, role: j.title, url, notes: `Live roles · ${j.loc}${j.pay ? ' · ' + j.pay : ''}` });
  if (typeof jobSfx === 'function') jobSfx('check'); toast('Tracked · ' + j.co); render();
}
function jlHide(id) { const s = jlStore(); s.hidden = s.hidden || {}; if (s.hidden[id]) delete s.hidden[id]; else s.hidden[id] = jlToday(); jlSave(s); render(); }
function jlToday() { return new Date().toISOString().slice(0, 10); }
function jlEnter() { jlNew = null; nav('jobLive'); }
function jlMarkSeen() { const d = jlData(); if (!d) return; const s = jlStore(); s.known = Object.fromEntries(d.jobs.map(j => [j.id, 1])); jlSave(s); jlNew = new Set(); jlNewOnly = false; render(); }
function jlSearch(el) { jlQ = el.value.trim().toLowerCase(); document.querySelectorAll('.jl-card').forEach(c => { c.hidden = !!jlQ && !c.dataset.k.includes(jlQ); }); const n = document.querySelectorAll('.jl-card:not([hidden])').length, o = document.getElementById('jl-n'); if (o) o.textContent = n; }

function jlMatch(j, hidden) {
  if (!!hidden[j.id] !== jlShowHidden) return false;
  if (jlF !== 'all' && j.b !== jlF) return false;
  if (jlJr && !j.jr) return false;
  if (jlCore && j.tier !== 'core') return false;
  if (jlNewOnly && !(jlNew && jlNew.has(j.id))) return false;
  return true;
}
function jlCardHtml(j, hidden, tracked) {
  const url = jobUrl(j.url), t = JL_TIER[j.tier] || ['', ''], isNew = jlNew && jlNew.has(j.id);
  const yrs = j.jr ? '<span class="tag ok">Junior-friendly</span>' : j.yrs ? `<span class="tag">${j.yrs}+ yrs</span>` : '';
  const facts = [j.pay && `<span class="mono">${esc(j.pay)}</span>`, j.travel && `Travel ${esc(j.travel)}`, (j.lang || []).length && `Needs ${esc(j.lang.join(', '))}`, j.posted && `Posted ${esc(j.posted)}`, j.first && j.first !== j.posted && `Seen ${esc(j.first)}`, esc(j.src)].filter(Boolean).join(' · ');
  const k = [j.co, j.title, j.loc, j.pay].join(' ').toLowerCase();
  return `<section class="panel jl-card ${isNew ? 'jl-new' : ''}" data-k="${esc(k)}"${jlQ && !k.includes(jlQ) ? ' hidden' : ''}>
    <div class="row"><span class="eyebrow">${esc(j.co)}</span><span class="jl-tags">${isNew ? '<span class="tag warn">New</span>' : ''}<span class="tag ${t[1]}">${t[0]}</span></span></div>
    <h3 class="jl-t">${url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(j.title)}</a>` : esc(j.title)}</h3>
    <small class="muted">${esc(j.loc || '—')}</small>
    <div class="jl-tags" style="margin-top:8px">${j.named ? '<span class="tag ok">Lithuania named</span>' : ''}${yrs}${j.remote && j.b !== 'remote' ? '<span class="tag">Remote</span>' : ''}</div>
    <p class="small muted jl-facts">${facts}</p>
    <div class="row jl-act">${url ? `<a class="jl-btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open ↗</a>` : ''}<button class="job-sm" onclick="jlTrack('${esc(j.id)}')" ${tracked ? 'disabled' : ''}>${tracked ? 'In pipeline' : '+ Track'}</button><button class="job-sm" onclick="jlHide('${esc(j.id)}')">${hidden[j.id] ? 'Unhide' : 'Hide'}</button></div>
  </section>`;
}

function jlView() {
  const st = jlStore(), d = jlData(), hidden = st.hidden || {};
  if (!d && !jlBusy && !jlErr) jlRefresh(false);
  let h = jobBack() + `<div class="eyebrow">Live roles · daily scan</div><h1>Live roles</h1>`;
  if (!d) {
    h += `<section class="panel"><p>${jlBusy ? 'Loading today’s scan…' : jlErr ? `Couldn't load the scan: <span class="muted">${esc(jlErr)}</span>` : 'No scan loaded yet.'}</p>
      <p class="small muted">A GitHub Action scans ~190 company boards, 5 remote job sites, HN "Who is hiring" and cvbankas / cvonline every morning (≈07:17 Vilnius) and keeps roles open to someone in Lithuania. It needs the network the first time; after that the last scan stays on this device.</p>
      <button onclick="jlRefresh(true)" ${jlBusy ? 'disabled' : ''}>Try again</button></section>`;
    app.innerHTML = h; return;
  }
  // "New" = not on the list at your previous visit. Badges stay for this visit; the hub count resets once you have looked.
  if (!jlNew) jlNew = new Set();
  const unseen = jlUnseen(d); if (unseen.length) { unseen.forEach(j => jlNew.add(j.id)); st.known = Object.fromEntries(d.jobs.map(j => [j.id, 1])); jlSave(st); }
  const ageH = (Date.now() - new Date(d.generated).getTime()) / 3600e3, tracked = new Set(jobInit().apps.map(a => a.url).filter(Boolean));
  const s = d.stats || {}, srcN = ['himalayas', 'remotive', 'remoteok', 'weworkremotely', 'jobicy', 'hackernews', 'cvbankas', 'cvonline'].filter(k => s[k]).length;
  const list = d.jobs.filter(j => jlMatch(j, hidden)), nNew = d.jobs.filter(j => !hidden[j.id] && jlNew.has(j.id)).length, nHid = Object.keys(hidden).filter(id => d.jobs.some(j => j.id === id)).length;
  const cnt = b => d.jobs.filter(j => !hidden[j.id] && (b === 'all' || j.b === b)).length;
  h += `<p class="muted small">Scan ${esc(jlAgo(d.generated))} · ${(s.postings || 0).toLocaleString('en')} postings from ${s.boards || '?'} company boards + ${srcN} job sites · kept only roles open to Lithuania. ${jlBusy ? 'Refreshing…' : `<button class="jl-link" onclick="jlRefresh(true)">Refresh</button>`}</p>`;
  if (ageH > 50) h += `<div class="feedback part"><p class="small" style="margin:0"><strong>This scan is ${Math.round(ageH / 24)} days old.</strong> GitHub pauses scheduled workflows after 60 days without repo activity: open the repo's Actions tab → Job watch → Enable / Run workflow.</p></div>`;
  if (jlErr && !jlBusy) h += `<p class="small muted">Couldn't refresh (${esc(jlErr)}). Showing the last scan saved on this device.</p>`;
  h += `<div class="seg" style="margin-bottom:8px">${[['all', 'All'], ['lt', 'Vilnius / LT'], ['remote', 'Remote · LT ok'], ['fin', 'Finance AI']].map(([k, l]) => `<button class="${jlF === k ? 'on' : ''}" onclick="jlF='${k}';render()">${l} <small>${cnt(k)}</small></button>`).join('')}</div>
  <div class="jl-chips">${[['jlCore', jlCore, 'FDE / DS titles only'], ['jlJr', jlJr, 'Junior-friendly'], ['jlNewOnly', jlNewOnly, `New since last visit (${nNew})`]].map(([v, on, l]) => `<button class="chip ${on ? 'on' : ''}" aria-pressed="${on}" onclick="${v}=!${v};render()">${l}</button>`).join('')}${nHid ? `<button class="chip ${jlShowHidden ? 'on' : ''}" aria-pressed="${jlShowHidden}" onclick="jlShowHidden=!jlShowHidden;render()">Hidden (${nHid})</button>` : ''}</div>
  <input type="search" class="jl-q" placeholder="Filter by company, title, city…" value="${esc(jlQ)}" oninput="jlSearch(this)" aria-label="Filter roles">
  <div class="row" style="margin:6px 0 10px"><small class="muted"><span id="jl-n">${list.filter(j => !jlQ || [j.co, j.title, j.loc, j.pay].join(' ').toLowerCase().includes(jlQ)).length}</span> roles</small>${nNew ? `<button class="jl-link" onclick="jlMarkSeen()">Mark all as seen</button>` : ''}</div>`;
  h += list.length ? list.map(j => jlCardHtml(j, hidden, tracked.has(jobUrl(j.url)))).join('') : `<section class="panel"><p class="muted">No roles match these filters.</p></section>`;
  h += `<details class="panel"><summary>How this list is made</summary><p class="small">Every morning a GitHub Action reads the public job APIs of ~190 companies that hire forward-deployed, deployment-strategist and AI-solutions roles (Greenhouse, Lever, Ashby, Workable), plus Himalayas, Remotive, RemoteOK, We Work Remotely, Jobicy, the latest HN "Who is hiring" thread, cvbankas.lt and cvonline.lt. It keeps a role when it is in Lithuania, remote with Lithuania or the EU / EMEA / worldwide allowed, or a finance-AI role in a European hub. Remote roles tied to the US or another single country are dropped.</p>
  <p class="small"><strong>FDE / DS</strong> = forward-deployed, deployment strategist, applied-AI engineer and similar titles. <strong>Adjacent</strong> = solutions / implementation / AI engineer roles that build the same muscles. <strong>LT data / AI</strong> = Lithuanian data and AI roles: feeder jobs. <strong>Junior-friendly</strong> = a junior title or a stated minimum of 2 years or less. Years, travel and language are read from the ad text, so check the ad itself.</p>
  <p class="small muted">The company list is <span class="mono">tools/job-sources.json</span> in the repo; add a board there and it is scanned from the next morning. Hidden roles and the "seen" set stay on this device and are not part of the progress export.</p></details>`;
  app.innerHTML = h;
}

VIEWS.jobLive = jlView; VIEW_NAV.jobLive = 'jobs';
