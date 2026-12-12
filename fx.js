/* FIELDCRAFT feel layer: sound, haptics, motion, levels, daily quota, streak shields.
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
  const r = (el || document.querySelector('.cta') || app).getBoundingClientRect(), f = document.createElement('div');
  f.className = 'fx-float' + (crit ? ' crit' : ''); f.textContent = (crit ? 'CRIT ' : '') + '+' + x + ' XP';
  f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = (r.top + 8) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1100);
}
function confetti(n = 140) {
  if (RM) return;
  const c = document.createElement('canvas'), dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  c.className = 'fx-confetti'; c.width = W * dpr; c.height = H * dpr; document.body.appendChild(c);
  const ctx = c.getContext('2d'); ctx.scale(dpr, dpr);
  const cols = ['#ff5a1f', '#ffb020', '#efece4', '#7ee081'];
  const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.42, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, w: 4 + Math.random() * 6, h: 7 + Math.random() * 9, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now(); let last = t0;
  (function frame(t) {
    const dt = Math.min(32, t - last) / 16; last = t; ctx.clearRect(0, 0, W, H);
    for (const p of P) { p.vy += 0.38 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); ctx.restore(); }
    if (t - t0 < 2600) requestAnimationFrame(frame); else c.remove();
  })(t0);
}
function countUp() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0);
    if (RM || to === from) { el.textContent = to; return; }
    const t0 = performance.now(), d = 800;
    (function s(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(s); })(t0);
  });
}

/* ---------- levels, daily quota, streak shields ---------- */
const lvlAt = L => 50 * L * (L + 1); // XP needed to leave level L+1
function level(xp = S.xp) { let L = 0; while (xp >= lvlAt(L + 1)) L++; return L + 1; }
function lvlInfo(xp = S.xp) { const L = level(xp) - 1, a = lvlAt(L), b = lvlAt(L + 1); return { L: L + 1, cur: xp - a, need: b - a, p: (xp - a) / (b - a) }; }
const todayXP = () => S.xpLog?.[localDay()] || 0;
function dayKey(offset) { const d = new Date(); d.setDate(d.getDate() + offset); return localDay(d); }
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
function gain(x, o = {}) {
  initFx();
  const lv0 = level(), had = todayXP() >= S.goal, day = localDay(), wasActive = !!S.days[day] && S.days[day] !== 'shield';
  S.xp += x; S.xpLog[day] = (S.xpLog[day] || 0) + x; S.days[day] = true; save();
  if (!wasActive) maybeAwardShield();
  if (!o.silent) floatXP(x, o.el, o.crit);
  hud();
  const lv1 = level();
  if (lv1 > lv0) setTimeout(() => levelUp(lv1), 450);
  else if (!had && todayXP() >= S.goal) setTimeout(goalHit, 450);
}
function toast(msg) {
  const t = document.getElementById('toast'); t.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.innerHTML = '', 2400);
}
earned = function (x, msg) {
  gain(x, { silent: true }); toast(msg + ' · +' + x + ' XP');
  if (x >= 250) { SFX.fanfare(); confetti(); buzz([30, 40, 30, 40, 80]); } else { SFX.check(); buzz(15); }
};
function overlay(html) {
  const o = document.createElement('div'); o.className = 'fx-overlay'; o.innerHTML = `<div class="fx-card">${html}<button class="primary wide" onclick="this.closest('.fx-overlay').remove()">Keep going</button></div>`;
  o.addEventListener('click', e => { if (e.target === o) o.remove(); }); document.body.appendChild(o);
}
function levelUp(L) {
  SFX.level(); confetti(160); buzz([40, 60, 40, 60, 120]);
  overlay(`<div class="eyebrow">Level up</div><div class="fx-big">${L}</div><p class="muted">${lvlInfo().need} XP to level ${L + 1}. Rank: <strong>${esc(rank())}</strong></p>`);
}
function goalHit() {
  SFX.goal(); confetti(90); buzz([30, 50, 30]);
  overlay(`<div class="eyebrow">Daily quota</div><div class="fx-big" style="font-size:72px">${todayXP()}<small> XP</small></div><p class="muted">Quota hit · ${streak()} day streak${S.freezes ? ` · ${S.freezes} shield${S.freezes > 1 ? 's' : ''} banked` : ''}. Anything more today is bonus.</p>`);
}

/* ---------- icons ---------- */
const ICO = {
  home: '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
  plan: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3h6"/>',
  review: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  build: '<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
  jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  lab: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
  stats: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-4-1-6 1-9.5z"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>'
};
const icon = (k, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* ---------- header HUD ---------- */
function ring(p, size, stroke, cls = '') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.min(1, p));
  return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" class="ring-fg" style="--c:${c};stroke-dasharray:${c};stroke-dashoffset:${off}"/></svg>`;
}
function hud() {
  const h = document.getElementById('hud'); if (!h) return;
  const s = streak(), lit = !!S.days[localDay()];
  h.innerHTML = `<span class="hud-i ${lit ? 'lit' : ''}" title="Streak">${icon('flame', 15)}<b>${s}</b></span><span class="hud-i" title="Daily quota">${ring(todayXP() / S.goal, 16, 3)}<b>${Math.min(todayXP(), 999)}</b></span><span class="hud-i lv" title="Level">LV <b>${level()}</b></span>`;
}

/* ---------- wrap existing behaviour ---------- */
const _render = render;
render = function () {
  initFx();
  const changed = tab !== render.last || (tab === 'week' && curW !== render.w) || (tab === 'project' && curP !== render.p);
  render.last = tab; render.w = curW; render.p = curP;
  _render(); hud();
  if (changed && !RM) { app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter'); }
  if (changed) countUp(); else document.querySelectorAll('[data-count]').forEach(el => el.textContent = el.dataset.count);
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
