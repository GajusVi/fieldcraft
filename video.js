/* ---------- lecture videos: watch inside the app ----------
   vidList(n, 'learn:0') lists the lectures attached to a module resource (data/videos.js).
   Playing one opens a dock outside #app, so it keeps playing while you navigate, take notes or use the Lab.
   The YouTube IFrame API (privacy-enhanced youtube-nocookie.com host) reports progress: S.vid[id] = { t, d, w }.
   A lecture counts as watched at 92% or when you mark it; the first time earns XP. */
let VD = { id: null, player: null, timer: null, mini: false }, ytReady = null;
const vidState = id => (S.vid = S.vid || {})[id] || null;
const vidGroup = (n, key) => (typeof VIDEOS !== 'undefined' && VIDEOS[n] && VIDEOS[n][key]) || null;
function vidMeta(id) {
  for (const n in VIDEOS) for (const key in VIDEOS[n]) { const g = VIDEOS[n][key], v = g.v.find(x => x.id === id); if (v) return { v, g, n: +n, key }; }
  return null;
}
const vidLen = s => { s = Math.max(0, Math.round(s || 0)); const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h} h ${String(m).padStart(2, '0')} m` : `${Math.max(1, m)} min`; };
const vidClock = s => { s = Math.round(s || 0); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const vidPct = (st, v) => !st ? 0 : st.w ? 100 : Math.min(100, (+st.t || 0) / (+st.d || v.s || 1) * 100);

function vidList(n, key) {
  const g = vidGroup(n, key); if (!g) return '';
  const tot = g.v.reduce((a, v) => a + v.s, 0), done = g.v.filter(v => vidState(v.id)?.w).length;
  return `<div class="vids"><div class="vids-head"><span>${icon('play', 13)} ${g.v.length} lecture${g.v.length > 1 ? 's' : ''} · ${vidLen(tot)}</span><span class="mono ${done === g.v.length ? 'ok' : ''}">${done}/${g.v.length} watched</span></div>
  ${g.v.map(v => { const st = vidState(v.id) || {}, pct = vidPct(st, v), on = VD.id === v.id;
    return `<button class="vid ${st.w ? 'done' : ''} ${on ? 'on' : ''}" onclick="vidPlay('${v.id}')" aria-label="Play ${esc(v.t)}"><span class="vthumb"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><i class="vlen">${vidClock(v.s)}</i></span><span class="vt"><b>${esc(v.t)}</b><small>${on ? 'Now playing' : st.w ? 'Watched' : pct > 1 ? vidLen((+st.d || v.s) - (+st.t || 0)) + ' left' : esc(g.by)}</small>${pct > 1 && !st.w ? `<i class="vbar"><i style="width:${pct.toFixed(1)}%"></i></i>` : ''}</span><span class="vck">${icon(st.w ? 'check' : 'play', 14)}</span></button>`; }).join('')}</div>`;
}

function vidLoadAPI() {
  if (window.YT && YT.Player) return Promise.resolve();
  if (ytReady) return ytReady;
  ytReady = new Promise((res, rej) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') prev(); res(); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
    s.onerror = () => { ytReady = null; rej(new Error('offline')); }; document.head.appendChild(s);
    setTimeout(() => { if (!(window.YT && YT.Player)) { ytReady = null; rej(new Error('timeout')); } }, 15000);
  });
  return ytReady;
}
function vidDock() { let d = document.getElementById('vdock'); if (!d) { d = document.createElement('div'); d.id = 'vdock'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Lecture player'); document.body.appendChild(d); } return d; }
// the frame is built once per lecture; everything else updates around it so the video never restarts
function vidDockBuild() {
  const m = vidMeta(VD.id), d = vidDock();
  d.innerHTML = `<div class="vd-bar"><span class="vd-t"><b>${esc(m.v.t)}</b><small>${esc(m.g.by)} · M${m.n + 1}</small></span><button class="vd-b" onclick="vidMini()" aria-label="Minimise player" id="vd-min">${icon('down', 18)}</button><button class="vd-b" onclick="vidStop()" aria-label="Close player">${icon('x', 18)}</button></div>
  <div class="vd-frame"><div id="vd-player"></div></div><div class="vd-foot"><small>Pause before each demo. Predict, then play.</small><button id="vd-mark" onclick="vidMark()"></button></div>`;
  vidDockUpdate();
}
function vidDockUpdate() {
  const d = document.getElementById('vdock'); if (!d || !VD.id) return;
  const st = vidState(VD.id) || {};
  d.classList.toggle('vd-mini', VD.mini); document.body.classList.toggle('vd-open', !VD.mini);
  const b = document.getElementById('vd-mark'); if (b) { b.className = st.w ? 'ok' : ''; b.innerHTML = st.w ? `${icon('check', 14)} Watched` : 'Mark watched'; }
  const mn = document.getElementById('vd-min'); if (mn) { mn.innerHTML = icon(VD.mini ? 'up' : 'down', 18); mn.setAttribute('aria-label', VD.mini ? 'Expand player' : 'Minimise player'); }
}
function vidPlay(id) {
  if (!vidMeta(id)) return;
  if (VD.id === id) { VD.mini = false; vidDockUpdate(); return; }
  vidStop(true); VD = { id, player: null, timer: null, mini: false };
  vidDockBuild(); if (typeof SFX !== 'undefined') SFX.reveal();
  const st = vidState(id) || {}, start = !st.w && st.t > 15 && st.t < (st.d || 1e9) - 30 ? Math.floor(st.t) : 0;
  vidLoadAPI().then(() => {
    if (VD.id !== id) return;
    VD.player = new YT.Player('vd-player', {
      host: 'https://www.youtube-nocookie.com', videoId: id, width: '100%', height: '100%',
      playerVars: { start, rel: 0, playsinline: 1, modestbranding: 1, autoplay: 1 },
      events: { onStateChange: e => { if (VD.id !== id) return; vidSave(); if (e.data === 1) vidTick(true); else vidTick(false); if (e.data === 0) vidMark(true); } }
    });
  }).catch(() => { // no API (offline, blocked): a plain embed still plays, without progress tracking
    if (VD.id !== id) return;
    const f = document.getElementById('vd-player'); if (f) f.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&start=${start}" title="Lecture" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
  if (tab === 'week') render();
}
function vidTick(on) { clearInterval(VD.timer); VD.timer = on ? setInterval(vidSave, 5000) : null; }
function vidSave() {
  const p = VD.player, id = VD.id; if (!p || !id || typeof p.getCurrentTime !== 'function') return;
  const t = +p.getCurrentTime() || 0, d = +p.getDuration() || 0; if (!d) return;
  const prev = vidState(id) || {}; if (t < 1 && prev.t > 15) return; // player not seeked yet: keep the saved position
  S.vid[id] = { ...prev, t: Math.round(t), d: Math.round(d), at: Date.now() }; save();
  if (!prev.w && t / d >= 0.92) vidMark(true);
}
function vidMark(auto) {
  const id = VD.id; if (!id) return;
  const prev = vidState(id) || {};
  if (prev.w) { if (!auto) { S.vid[id] = { ...prev, w: 0 }; save(); vidDockUpdate(); if (tab === 'week') render(); } return; } // tap again to unmark
  S.vid[id] = { ...prev, w: 1, wd: localDay() }; save();
  const first = !prev.xp; if (first) S.vid[id].xp = 1, save();
  vidDockUpdate();
  if (first) { gain(20, { el: document.getElementById('vd-mark') }); if (typeof SFX !== 'undefined') SFX.good(1); toast(auto ? 'Lecture watched · +20 XP' : 'Marked watched · +20 XP'); }
  if (tab === 'week') render();
}
function vidMini() { VD.mini = !VD.mini; vidDockUpdate(); }
function vidStop(quiet) {
  vidSave(); vidTick(false);
  try { VD.player && VD.player.destroy && VD.player.destroy(); } catch (e) { }
  const had = VD.id; VD = { id: null, player: null, timer: null, mini: false };
  document.getElementById('vdock')?.remove(); document.body.classList.remove('vd-open');
  if (had && !quiet && tab === 'week') render();
}
addEventListener('pagehide', vidSave);
document.addEventListener('visibilitychange', () => { if (document.hidden) vidSave(); });
