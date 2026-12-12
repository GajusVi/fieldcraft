/* FIELDCRAFT feel layer: sound, haptics, motion, levels, daily quota, streak shields, status lamp, icons.
   Loaded last. Wraps globals from the inline script and path.js, then renders. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- settings migration ---------- */
function initFx() {
  if (S.fxV === undefined) { S.fxV = 1; S.sound = true; S.haptics = true; }
  S.goal = S.goal || 50; S.xpLog = S.xpLog || {}; S.freezes = S.freezes || 0;
}

/* ---------- sound: everything synthesised with WebAudio, no files ---------- */
let AC = null, master = null;
function audio() {
  if (!S.sound) return null;
  try {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const comp = AC.createDynamicsCompressor(); master = AC.createGain(); master.gain.value = 0.22;
      master.connect(comp); comp.connect(AC.destination);
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  } catch (e) { return null; }
}
function tone(f, t0, dur, o = {}) {
  const a = audio(); if (!a) return;
  const { type = 'triangle', vol = 0.5, glide = 0, attack = 0.004 } = o, t = a.currentTime + t0;
  const osc = a.createOscillator(), g = a.createGain();
  osc.type = type; osc.frequency.setValueAtTime(f, t);
  if (glide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, f * glide), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g); g.connect(master); osc.start(t); osc.stop(t + dur + 0.03);
}
function noise(t0, dur, o = {}) {
  const a = audio(); if (!a) return;
  const { vol = 0.2, freq = 2000, q = 0.8, sweep = 1 } = o, t = a.currentTime + t0;
  const len = Math.max(1, Math.floor(a.sampleRate * dur)), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(freq, t); f.frequency.exponentialRampToValueAtTime(freq * sweep, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t);
}
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const st = (base, semi) => base * Math.pow(2, semi / 12);
const SFX = {
  tap() { tone(2100, 0, 0.025, { type: 'square', vol: 0.035 }); },
  nav() { tone(700, 0, 0.06, { vol: 0.12, glide: 1.5 }); },
  check() { tone(660, 0, 0.07, { vol: 0.22 }); tone(990, 0.05, 0.1, { vol: 0.2 }); },
  good(c = 0) { const s = PENTA[Math.min(c, PENTA.length - 1)]; tone(st(523.25, s), 0, 0.12, { vol: 0.3 }); tone(st(523.25, s + 7), 0.06, 0.2, { vol: 0.24 }); },
  bad() { tone(196, 0, 0.24, { type: 'sine', vol: 0.34, glide: 0.6 }); noise(0, 0.07, { vol: 0.05, freq: 380 }); },
  reveal() { noise(0, 0.16, { vol: 0.1, freq: 700, sweep: 5, q: 1.1 }); },
  crit() { [0, 4, 7, 12, 16, 19].forEach((s, i) => tone(st(1046.5, s), i * 0.035, 0.16, { type: 'sine', vol: 0.16 })); },
  alarm() { [0, 0.32].forEach(t => { tone(330, t, 0.24, { type: 'square', vol: 0.07, glide: 0.75 }); tone(165, t, 0.26, { type: 'sine', vol: 0.3, glide: 0.8 }); }); },
  level() {
    [0, 4, 7, 12].forEach((s, i) => tone(st(392, s), i * 0.09, 0.26, { type: 'square', vol: 0.1 }));
    [0, 4, 7, 12].forEach(s => tone(st(784, s), 0.38, 0.9, { vol: 0.13, attack: 0.02 }));
    noise(0.38, 0.6, { vol: 0.05, freq: 6000, q: 0.5 });
  },
  goal() { [0, 4, 7, 11].forEach(s => tone(st(523.25, s), 0, 1.0, { vol: 0.12, attack: 0.03 })); tone(st(1046.5, 7), 0.18, 0.7, { type: 'sine', vol: 0.14 }); },
  fanfare() {
    [[0, 0], [4, 0.11], [7, 0.22], [12, 0.33], [7, 0.46], [12, 0.57]].forEach(([s, t]) => tone(st(392, s), t, 0.2, { type: 'square', vol: 0.09 }));
    [0, 4, 7, 12, 16].forEach(s => tone(st(392, s), 0.7, 1.2, { vol: 0.11, attack: 0.03 }));
    noise(0.7, 0.9, { vol: 0.05, freq: 5000, q: 0.4 });
  }
};
function buzz(p) { if (S.haptics !== false && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} }

/* ---------- motion ---------- */
function floatXP(x, el, crit) {
  if (RM) return;
  const r = (el || document.querySelector('.today .go') || app).getBoundingClientRect(), f = document.createElement('div');
  f.className = 'fx-float' + (crit ? ' crit' : ''); f.textContent = (crit ? 'CRIT ' : '') + '+' + x + ' XP';
  f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = Math.max(60, r.top + 8) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
}
function confetti(n = 120) {
  if (RM) return;
  const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  c.className = 'fx-confetti'; c.width = W * dpr; c.height = H * dpr; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
  const cols = ['#D4FF4A', '#D4FF4A', '#EDEAE3', '#FFB341', '#8F949C'];
  const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - 0.5) * 140, y: H * 0.4, vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 15 - 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.35, w: 2 + Math.random() * 3, h: 9 + Math.random() * 12, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now(); let last = t0;
  (function frame(t) {
    const dt = Math.min(32, t - last) / 16; last = t; ctx.clearRect(0, 0, W, H);
    const fade = Math.max(0, Math.min(1, (2600 - (t - t0)) / 600));
    ctx.globalAlpha = fade;
    for (const p of P) { p.vy += 0.36 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); ctx.restore(); }
    if (t - t0 < 2600) requestAnimationFrame(frame); else c.remove();
  })(t0);
}
// Animated numbers: <span data-count="42" [data-from="0"] [data-sign] [data-suffix="%"] [data-live]>42</span>.
// data-live elements animate on every render, others only when the view changes.
function countFmt(el, v) { v = Math.round(v); return (el.dataset.sign !== undefined && v > 0 ? '+' : '') + v + (el.dataset.suffix || ''); }
// replace only the number: child elements inside a data-count element (e.g. <small>%</small>) are kept
function countSet(el, v) {
  const txt = countFmt(el, v);
  if (!el.firstElementChild) { el.textContent = txt; return; }
  let n = [...el.childNodes].find(c => c.nodeType === 3 && /\S/.test(c.nodeValue));
  if (!n) { n = document.createTextNode(''); el.insertBefore(n, el.firstChild); }
  n.nodeValue = txt;
}
function countUp(sel = '[data-count]') {
  document.querySelectorAll(sel).forEach(el => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0);
    if (RM || to === from || !isFinite(to)) { countSet(el, to); return; }
    const t0 = performance.now(), d = +(el.dataset.dur || 900);
    countSet(el, from);
    (function s(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); countSet(el, from + (to - from) * e); if (k < 1) requestAnimationFrame(s); })(t0);
    setTimeout(() => { countSet(el, to); }, d + 80); // land on the exact value even if frames are throttled
  });
}

/* ---------- levels, daily quota, streak shields, status ---------- */
const lvlAt = L => 50 * L * (L + 1); // XP needed to leave level L+1
function level(xp = S.xp) { let L = 0; while (xp >= lvlAt(L + 1)) L++; return L + 1; }
function lvlInfo(xp = S.xp) { const L = level(xp) - 1, a = lvlAt(L), b = lvlAt(L + 1); return { L: L + 1, cur: xp - a, need: b - a, p: (xp - a) / (b - a) }; }
const todayXP = () => S.xpLog?.[localDay()] || 0;
function dayKey(offset) { const d = new Date(); d.setDate(d.getDate() + offset); return localDay(d); }
// Today's status for the lamp: go (trained today), warn (not yet), bad (missed days since the last session).
function dayState() {
  const today = localDay(), v = S.days[today];
  if (v && v !== 'shield') return { lamp: 'go', key: 'done', missed: 0, label: 'trained today' };
  const keys = Object.keys(S.days).filter(k => S.days[k] && k < today).sort();
  if (!keys.length) return { lamp: 'warn', key: 'new', missed: 0, label: 'not started' };
  const last = keys[keys.length - 1], missed = Math.max(0, Math.round((dateOf(today) - dateOf(last)) / DAY) - 1);
  if (missed > 0) {
    const d = dateOf(last); let was = 0; while (S.days[localDay(d)]) { was++; d.setDate(d.getDate() - 1); }
    return { lamp: 'bad', key: 'lost', missed, was, last, label: `${missed} day${missed > 1 ? 's' : ''} missed` };
  }
  return { lamp: 'warn', key: 'risk', missed: 0, label: 'not trained yet today' };
}
function applyShields() {
  const keys = Object.keys(S.days).filter(k => S.days[k]).sort(); if (!keys.length) return;
  const last = keys[keys.length - 1], today = localDay(); if (last >= dayKey(-1)) return;
  const gap = Math.round((dateOf(today) - dateOf(last)) / DAY) - 1; // missed days before today
  if (gap >= 1 && gap <= S.freezes) {
    for (let i = 1; i <= gap; i++) S.days[dayKey(-i)] = 'shield';
    S.freezes -= gap; save();
    setTimeout(() => toast(`Streak saved · ${gap} shield${gap > 1 ? 's' : ''} used`), 600);
  }
}
function maybeAwardShield() {
  const s = streak();
  if (s > 0 && s % 7 === 0 && S.shieldDay !== localDay() && S.freezes < 2) { S.freezes++; S.shieldDay = localDay(); save(); setTimeout(() => { toast('Streak shield earned'); SFX.check(); }, 900); }
}
// Celebrations never interrupt a run (exam, recall session, drill): they wait for its results screen.
const inRun = () => (tab === 'quiz' && typeof RUN !== 'undefined' && RUN && !RUN.done) || (tab === 'card' && rpos < rq.length) || (tab === 'mission' && mode === 'drill');
const held = {};
function celebrate(kind, v) { if (inRun()) held[kind] = v; else setTimeout(() => kind === 'level' ? levelUp(v) : goalHit(), 450); }
function flushHeld() {
  if (inRun() || (!held.level && !held.goal)) return;
  const L = held.level; delete held.level; delete held.goal;
  setTimeout(() => L ? levelUp(L) : goalHit(), 900);
}
function gain(x, o = {}) {
  initFx();
  const lv0 = level(), had = todayXP() >= S.goal, day = localDay(), wasActive = !!S.days[day] && S.days[day] !== 'shield';
  S.xp += x; S.xpLog[day] = (S.xpLog[day] || 0) + x; S.days[day] = true; save();
  if (!wasActive) maybeAwardShield();
  if (!o.silent) floatXP(x, o.el, o.crit);
  hud();
  const lv1 = level();
  if (lv1 > lv0) celebrate('level', lv1);
  else if (!had && todayXP() >= S.goal) celebrate('goal', true);
}
function toast(msg) {
  const t = document.getElementById('toast'); t.innerHTML = '<div class="toast" role="status">' + esc(msg) + '</div>';
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.innerHTML = '', 2600);
}
earned = function (x, msg) {
  gain(x, { silent: true }); toast(msg + ' · +' + x + ' XP');
  if (x >= 250) { SFX.fanfare(); confetti(); buzz([30, 40, 30, 40, 80]); } else { SFX.check(); buzz(15); }
};
/* overlay(html, opts): full-attention card. opts (all optional):
   tone: 'danger' (red alarm styling, alarm sound) · full: true (full-screen) · button: label or false (no default button)
   dismiss: false (no backdrop/Escape close) · onclose: fn. Any element with class "fx-close" inside html closes it. */
function overlay(html, o = {}) {
  // o: tone 'danger', full, button (label | false), dismiss false, sticky (no auto button, no backdrop or Escape close), onclose. Returns the overlay element.
  if (o.sticky) { o = Object.assign({}, o, { dismiss: false }); if (o.button === undefined) o.button = false; }
  const prev = document.activeElement, ov = document.createElement('div');
  ov.className = 'fx-overlay' + (o.tone ? ' ' + o.tone : '') + (o.full ? ' full' : '');
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); if (o.sticky) ov.classList.add('sticky');
  // the default button keeps an inline onclick: drive.js clones overlays (dropping listeners) and strips this button by matching it
  ov.innerHTML = `<div class="fx-card">${html}${o.button === false ? '' : `<button class="primary wide fx-close" onclick="this.closest('.fx-overlay').remove()">${esc(o.button || 'Keep going')}</button>`}</div>`;
  let shut = false;
  const close = () => { document.removeEventListener('keydown', key); if (shut) return; shut = true; ov.remove(); if (typeof o.onclose === 'function') o.onclose(); try { prev && prev.focus && prev.focus({ preventScroll: true }); } catch (e) { } };
  const key = e => { if (!ov.isConnected) return document.removeEventListener('keydown', key); if (e.key === 'Escape' && o.dismiss !== false) close(); };
  ov.addEventListener('click', e => { if ((e.target === ov && o.dismiss !== false) || e.target.closest('.fx-close')) close(); });
  document.addEventListener('keydown', key);
  document.body.appendChild(ov);
  const f = ov.querySelector('.fx-close') || ov.querySelector('button,[href]'); if (f) f.focus({ preventScroll: true });
  if (o.tone === 'danger') { SFX.alarm(); buzz([80, 60, 80, 60, 200]); }
  return ov;
}
function levelUp(L) {
  SFX.level(); confetti(150); buzz([40, 60, 40, 60, 120]);
  overlay(`<div class="eyebrow">Level up</div><div class="fx-big"><span data-count="${L}" data-from="${L - 1}" data-dur="700">${L}</span></div><p class="muted">Rank: <strong style="color:var(--ink)">${esc(rank())}</strong><br>${lvlInfo().need} XP to level ${L + 1}</p>`);
  countUp('.fx-overlay [data-count]');
}
function goalHit() {
  SFX.goal(); confetti(80); buzz([30, 50, 30]);
  overlay(`<div class="eyebrow">Daily quota hit</div><div class="fx-big" style="font-size:96px">${todayXP()}<small> XP</small></div><p class="muted">${streak()}-day streak${S.freezes ? ` · ${S.freezes} shield${S.freezes > 1 ? 's' : ''} banked` : ''}. Anything more today is a bonus.</p>`);
}

/* ---------- icons: 24px grid, 1.8 stroke ---------- */
const ICO = {
  home: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.4"/><path d="M12 1.8v4.4M12 17.8v4.4M1.8 12h4.4M17.8 12h4.4"/>',
  plan: '<circle cx="5.5" cy="18.5" r="2.3"/><circle cx="18.5" cy="5.5" r="2.3"/><path d="M7.8 18.5H15a3.3 3.3 0 0 0 0-6.6H9a3.3 3.3 0 0 1 0-6.6h7.2"/>',
  review: '<path d="M4 12a8 8 0 0 1 13.7-5.6"/><path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M18.2 2.6v4.2H14M5.8 21.4v-4.2H10"/>',
  build: '<path d="M12 2.5 20.5 7.2v9.6L12 21.5l-8.5-4.7V7.2z"/><path d="m3.5 7.2 8.5 4.7 8.5-4.7M12 11.9v9.6"/>',
  jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 13h18"/>',
  lab: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  stats: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>',
  check: '<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  half: '<path d="M6 12h12"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v.5h5v-.5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  alert: '<path d="M12 3.2 2.5 20h19z"/><path d="M12 10v4.2M12 17.2v.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  bolt: '<path d="M13 2.5 4.5 14H11l-1 7.5L18.5 10H12z"/>',
  lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  play: '<path d="M7.5 4.8v14.4L19 12z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>'
};
const icon = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ''}</svg>`;

/* ---------- header HUD (the whole cluster opens Profile) ---------- */
function ring(p, size, stroke, cls = '') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, p));
  return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-fg" style="--c:${c};stroke-dasharray:${c};stroke-dashoffset:${off}"/></svg>`;
}
function hud() {
  const h = document.getElementById('hud'); if (!h) return;
  const s = streak(), ds = dayState(), L = level();
  h.innerHTML = `<span class="hud-i" title="Streak: ${ds.label}"><span class="lamp ${ds.lamp}"></span><b>${s}</b>d</span><span class="hud-i lv" title="Level">LV<b>${L}</b></span><span class="hud-me">${icon('stats', 17)}</span>`;
  h.setAttribute('aria-label', `Profile and ratings. ${s}-day streak, ${ds.label}, level ${L}`);
}

/* ---------- wrap existing behaviour ---------- */
const _render = render;
render = function () {
  initFx();
  const changed = tab !== render.last || (tab === 'week' && curW !== render.w) || (tab === 'project' && curP !== render.p);
  render.last = tab; render.w = curW; render.p = curP;
  _render(); hud();
  if (changed && !RM) { app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); }
  else if (!changed) app.classList.remove('enter');
  if (changed) countUp();
  else { countUp('[data-count][data-live]'); document.querySelectorAll('[data-count]:not([data-live])').forEach(el => el.textContent = countFmt(el, +el.dataset.count)); }
  flushHeld();
};
const _answer = answer;
answer = function (i) {
  if (feedback) return; _answer(i);
  if (selected === 0) { SFX.good(mode === 'drill' ? combo : 2); buzz(12); if (mode === 'drill') gain(3 + Math.min(combo, 5), { el: document.querySelector('.option.good') }); }
  else { SFX.bad(); buzz([25, 40, 25]); }
};
const _reveal = reveal;
reveal = function () { SFX.reveal(); _reveal(); };

document.addEventListener('pointerdown', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.closest('#nav')) SFX.nav(); else if (!b.closest('.grades') && !b.classList.contains('option')) SFX.tap();
  buzz(4);
}, { passive: true });
document.addEventListener('change', e => { if (e.target.matches('input[type=checkbox]') && e.target.checked) { SFX.check(); buzz(12); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { applyShields(); hud(); } });

initFx(); initPlan(); applyShields(); render();
