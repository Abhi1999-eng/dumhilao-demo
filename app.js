(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const R = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

/* =========================================================
   Drawings. Everything on the page is one of these.
   ========================================================= */
const SVG = {
dogStand: `<svg class="dsvg" viewBox="0 0 220 150" aria-hidden="true">
<ellipse cx="108" cy="141" rx="72" ry="6" fill="rgba(0,0,0,.22)"/>
<g class="tail"><path d="M50 72 C30 66 22 42 34 32 C44 24 52 36 44 44" fill="none" stroke="var(--fur)" stroke-width="10" stroke-linecap="round"/></g>
<g class="leg lb2"><rect x="58" y="84" width="13" height="50" rx="6" fill="var(--fur-d)"/></g>
<g class="leg lf2"><rect x="130" y="84" width="13" height="50" rx="6" fill="var(--fur-d)"/></g>
<ellipse cx="96" cy="80" rx="54" ry="25" fill="var(--fur)"/>
<path d="M62 95 C82 104 110 104 126 97" fill="none" stroke="var(--fur-c)" stroke-width="6" stroke-linecap="round" opacity=".7"/>
<g class="leg lb1"><rect x="68" y="86" width="13" height="50" rx="6" fill="var(--fur)"/><rect x="66" y="130" width="18" height="7" rx="3.5" fill="var(--fur-c)"/></g>
<g class="leg lf1"><rect x="140" y="86" width="13" height="50" rx="6" fill="var(--fur)"/><rect x="138" y="130" width="18" height="7" rx="3.5" fill="var(--fur-c)"/></g>
<path d="M126 70 C134 52 146 40 160 38 L172 62 C160 74 148 86 136 92 Z" fill="var(--fur)"/>
<ellipse cx="141" cy="84" rx="13" ry="16" fill="var(--fur-c)"/>
<path d="M140 58 L160 70" stroke="#d9302c" stroke-width="7" stroke-linecap="round"/>
<circle cx="152" cy="74" r="4" fill="#ffcf5c"/>
<g class="head"><g class="hin">
<path class="ear e2" d="M152 36 L150 8 L168 30Z" fill="var(--fur-d)"/>
<ellipse cx="168" cy="44" rx="25" ry="21" fill="var(--fur)"/>
<ellipse cx="190" cy="55" rx="19" ry="11.5" fill="var(--fur-c)"/>
<g class="grey"><ellipse cx="189" cy="54" rx="20" ry="12.5" fill="var(--grey)"/><ellipse cx="175" cy="36" rx="9" ry="5" fill="var(--grey)"/></g>
<path class="tongue" d="M197 62 q4 12 9 0z" fill="#e2626b"/>
<ellipse cx="206" cy="50" rx="5.5" ry="4.5" fill="var(--ink)"/>
<path d="M193 62 Q200 66 207 61" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
<circle cx="175" cy="41" r="3.8" fill="var(--ink)"/><circle cx="176.3" cy="39.6" r="1.3" fill="#fff"/>
<g class="ear e1"><path d="M158 30 L163 0 L180 26Z" fill="var(--fur)"/><path d="M163 25 L165 9 L174 23Z" fill="var(--pink)"/></g>
</g></g></svg>`,

dogSit: `<svg class="dsvg" viewBox="0 0 170 200" aria-hidden="true">
<ellipse cx="85" cy="193" rx="62" ry="6" fill="rgba(0,0,0,.25)"/>
<g class="tail"><path d="M52 186 C30 190 14 180 20 166" fill="none" stroke="var(--fur)" stroke-width="10" stroke-linecap="round"/></g>
<ellipse cx="66" cy="160" rx="38" ry="30" fill="var(--fur)"/>
<path d="M50 176 C42 128 62 84 98 80 C118 80 128 102 124 132 L118 178 Z" fill="var(--fur)"/>
<rect x="112" y="122" width="12" height="64" rx="6" fill="var(--fur-d)"/>
<ellipse cx="108" cy="122" rx="14" ry="30" fill="var(--fur-c)"/>
<rect x="98" y="124" width="13" height="64" rx="6" fill="var(--fur)"/>
<rect x="96" y="182" width="19" height="8" rx="4" fill="var(--fur-c)"/><rect x="111" y="182" width="16" height="8" rx="4" fill="var(--fur-c)"/>
<ellipse cx="70" cy="188" rx="18" ry="7" fill="var(--fur-d)"/>
<path d="M92 92 L122 96" stroke="#d9302c" stroke-width="7" stroke-linecap="round"/>
<circle cx="108" cy="102" r="4" fill="#ffcf5c"/>
<g class="head"><g class="hin">
<path class="ear e2" d="M90 44 L86 14 L104 36Z" fill="var(--fur-d)"/>
<ellipse cx="108" cy="60" rx="26" ry="23" fill="var(--fur)"/>
<ellipse cx="131" cy="70" rx="18" ry="11.5" fill="var(--fur-c)"/>
<g class="grey"><ellipse cx="130" cy="69" rx="19" ry="12.5" fill="var(--grey)"/><ellipse cx="116" cy="49" rx="9" ry="5" fill="var(--grey)"/></g>
<path class="tongue" d="M136 77 q4 12 9 0z" fill="#e2626b"/>
<ellipse cx="146" cy="66" rx="5.5" ry="4.5" fill="var(--ink)"/>
<path d="M133 77 Q139 81 146 76" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
<circle cx="117" cy="55" r="3.8" fill="var(--ink)"/><circle cx="118.3" cy="53.6" r="1.3" fill="#fff"/>
<g class="ear e1"><path d="M98 40 L104 8 L120 34Z" fill="var(--fur)"/><path d="M103 34 L106 17 L114 32Z" fill="var(--pink)"/></g>
</g></g></svg>`,

mini: `<svg viewBox="0 0 300 360" aria-hidden="true">
<ellipse cx="124" cy="346" rx="62" ry="6" fill="rgba(0,0,0,.25)"/>
<g class="lg lg2"><rect x="122" y="250" width="12" height="82" rx="5" fill="#b77d5c"/><rect x="121" y="300" width="14" height="30" fill="#e8e4dc"/><ellipse cx="133" cy="336" rx="14" ry="7" fill="#111"/></g>
<g class="lg lg1"><rect x="104" y="250" width="12" height="82" rx="5" fill="#d79c78"/><rect x="103" y="300" width="14" height="30" fill="#fff"/><ellipse cx="115" cy="336" rx="14" ry="7" fill="#111"/></g>
<path d="M98 168 L82 264 L158 264 L142 168 Z" fill="#1f3b73"/>
<path d="M98 160 C100 150 140 150 142 160 L144 180 L96 180Z" fill="#f4f1ea"/>
<path d="M100 168 L90 232" stroke="#d79c78" stroke-width="10" stroke-linecap="round"/>
<g class="arm-up"><path d="M138 168 L150 202" stroke="#d79c78" stroke-width="10" stroke-linecap="round"/></g>
<g class="arm-dn2"><path d="M140 168 L150 232" stroke="#d79c78" stroke-width="10" stroke-linecap="round"/></g>
<g class="bag"><rect x="146" y="226" width="38" height="44" rx="7" fill="#ff7a59"/><path d="M154 226 q11 -16 22 0" fill="none" stroke="#c4502f" stroke-width="4"/></g>
<circle cx="120" cy="136" r="21" fill="#d79c78"/>
<path d="M99 134 C96 108 144 106 142 132 C136 120 112 118 99 134Z" fill="#1a1210"/>
<path d="M101 128 C86 140 88 160 95 168" stroke="#1a1210" stroke-width="10" fill="none" stroke-linecap="round"/>
<circle cx="130" cy="138" r="2.4" fill="#1a1210"/>
<path d="M127 148 q5 3 9 0" stroke="#7a3b2a" stroke-width="2" fill="none" stroke-linecap="round"/>
<g class="umb">
<path d="M150 110 L150 214 Q150 226 139 224" stroke="#2a2a2a" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M10 112 Q150 -30 290 112 Q267 98 243 112 Q220 98 197 112 Q173 98 150 112 Q127 98 103 112 Q80 98 57 112 Q33 98 10 112Z" fill="#f5c518"/>
<path d="M150 112 L150 8 M103 112 Q116 40 150 8 M197 112 Q184 40 150 8 M57 112 Q84 44 150 8 M243 112 Q216 44 150 8" stroke="#d9a400" stroke-width="2" fill="none"/>
<circle cx="150" cy="6" r="4" fill="#2a2a2a"/>
</g>
<circle class="hand" cx="150" cy="203" r="7" fill="#d79c78"/>
</svg>`,

scooter: `<svg viewBox="0 0 300 180" aria-hidden="true">
<ellipse cx="150" cy="174" rx="130" ry="6" fill="rgba(0,0,0,.35)"/>
<path d="M22 118 C22 86 52 74 96 74 L132 74 C140 92 140 116 134 130 L36 130 C26 130 22 126 22 118Z" fill="#3a5f86"/>
<rect x="34" y="60" width="96" height="18" rx="9" fill="#14202d"/>
<rect x="118" y="122" width="92" height="12" rx="4" fill="#2c4a6b"/>
<path d="M200 134 L216 36 L236 36 L232 134Z" fill="#3a5f86"/>
<rect x="204" y="24" width="56" height="10" rx="5" fill="#14202d"/>
<circle cx="246" cy="40" r="9" fill="#ffe9a8"/>
<path d="M30 92 L120 92" stroke="rgba(255,255,255,.18)" stroke-width="3"/>
<circle cx="64" cy="148" r="24" fill="#0b0f14"/><circle cx="64" cy="148" r="9" fill="#5a6b7d"/>
<circle cx="226" cy="148" r="24" fill="#0b0f14"/><circle cx="226" cy="148" r="9" fill="#5a6b7d"/>
</svg>`,

auto: `<svg viewBox="0 0 240 170" aria-hidden="true">
<ellipse cx="125" cy="160" rx="104" ry="7" fill="rgba(0,0,0,.3)"/>
<g class="lug"><rect x="110" y="6" width="72" height="28" rx="4" fill="#7a3fa0"/><rect x="138" y="0" width="16" height="8" rx="3" fill="none" stroke="#3a1d4d" stroke-width="3"/><path d="M110 20 L182 20" stroke="#3a1d4d" stroke-width="2"/></g>
<path d="M34 96 L34 76 C34 46 66 32 106 32 L200 32 C214 32 222 42 222 56 L222 96 Z" fill="#f2c230"/>
<rect x="30" y="94" width="196" height="42" rx="10" fill="#1f7a4a"/>
<path d="M40 92 L58 50 L98 50 L98 92Z" fill="#0d1b2a" opacity=".6"/>
<rect x="108" y="50" width="96" height="42" rx="5" fill="#0d1b2a" opacity=".6"/>
<g class="wave"><path d="M150 92 L150 72" stroke="#d79c78" stroke-width="7" stroke-linecap="round"/><circle cx="150" cy="68" r="7" fill="#d79c78"/></g>
<rect x="22" y="112" width="18" height="10" rx="3" fill="#333"/>
<circle cx="34" cy="104" r="8" fill="#fff6c8"/>
<g class="wheel"><circle cx="64" cy="140" r="20" fill="#111"/><circle cx="64" cy="140" r="8" fill="#888"/><rect x="62" y="122" width="4" height="36" fill="#555"/></g>
<g class="wheel"><circle cx="190" cy="140" r="20" fill="#111"/><circle cx="190" cy="140" r="8" fill="#888"/><rect x="188" y="122" width="4" height="36" fill="#555"/></g>
</svg>`,

gate: (() => {
  let bars = '';
  for (let x = 52; x <= 208; x += 13) bars += `<path d="M${x} 296 L${x} 92" stroke="#2a2622" stroke-width="4"/><path d="M${x-5} 94 L${x} 80 L${x+5} 94Z" fill="#2a2622"/>`;
  return `<svg viewBox="0 0 260 300" aria-hidden="true">
<rect x="0" y="40" width="44" height="260" fill="#8a4b35"/><rect x="-4" y="30" width="52" height="14" fill="#6e3a28"/>
<rect x="216" y="40" width="44" height="260" fill="#8a4b35"/><rect x="212" y="30" width="52" height="14" fill="#6e3a28"/>
<path d="M0 90 H44 M0 140 H44 M0 190 H44 M0 240 H44 M216 90 H260 M216 140 H260 M216 190 H260 M216 240 H260" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
${bars}<path d="M44 116 H216 M44 270 H216" stroke="#2a2622" stroke-width="7"/>
<circle cx="130" cy="193" r="18" fill="none" stroke="#2a2622" stroke-width="4"/></svg>`;
})(),

diya: `<svg viewBox="0 0 60 60" aria-hidden="true">
<circle cx="30" cy="24" r="22" fill="rgba(255,170,60,.25)"/>
<g class="flame"><path d="M30 6 C37 18 37 27 30 32 C23 27 23 18 30 6Z" fill="#ffb02e"/><path d="M30 16 C33 22 33 27 30 30 C27 27 27 22 30 16Z" fill="#fff3c4"/></g>
<path d="M4 34 Q30 62 56 34 Q30 42 4 34Z" fill="#b8542a"/><path d="M4 34 Q30 42 56 34" stroke="#7d3214" stroke-width="2" fill="none"/></svg>`,

chappal: `<svg viewBox="0 0 200 260" aria-hidden="true">
<path d="M60 20 C110 0 160 30 160 90 C160 150 150 200 120 240 C100 262 60 258 50 230 C36 190 40 140 36 90 C34 50 40 30 60 20Z" fill="#2f6fde"/>
<path d="M64 34 C104 20 146 44 146 92 C146 148 136 192 112 228 C98 246 70 242 62 222 C50 190 52 140 50 92 C48 56 52 40 64 34Z" fill="#f4f1ea"/>
<path d="M100 60 L60 130 M100 60 L140 128" stroke="#2f6fde" stroke-width="12" stroke-linecap="round"/>
<circle cx="100" cy="60" r="8" fill="#1a3f8a"/>
<path d="M148 150 q-10 8 0 16 q-10 8 0 16 q-10 8 0 16" fill="var(--pbg,#ffcf5c)" stroke="none"/>
<path d="M150 146 l-14 8 l12 8 l-14 8 l12 8 l-14 8 l14 8" fill="none" stroke="#1a3f8a" stroke-width="3"/>
</svg>`,

kite: `<svg viewBox="0 0 220 260" aria-hidden="true">
<path d="M110 10 L190 100 L110 190 L30 100Z" fill="#e8344e"/><path d="M110 10 L110 190 M30 100 L190 100" stroke="#8a1424" stroke-width="3"/>
<path d="M110 10 L190 100 L110 100Z" fill="#ffcf5c"/>
<path d="M110 190 q-14 18 0 30 q14 12 0 30" stroke="#16120e" stroke-width="2" fill="none"/>
<path d="M100 214 l10 -8 l10 8z M100 240 l10 -8 l10 8z" fill="#e8344e"/>
<path d="M110 100 Q-60 220 -260 300" stroke="rgba(22,18,14,.5)" stroke-width="1.5" fill="none"/>
</svg>`,

cake: `<svg viewBox="0 0 220 240" aria-hidden="true">
<ellipse cx="110" cy="226" rx="100" ry="12" fill="#e8e4dc"/>
<rect x="30" y="140" width="160" height="80" rx="12" fill="#7a3b2a"/>
<path d="M30 152 q20 18 40 0 q20 18 40 0 q20 18 40 0 q20 18 40 0 L190 140 L30 140Z" fill="#fff3e0"/>
<rect x="60" y="80" width="100" height="62" rx="10" fill="#ff7a9a"/>
<path d="M60 90 q12 12 25 0 q12 12 25 0 q12 12 25 0 q12 12 25 0 L160 80 L60 80Z" fill="#fff3e0"/>
<rect x="104" y="36" width="12" height="46" rx="3" fill="#a9bfff"/>
<path d="M104 46 l12 -6 M104 58 l12 -6 M104 70 l12 -6" stroke="#fff" stroke-width="3"/>
<g class="flame"><path d="M110 6 C118 18 118 28 110 34 C102 28 102 18 110 6Z" fill="#ffb02e"/><path d="M110 16 C113 22 113 28 110 31 C107 28 107 22 110 16Z" fill="#fff3c4"/></g>
<text x="110" y="198" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="40" fill="#fff3e0">1</text>
</svg>`,

ball: `<svg viewBox="0 0 200 200" aria-hidden="true">
<circle cx="100" cy="100" r="80" fill="#c6e83a"/>
<path d="M30 60 C80 80 80 120 30 140 M170 60 C120 80 120 120 170 140" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>
<circle cx="72" cy="70" r="14" fill="rgba(255,255,255,.35)"/>
</svg>`,

packTilt: `<svg viewBox="0 0 150 200" aria-hidden="true">
<rect x="10" y="10" width="130" height="180" rx="16" fill="#ff9f1c"/>
<rect x="10" y="10" width="130" height="22" rx="8" fill="#e0661b"/>
<path d="M10 22 H140" stroke="rgba(0,0,0,.2)" stroke-width="2" stroke-dasharray="3 5"/>
<text x="75" y="96" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="24" fill="#16120e">Dum</text>
<text x="75" y="122" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="24" fill="#16120e">Hilao</text>
<text x="75" y="150" text-anchor="middle" font-family="Instrument Serif,serif" font-style="italic" font-size="16" fill="#16120e">pehla kaur</text>
</svg>`
};

$$('[data-svg]').forEach(el => { el.innerHTML = SVG[el.dataset.svg] || ''; });
$('.diyas').innerHTML = Array.from({ length: innerWidth < 700 ? 7 : 13 }, () => `<div>${SVG.diya}</div>`).join('');
$$('.diyas .flame').forEach(f => f.style.animationDelay = (-Math.random()).toFixed(2) + 's');

// string lights across the top of the last chapter
(() => {
  const s = $('.lights'); let out = '<path d="M0 10 Q250 110 500 30 Q750 110 1000 10" fill="none" stroke="#3a2a1a" stroke-width="2" vector-effect="non-scaling-stroke"/>';
  const cols = ['#ffcf5c', '#ff6b6b', '#7fd1c7', '#c9b8ff', '#ff9f1c'];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, seg = t < .5 ? t * 2 : (t - .5) * 2;
    const x0 = t < .5 ? 0 : 500, y0 = t < .5 ? 10 : 30, cx = t < .5 ? 250 : 750, x1 = t < .5 ? 500 : 1000, y1 = t < .5 ? 30 : 10;
    const x = (1 - seg) ** 2 * x0 + 2 * (1 - seg) * seg * cx + seg * seg * x1;
    const y = (1 - seg) ** 2 * y0 + 2 * (1 - seg) * seg * 110 + seg * seg * y1;
    out += `<circle cx="${x.toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="5" fill="${cols[i % 5]}" style="animation-delay:${(i % 3) * -.4}s"/>`;
  }
  s.innerHTML = out;
})();

/* split helpers */
function splitChars(el) {
  const text = el.textContent.trim();
  el.setAttribute('aria-label', text);
  el.innerHTML = text.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
}
$$('.split').forEach(splitChars);
$$('.split-words').forEach(el => {
  el.innerHTML = el.textContent.trim().split(' ').map(w => `<span class="wd">${w}</span>`).join(' ');
});

/* toast and the buy button that admits the truth */
const toast = $('.toast'); let toastT;
function say(msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 4200); }
$('.buy').addEventListener('click', () => say('Ye dukaan asli nahi hai. Dum Hilao ek concept hai, yahan kuch nahi bikta. Laddoo ke liye apne vet se poochhiye.'));

/* =========================================================
   Particle weather, shared by rain, seasons and Diwali
   ========================================================= */
const LEAF = ['#d9772b', '#b5461f', '#e8a33a', '#8a3b12', '#c9612a'];
const HOLI = [[255, 64, 129], [255, 214, 0], [0, 200, 120], [41, 121, 255], [255, 120, 0], [170, 0, 255]];
const PETAL = ['#ff9f1c', '#ffcf5c', '#ff7a00', '#f4511e'];
const SPARK = ['#ffcf5c', '#ff9f1c', '#fff3c4', '#ff6b6b', '#7fd1c7', '#c9b8ff'];

function drawPaw(c, x, y, s, rot) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.beginPath(); c.ellipse(0, 4, 7, 6, 0, 0, 7); c.fill();
  for (const [a, b] of [[-8.5, -4], [-3, -9.5], [3, -9.5], [8.5, -4]]) { c.beginPath(); c.ellipse(a, b, 2.8, 3.6, 0, 0, 7); c.fill(); }
  c.restore();
}

class Weather {
  constructor(canvas, ground = .91) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.p = []; this.acc = {}; this.flies = 0;
    this.w = { rain: 0, leaves: 0, fog: 0, holi: 0, flies: 0, petals: 0 };
    this.wind = -2.2; this.ground = ground; this.shelterEl = null; this.onFrame = null; this.visible = false; this.running = false;
    this.resize = this.resize.bind(this); addEventListener('resize', this.resize); this.resize();
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible && !this.running) { this.running = true; requestAnimationFrame(() => this.tick()); } }).observe(canvas);
  }
  resize() { const d = Math.min(devicePixelRatio || 1, 1.75); this.W = this.c.clientWidth; this.H = this.c.clientHeight; this.c.width = this.W * d; this.c.height = this.H * d; this.x.setTransform(d, 0, 0, d, 0, 0); }
  add(t, o) { this.p.push(Object.assign({ t, life: 0 }, o)); }
  spawn(k) {
    const W = this.W, H = this.H;
    if (k === 'rain') this.add('rain', { x: R(-80, W + 200), y: R(-80, -10), vx: this.wind + R(-.5, .5), vy: R(15, 24), l: R(14, 32), a: R(.2, .55) });
    else if (k === 'leaves') this.add('leaf', { x: R(-60, W), y: -20, vx: R(.5, 1.8), vy: R(1, 2.2), r: R(7, 13), a: R(0, 6.3), va: R(-.07, .07), sw: R(0, 6.3), c: pick(LEAF) });
    else if (k === 'fog') this.add('fog', { x: R(-300, W), y: R(H * .15, H * .95), vx: R(.3, .9), r: R(140, 300), max: R(300, 520) });
    else if (k === 'holi') { const x = R(W * .05, W * .95), y = R(H * .15, H * .8), c = pick(HOLI); this.add('holi', { x, y, R: R(80, 200), c, max: R(80, 130) }); this.burst(x, y, 26, 'dust', c); }
    else if (k === 'flies') { if (this.flies > 70) return; this.flies++; this.add('fly', { x: R(0, W), y: R(H * .25, H * .9), vx: R(-.5, .5), vy: R(-.3, .3), ph: R(0, 6.3), max: R(300, 600) }); }
    else if (k === 'petals') this.add('petal', { x: R(0, W), y: -12, vx: R(-.6, .6), vy: R(1.4, 2.8), r: R(3, 6), a: R(0, 6.3), va: R(-.12, .12), sw: R(0, 6.3), c: pick(PETAL) });
  }
  burst(x, y, n = 140, kind = 'spark', col) {
    for (let i = 0; i < n; i++) {
      const a = R(0, 6.283), s = kind === 'dust' ? R(1, 6) : R(4, 17);
      this.add(kind, { x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - (kind === 'dust' ? 0 : 5), r: R(2, 5.5), c: col || pick(SPARK), max: R(60, 140), rot: R(0, 6.3), vr: R(-.2, .2) });
    }
  }
  tick() {
    if (!this.visible) { this.running = false; return; }
    requestAnimationFrame(() => this.tick());
    if (this.onFrame) this.onFrame();
    const RATES = { rain: 8, leaves: .35, fog: .06, holi: .045, flies: .15, petals: .8 };
    if (this.p.length < 1600) for (const k in RATES) {
      const w = this.w[k]; if (w <= 0.001) continue;
      this.acc[k] = (this.acc[k] || 0) + RATES[k] * w;
      while (this.acc[k] >= 1) { this.acc[k]--; this.spawn(k); }
    }
    const c = this.x, W = this.W, H = this.H, gy = H * this.ground;
    c.clearRect(0, 0, W, H);
    let sh = null;
    if (this.shelterEl) {
      const r = this.shelterEl.getBoundingClientRect(), cr = this.c.getBoundingClientRect();
      sh = { l: r.left - cr.left + r.width * .05, r: r.right - cr.left - r.width * .05, t: r.top - cr.top + r.height * .12 };
    }
    const next = [];
    c.lineCap = 'round';
    for (const q of this.p) {
      q.life++;
      switch (q.t) {
        case 'rain': {
          q.x += q.vx; q.y += q.vy;
          if (sh && q.x > sh.l && q.x < sh.r && q.y > sh.t && q.y < sh.t + 46) { if (Math.random() < .4) next.push({ t: 'spl', x: q.x, y: sh.t + R(0, 10), vx: R(-2.5, 2.5), vy: R(-4, -1.5), life: 0, max: 16 }); continue; }
          if (q.y > gy + (q.l % 1) * (H - gy) + 6) { if (Math.random() < .45) next.push({ t: 'spl', x: q.x, y: q.y, vx: R(-1.6, 1.6), vy: R(-3, -1), life: 0, max: 18 }); continue; }
          c.strokeStyle = `rgba(190,215,255,${q.a})`; c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * q.l / q.vy, q.y - q.l); c.stroke();
          break;
        }
        case 'spl': {
          if (q.life > q.max) continue;
          q.x += q.vx; q.y += q.vy; q.vy += .3;
          c.fillStyle = `rgba(200,225,255,${.6 * (1 - q.life / q.max)})`; c.fillRect(q.x, q.y, 2, 2);
          break;
        }
        case 'leaf': case 'petal': {
          q.sw += .04; q.x += q.vx + Math.sin(q.sw) * 1.3 + (q.t === 'leaf' ? .3 : 0); q.y += q.vy; q.a += q.va;
          if (q.y > H + 30 || q.x > W + 40) continue;
          c.save(); c.translate(q.x, q.y); c.rotate(q.a); c.fillStyle = q.c;
          c.beginPath(); c.ellipse(0, 0, q.r, q.r * (q.t === 'leaf' ? .45 : .7) * Math.abs(Math.cos(q.sw)) + 1, 0, 0, 7); c.fill(); c.restore();
          break;
        }
        case 'fog': {
          if (q.life > q.max) continue;
          q.x += q.vx;
          const a = Math.sin(Math.PI * q.life / q.max) * .11;
          const g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r);
          g.addColorStop(0, `rgba(235,238,242,${a})`); g.addColorStop(1, 'rgba(235,238,242,0)');
          c.fillStyle = g; c.fillRect(q.x - q.r, q.y - q.r, q.r * 2, q.r * 2);
          break;
        }
        case 'holi': {
          const k = q.life / q.max; if (k >= 1) continue;
          const r = q.R * (1 - (1 - k) ** 3), [rr, gg, bb] = q.c;
          const g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, r + 1);
          g.addColorStop(0, `rgba(${rr},${gg},${bb},${.5 * (1 - k)})`); g.addColorStop(1, `rgba(${rr},${gg},${bb},0)`);
          c.fillStyle = g; c.beginPath(); c.arc(q.x, q.y, r + 1, 0, 7); c.fill();
          break;
        }
        case 'fly': {
          if (q.life > q.max) { this.flies--; continue; }
          q.vx += R(-.05, .05); q.vy += R(-.05, .05); q.vx *= .98; q.vy *= .98; q.x += q.vx; q.y += q.vy;
          const edge = Math.min(1, q.life / 40, (q.max - q.life) / 40);
          const a = ((Math.sin(q.life * .07 + q.ph) + 1) / 2) * edge;
          c.fillStyle = `rgba(255,240,150,${a * .25})`; c.beginPath(); c.arc(q.x, q.y, 9, 0, 7); c.fill();
          c.fillStyle = `rgba(255,250,200,${a})`; c.beginPath(); c.arc(q.x, q.y, 2.2, 0, 7); c.fill();
          break;
        }
        case 'spark': case 'paw': case 'dust': {
          if (q.life > q.max) continue;
          q.vx *= .965; q.vy = q.vy * .965 + (q.t === 'dust' ? .02 : .28); q.x += q.vx; q.y += q.vy; q.rot += q.vr;
          const a = 1 - q.life / q.max;
          if (q.t === 'dust') { const [rr, gg, bb] = q.c; c.fillStyle = `rgba(${rr},${gg},${bb},${a * .7})`; c.beginPath(); c.arc(q.x, q.y, q.r * 1.4, 0, 7); c.fill(); }
          else if (q.t === 'paw') { c.globalAlpha = a; c.fillStyle = q.c; drawPaw(c, q.x, q.y, q.r / 3.2, q.rot); c.globalAlpha = 1; }
          else { c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.fillStyle = q.c; c.globalAlpha = a; c.fillRect(-q.r, -q.r * .4, q.r * 2, q.r * .8); c.restore(); }
          break;
        }
      }
      next.push(q);
    }
    this.p = next;
  }
}

/* =========================================================
   The bowl. Kibble falls, piles up, and scrolls back out.
   ========================================================= */
class Bowl {
  constructor(canvas, dogEl, packEl) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.dog = dogEl; this.pack = packEl;
    this.parts = []; this.target = 0; this.COL = 6; this.visible = false; this.running = false; this.settled = 0;
    this.resize = this.resize.bind(this); addEventListener('resize', this.resize); this.resize();
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible && !this.running) { this.running = true; requestAnimationFrame(() => this.tick()); } }).observe(canvas);
    canvas.addEventListener('click', e => {
      const r = canvas.getBoundingClientRect();
      for (let i = 0; i < 40; i++) this.parts.push(this.kib(e.clientX - r.left, e.clientY - r.top, R(-7, 7), R(-12, -3)));
    });
  }
  resize() {
    const d = Math.min(devicePixelRatio || 1, 1.75);
    this.W = this.c.clientWidth; this.H = this.c.clientHeight; this.c.width = this.W * d; this.c.height = this.H * d; this.x.setTransform(d, 0, 0, d, 0, 0);
    this.cx = this.W * (this.W < 700 ? .62 : .6); this.bw = Math.min(380, this.W * .5); this.rx = this.bw / 2; this.ry = this.bw * .1;
    this.by = this.H * .8; this.bd = this.bw * .32; this.floorY = this.by + this.bd + 4;
    this.cols = Math.ceil(this.bw / this.COL); this.h = new Float32Array(this.cols);
    this.max = Math.round(this.bw * .9);
    this.parts = this.parts.filter(p => !p.s); this.settled = 0;
    const dw = this.bw * .62, dh = dw * 150 / 220;
    Object.assign(this.dog.style, { width: dw + 'px', left: (this.cx - this.rx - dw * .8) + 'px', top: (this.floorY - dh * .93) + 'px' });
    Object.assign(this.pack.style, { left: (this.cx - this.pack.offsetWidth * .5) + 'px' });
  }
  kib(x, y, vx, vy) { return { x, y, vx, vy, r: R(4, 6.5), a: R(0, 6.3), va: R(-.3, .3), s: false, out: false, life: 0, bone: Math.random() < .18, c: pick(['#8b4a1f', '#a65e2a', '#6e3814', '#b9733a']) }; }
  inner(x) { const u = (x - this.cx) / (this.rx * .9); return Math.abs(u) >= 1 ? null : this.by + this.ry * .55 * Math.sqrt(1 - u * u); }
  col(x) { return clamp(Math.floor((x - (this.cx - this.rx)) / this.COL), 0, this.cols - 1); }
  rebuild() {
    this.h.fill(0);
    for (const p of this.parts) if (p.s) this.mark(p);
  }
  mark(p) {
    const c = this.col(p.x), f = this.inner(p.x) ?? this.by, top = f - (p.y - p.r * .6);
    for (let k = -3; k <= 3; k++) { const i = c + k; if (i < 0 || i >= this.cols) continue; this.h[i] = Math.max(this.h[i], top - Math.abs(k) * p.r * .55); }
  }
  tick() {
    if (!this.visible) { this.running = false; return; }
    requestAnimationFrame(() => this.tick());
    const falling = this.parts.reduce((n, p) => n + (!p.s && !p.out ? 1 : 0), 0);
    if (this.settled + falling < this.target) {
      const k = Math.min(6, this.target - this.settled - falling);
      for (let i = 0; i < k; i++) this.parts.push(this.kib(this.cx + R(-10, 10), this.H * .2, R(-1.4, 1.4), R(0, 3)));
    } else if (this.settled > this.target + 4) {
      let n = 6;
      for (let i = this.parts.length - 1; i >= 0 && n > 0; i--) if (this.parts[i].s) { const p = this.parts[i]; p.s = false; p.out = true; p.vy = R(-9, -4); p.vx = R(-5, 5); n--; this.settled--; }
      this.rebuild();
    }
    const c = this.x, { W, H, cx, rx, ry, by, bd } = this;
    c.clearRect(0, 0, W, H);
    // shadow + inside of the bowl
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(cx, this.floorY + 6, rx * .85, ry * .7, 0, 0, 7); c.fill();
    const ig = c.createLinearGradient(0, by - ry, 0, by + ry);
    ig.addColorStop(0, '#2b3036'); ig.addColorStop(1, '#8e98a3');
    c.fillStyle = ig; c.beginPath(); c.ellipse(cx, by, rx, ry, 0, 0, 7); c.fill();
    // kibble
    const keep = [];
    for (const p of this.parts) {
      p.life++;
      if (!p.s) {
        p.vy += .45; p.x += p.vx; p.y += p.vy; p.a += p.va;
        const f = this.inner(p.x);
        if (!p.out && f !== null && p.vy > 0) {
          const surface = f - this.h[this.col(p.x)];
          if (p.y + p.r >= surface) {
            if (surface < by - this.bw * .2) { p.out = true; p.vx = (p.x < cx ? -1 : 1) * R(2, 3.5); p.vy = -2; }
            else { p.y = surface - p.r * .4; p.s = true; p.va = 0; this.settled++; this.mark(p); }
          }
        }
        if (p.out && p.y + p.r > this.floorY && p.vy > 0 && Math.abs(p.x - cx) > rx * .8) { p.y = this.floorY - p.r; p.vy *= -.35; p.vx *= .7; if (Math.abs(p.vy) < .8) p.vy = 0; }
        if (p.out && p.life > 260) continue;
        if (p.y > H + 40) continue;
      }
      c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.fillStyle = p.c;
      if (p.bone) { c.fillRect(-p.r, -p.r * .3, p.r * 2, p.r * .6); for (const s of [-1, 1]) for (const t of [-1, 1]) { c.beginPath(); c.arc(s * p.r, t * p.r * .32, p.r * .38, 0, 7); c.fill(); } }
      else { c.beginPath(); c.ellipse(0, 0, p.r, p.r * .78, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,220,170,.25)'; c.beginPath(); c.ellipse(-p.r * .3, -p.r * .3, p.r * .35, p.r * .22, 0, 0, 7); c.fill(); }
      c.restore();
      keep.push(p);
    }
    this.parts = keep;
    // front of the bowl, drawn over the kibble that sits inside it
    const sg = c.createLinearGradient(cx - rx, 0, cx + rx, 0);
    sg.addColorStop(0, '#5f6872'); sg.addColorStop(.25, '#e9eef3'); sg.addColorStop(.45, '#9aa3ad'); sg.addColorStop(.7, '#f8fbfd'); sg.addColorStop(1, '#66707b');
    c.fillStyle = sg; c.beginPath(); c.moveTo(cx - rx, by);
    c.ellipse(cx, by, rx, ry, 0, Math.PI, 0, true);
    c.bezierCurveTo(cx + rx, by + bd * .6, cx + rx * .72, by + bd, cx + rx * .6, by + bd);
    c.lineTo(cx - rx * .6, by + bd);
    c.bezierCurveTo(cx - rx * .72, by + bd, cx - rx, by + bd * .6, cx - rx, by);
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx, by, rx, ry, 0, 0, Math.PI); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(cx, by, rx, ry, 0, Math.PI, 0); c.stroke();
    this.dog.classList.toggle('eat', this.settled > this.max * .25);
    this.dog.classList.toggle('happy', this.settled > this.max * .25);
  }
}

/* =========================================================
   Paw prints that follow the cursor
   ========================================================= */
if (fine && !reduce) {
  const cv = $('#trail'), c = cv.getContext('2d'); let W, H, prints = [], lx = null, ly = null, acc = 0, side = 1, raf = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  addEventListener('mousemove', e => {
    if (lx === null) { lx = e.clientX; ly = e.clientY; return; }
    const dx = e.clientX - lx, dy = e.clientY - ly; acc += Math.hypot(dx, dy);
    if (acc > 42) {
      acc = 0; side *= -1; const ang = Math.atan2(dy, dx);
      prints.push({ x: e.clientX + Math.cos(ang + Math.PI / 2) * 9 * side, y: e.clientY + Math.sin(ang + Math.PI / 2) * 9 * side, r: ang + Math.PI / 2, life: 1 });
      if (!raf) raf = requestAnimationFrame(draw);
    }
    lx = e.clientX; ly = e.clientY;
  }, { passive: true });
  function draw() {
    c.clearRect(0, 0, W, H);
    prints = prints.filter(p => (p.life -= .014) > 0);
    for (const p of prints) { c.fillStyle = `rgba(255,159,28,${p.life * .85})`; drawPaw(c, p.x, p.y, .9, p.r); }
    raf = prints.length ? requestAnimationFrame(draw) : 0;
  }
}

/* =========================================================
   Loader, then the whole story on the scroll
   ========================================================= */
const loader = $('#loader');
function endLoader(cb) {
  const n = $('#ldn'); let v = 0; const t0 = performance.now();
  (function step(t) {
    v = Math.min(100, Math.round(((t - t0) / 1500) ** .7 * 100)); n.textContent = v;
    if (v < 100) return requestAnimationFrame(step);
    cb();
  })(t0);
}

if (!window.gsap || !window.ScrollTrigger) {
  document.documentElement.classList.add('no-gsap');
  loader.remove(); document.body.classList.remove('loading');
  return;
}
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const lineTl = (tl, lines, t0, gap, stay, keepLast = true) => {
  lines.forEach((ln, i) => {
    const t = t0 + i * gap;
    tl.fromTo(ln, { autoAlpha: 0, y: 60, rotateX: -50, filter: 'blur(12px)' }, { autoAlpha: 1, y: 0, rotateX: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, t);
    if (!(keepLast && i === lines.length - 1)) tl.to(ln, { autoAlpha: 0, y: -60, filter: 'blur(12px)', duration: .4, ease: 'power2.in' }, t + .5 + stay);
  });
};

/* A product lands inside the story: the pack spins in, then its name, then the chips. */
const spotIn = (tl, el, t, from = { x: -260, y: 160 }) => {
  tl.set(el, { visibility: 'visible' }, t)
    .fromTo(el.querySelector('.pk'), { x: from.x, y: from.y, rotationY: -540, rotation: -35, scale: .3, autoAlpha: 0 },
      { x: 0, y: 0, rotationY: 0, rotation: -4, scale: 1, autoAlpha: 1, duration: 1, ease: 'back.out(1.4)' }, t)
    .fromTo(el.querySelectorAll('.spot-txt > :not(.chips)'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .1, duration: .4, ease: 'power3.out' }, t + .4)
    .fromTo(el.querySelectorAll('.chips li'), { scale: 0, rotation: () => R(-30, 30) }, { scale: 1, rotation: 0, stagger: .1, duration: .4, ease: 'back.out(3)' }, t + .7);
};

/* progress bar */
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => $('#bone-fill').style.transform = `scaleX(${s.progress})` });

/* ---------- 01 Baarish ---------- */
const rain = new Weather($('#rain'), .91);
rain.w.rain = 1; rain.shelterEl = $('.st-mini .umb path:nth-of-type(2)');
const pup = $('.st-pup'), mini = $('.st-mini');
let lastFlash = 0;
rain.onFrame = () => {
  const now = performance.now();
  if (now - lastFlash > 2600 && Math.random() < .006 * rain.w.rain) {
    lastFlash = now;
    gsap.fromTo('.flash', { opacity: .85 }, { opacity: 0, duration: .6, ease: 'expo.out' });
    gsap.fromTo('#baarish .stage', { x: -8 }, { x: 0, duration: .7, ease: 'elastic.out(1,.25)', clearProps: 'x' });
  }
};
gsap.set(mini, { xPercent: -150 });
const hTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#baarish', start: 'top top', end: '+=360%', scrub: 1, pin: true,
    onUpdate: s => {
      const p = s.progress;
      pup.classList.toggle('shiver', p < .76);
      pup.classList.toggle('happy', p >= .76);
      pup.classList.toggle('lookup', p > .5 && p < .76);
      mini.classList.toggle('walk', p > .4 && p < .56 && Math.abs(s.getVelocity()) > 10);
    }
  }
});
hTl.to('.hero-h .ch', { x: () => R(-500, 500), y: () => R(-600, -100), rotation: () => R(-260, 260), scale: () => R(.3, 2.4), autoAlpha: 0, duration: 1, ease: 'power2.in', stagger: { each: .012, from: 'random' } }, 0)
   .to('.hint', { autoAlpha: 0, duration: .2 }, 0)
   .to(rain.w, { rain: 2.4, duration: 2.4 }, .2)
   .to(rain, { wind: -5, duration: 2.4 }, .2);
lineTl(hTl, $$('#baarish .line'), 1, 1.1, .5);
hTl.to(mini, { xPercent: 0, duration: 1.1, ease: 'none' }, 2.2)
   .to('.st-mini .umb', { rotation: 24, duration: .7, ease: 'back.out(2)' }, 3.3)
   .to(rain.w, { rain: 1.1, duration: 1 }, 3.6)
   .to(pup, { scale: 1.06, duration: .3, yoyo: true, repeat: 1 }, 4.2)
   .to({}, { duration: .6 });

/* ---------- 02 Pehla kaur ---------- */
const bowl = new Bowl($('#kibble'), $('.kaur-dog'), $('.pour'));
gsap.set('.pour', { y: -320, rotation: 150 });
const kTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#kaur', start: 'top top', end: '+=380%', scrub: 1, pin: true,
    onUpdate: s => { bowl.target = Math.round(clamp((s.progress - .22) / .38) * bowl.max); }
  }
});
const kLines = $$('#kaur .line');
lineTl(kTl, kLines, 0, 1.1, .5);
kTl.to(kLines[3], { autoAlpha: 0, y: -60, filter: 'blur(12px)', duration: .4, ease: 'power2.in' }, 4.5);
spotIn(kTl, $('#kaur .spot'), 4.8);
kTl.to({}, { duration: .9 });
kTl.fromTo('.giant', { scale: .3, rotation: -12, autoAlpha: 0 }, { scale: 1.2, rotation: 4, autoAlpha: 1, duration: 4.4, ease: 'none' }, 0)
   .to('.pour', { y: 0, rotation: 140, duration: .5, ease: 'back.out(1.6)' }, 1.5)
   .to('.pour', { rotation: 160, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 2)
   .to('.pour', { y: -360, rotation: 200, duration: .5, ease: 'power2.in' }, 4.0);

/* ---------- 03 Bachpan, sideways ---------- */
const track = $('.hz-track'), hzDog = $('.hz-dog'); let stopT;
const hz = gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: {
    trigger: '#bachpan', start: 'top top', end: () => '+=' + (track.scrollWidth - innerWidth) * 1.3, pin: true, scrub: 1, invalidateOnRefresh: true,
    onUpdate: s => {
      const p = s.progress;
      $('#year').textContent = Math.round(2014 + clamp(p / .75) * 9);
      gsap.set(hzDog, { scaleX: (s.direction < 0 ? -1 : 1) * (.62 + p * .5), scaleY: .62 + p * .5, transformOrigin: '50% 100%', xPercent: -50 });
      hzDog.classList.toggle('pup', p < .3);
      hzDog.classList.remove('idle'); clearTimeout(stopT); stopT = setTimeout(() => hzDog.classList.add('idle'), 140);
    }
  }
});
hzDog.classList.add('idle', 'pup');
gsap.set(hzDog, { xPercent: -50, scale: .62, transformOrigin: '50% 100%' });
$$('.panel').forEach(panel => {
  gsap.fromTo(panel.querySelector('.pword'), { xPercent: 30 }, { xPercent: -40, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
  gsap.fromTo(panel.querySelector('.prop'), { y: 300, rotation: -50, scale: .3 }, { y: 0, rotation: 0, scale: 1, ease: 'back.out(1.8)', scrollTrigger: { trigger: panel, containerAnimation: hz, start: 'left 80%', end: 'left 20%', scrub: 1 } });
  const chips = panel.querySelectorAll('.chips li');
  if (chips.length) gsap.fromTo(chips, { scale: 0, rotation: () => R(-40, 40) }, { scale: 1, rotation: 0, stagger: .08, ease: 'back.out(3)', scrollTrigger: { trigger: panel, containerAnimation: hz, start: 'left 55%', end: 'left 10%', scrub: 1 } });
  const pk = panel.querySelector('.prop-pack .pk');
  if (pk) gsap.fromTo(pk, { rotationY: -720 }, { rotationY: 0, ease: 'power2.out', scrollTrigger: { trigger: panel, containerAnimation: hz, start: 'left right', end: 'left 20%', scrub: 1 } });
  gsap.fromTo(panel.querySelectorAll('h3 .ch'), { y: () => R(-200, 200), x: () => R(-80, 80), rotation: () => R(-90, 90), autoAlpha: 0 }, { y: 0, x: 0, rotation: 0, autoAlpha: 1, stagger: .01, ease: 'power3.out', scrollTrigger: { trigger: panel, containerAnimation: hz, start: 'left 75%', end: 'left 15%', scrub: 1 } });
});

/* ---------- 04 Vidaai ---------- */
const vdDog = $('.vd-dog'), vdAuto = $('.vd-auto');
const vTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#vidaai', start: 'top top', end: '+=240%', scrub: 1, pin: true,
    onUpdate: s => {
      const p = s.progress;
      vdAuto.classList.toggle('drive', p > .38 && p < .78);
      vdDog.classList.toggle('run', p > .45 && p < .7);
      vdDog.classList.toggle('sad', p >= .72);
      vdDog.classList.toggle('happy', p < .38);
    }
  }
});
lineTl(vTl, $$('#vidaai .line'), 0, 1.3, .6);
vTl.fromTo('.sun', { y: 0 }, { y: '22vh', duration: 3.8, ease: 'none' }, 0)
   .to(vdAuto, { x: '85vw', duration: 1.6, ease: 'power2.in' }, 1.4)
   .to(vdDog, { xPercent: 120, duration: 1, ease: 'power1.out' }, 1.7)
   .to(vdDog, { xPercent: 100, duration: .4 }, 2.8)
   .to({}, { duration: .6 });

/* ---------- 05 Intezaar ---------- */
const seasons = new Weather($('#seasons'), .91);
const izDog = $('.iz-dog'), pages = $('.pages');
const SEASONS = ['Pehli baarish', 'Patjhad', 'Kohra', 'Holi', 'Garmi ki raatein'];
const plateau = (p, a, b, f = .05) => clamp((p - a) / f) * clamp((b - p) / f);
const dayAt = p => { const P = [0, .2, .36, .54, .72, 1], D = [1, 95, 150, 215, 280, 445]; for (let i = 1; i < P.length; i++) if (p <= P[i]) return D[i - 1] + (D[i] - D[i - 1]) * (p - P[i - 1]) / (P[i] - P[i - 1]); return 445; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let lastDay = 1, lastSeason = 0, lastPage = 0;
function flyPage(day) {
  const d = new Date(2024, 7, day);
  const el = document.createElement('div'); el.className = 'calpage';
  el.innerHTML = `${d.getDate()}<small>${MON[d.getMonth()]} ${d.getFullYear()}</small>`;
  pages.appendChild(el);
  gsap.fromTo(el, { x: 0, y: 0, rotation: 0, opacity: 1 }, { x: R(-innerWidth * .9, -innerWidth * .3), y: R(-60, innerHeight * .7), rotation: R(-720, 720), opacity: 0, duration: R(1.2, 2), ease: 'power2.out', onComplete: () => el.remove() });
}
const sky = gsap.timeline({ paused: true })
  .to('#intezaar .sky', { backgroundColor: '#4b5a6b', duration: 1 })
  .to('#intezaar .sky', { backgroundColor: '#b8743a', duration: 1 })
  .to('#intezaar .sky', { backgroundColor: '#8e969e', duration: 1 })
  .to('#intezaar .sky', { backgroundColor: '#f2b5c8', duration: 1 })
  .to('#intezaar .sky', { backgroundColor: '#0e1630', duration: 1 });
const izTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#intezaar', start: 'top top', end: '+=480%', scrub: 1, pin: true,
    onUpdate: s => {
      const p = s.progress;
      seasons.w.rain = plateau(p, -1, .22) * 1.3;
      seasons.w.leaves = plateau(p, .18, .38) * 1.6;
      seasons.w.fog = plateau(p, .34, .56) * 1.4;
      seasons.w.holi = plateau(p, .52, .74) * 1.4;
      seasons.w.flies = plateau(p, .7, 1.2) * 1.2;
      sky.progress(p);
      izDog.style.setProperty('--age', clamp((p - .2) / .7).toFixed(3));
      izDog.classList.toggle('droop', p > .45);
      izDog.classList.toggle('sad', p > .3);
      const day = Math.round(dayAt(p));
      $('#days').textContent = day;
      const d = new Date(2024, 7, day);
      $('#calday').textContent = d.getDate(); $('#calmon').textContent = MON[d.getMonth()] + ' ' + d.getFullYear();
      const now = performance.now();
      if (day > lastDay + 2 && s.direction > 0 && now - lastPage > 70) { flyPage(day); lastPage = now; }
      lastDay = day;
      const si = p < .2 ? 0 : p < .36 ? 1 : p < .54 ? 2 : p < .72 ? 3 : 4;
      if (si !== lastSeason) {
        lastSeason = si; const el = $('#season'); el.textContent = SEASONS[si];
        gsap.fromTo(el, { rotateX: 90, autoAlpha: 0, y: 30 }, { rotateX: 0, autoAlpha: 1, y: 0, duration: .5, ease: 'back.out(2)' });
      }
      gsap.set('.clock .hh', { rotation: p * 360 * 14 });
      gsap.set('.clock .mh', { rotation: p * 360 * 160 });
    }
  }
});
lineTl(izTl, $$('#intezaar .line'), 0, 1, .4);
izTl.fromTo('#intezaar .stage', { scale: 1 }, { scale: 1.12, transformOrigin: '35% 100%', duration: 5, ease: 'none' }, 0);

/* ---------- 06 Wapsi ---------- */
const fest = new Weather($('#festive'), .91);
fest.w.flies = .7;
const wpSit = $('.wp-sit'), wpStand = $('.wp-stand'), wpAuto = $('.wp-auto'), wpMini = $('.wp-mini');
let boomed = false;
gsap.set(wpAuto, { x: '75vw' });
const wTl = gsap.timeline({
  scrollTrigger: {
    trigger: '#wapsi', start: 'top top', end: '+=460%', scrub: 1, pin: true,
    onUpdate: s => {
      const T = s.progress * wTl.duration(); // timeline seconds, so the cues stay put if the pin grows
      wpAuto.classList.toggle('drive', T > .8 && T < 2.3);
      wpSit.classList.toggle('perk', T > 1.4); wpSit.classList.toggle('droop', T <= 1.4);
      wpSit.classList.toggle('lookup', T > 1.4);
      wpStand.classList.toggle('run', T > 3 && T < 3.9);
      wpStand.classList.toggle('wagfast', T > 2.6);
      wpStand.classList.toggle('happy', T > 2.6);
      fest.w.petals = T > 4.4 ? 1.4 : 0;
      if (T > 4.4 && !boomed) {
        boomed = true;
        const r = $('.aayi').getBoundingClientRect();
        for (let i = 0; i < 5; i++) setTimeout(() => {
          fest.burst(R(innerWidth * .15, innerWidth * .85), R(innerHeight * .15, innerHeight * .5), 120, 'spark');
          fest.burst(r.left + r.width / 2, r.top + r.height / 2, 30, 'paw');
        }, i * 180);
        gsap.fromTo('#wapsi', { x: -14 }, { x: 0, duration: .8, ease: 'elastic.out(1,.2)', clearProps: 'x' });
      }
      if (T < 4) boomed = false;
    }
  }
});
const wLines = $$('#wapsi .line');
lineTl(wTl, wLines.slice(0, 2), 0, 2, .9, false);
wTl.to(wpAuto, { x: 0, duration: 1.3, ease: 'power2.out' }, .7)
   .fromTo('.wp-auto .beam', { opacity: 0 }, { opacity: 1, duration: .4 }, .7)
   .to('.wp-auto .beam', { opacity: .25, duration: .4 }, 2.2)
   .to(wpSit, { autoAlpha: 0, duration: .25 }, 2.4)
   .to(wpStand, { opacity: 1, duration: .25 }, 2.4)
   .fromTo(wpMini, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: .6 }, 2.2)
   .to(wpStand, { xPercent: 130, duration: .9, ease: 'power1.inOut' }, 3)
   .set('.aayi', { visibility: 'visible' }, 3.4)
   .fromTo('.aayi .ch', { x: () => R(-innerWidth, innerWidth), y: () => R(-innerHeight, innerHeight), rotation: () => R(-400, 400), scale: () => R(3, 6), autoAlpha: 0 },
     { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: .9, stagger: { each: .04, from: 'center' }, ease: 'expo.out' }, 3.4)
   .to('.aayi', { scale: 1.08, duration: .3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 4.4)
   .to('.aayi', { autoAlpha: 0, y: -80, duration: .5 }, 5.6)
   .to({}, { duration: .6 });
wTl.fromTo(wLines[2], { autoAlpha: 0, y: 60, filter: 'blur(12px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: .5, ease: 'power3.out' }, 5.8);
wTl.to(wLines[2], { autoAlpha: 0, y: -60, filter: 'blur(12px)', duration: .4, ease: 'power2.in' }, 7.2);
spotIn(wTl, $('#wapsi .spot'), 7.5, { x: 300, y: 380 });
wTl.to({}, { duration: .9 });

/* Created after every pin above them, so their positions count the pin spacing. */
/* ---------- chapter cards ---------- */
$$('.card').forEach(card => {
  const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: .6 } });
  tl.fromTo(card.querySelector('.card-in'), { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(80% at 50% 50%)', ease: 'none', duration: 1 }, 0)
    .fromTo(card.querySelector('.card-n'), { rotateX: 90, scale: .4 }, { rotateX: 0, scale: 1, duration: 1, ease: 'power2.out' }, 0)
    .fromTo(card.querySelectorAll('.card-t .ch'), { yPercent: 160, rotation: () => R(-40, 40), autoAlpha: 0 }, { yPercent: 0, rotation: 0, autoAlpha: 1, stagger: .05, duration: .5, ease: 'back.out(2)' }, .35)
    .fromTo(card.querySelector('.card-e'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .3 }, .7);
  gsap.to(card.querySelector('.card-t'), { yPercent: -60, scale: 1.3, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: card, start: 'top top', end: 'bottom top', scrub: true } });
});

/* ---------- marquees that react to scroll speed ---------- */
$$('.marquee').forEach((m, i) => {
  const mq = m.querySelector('.mq');
  const loop = gsap.to(mq, { xPercent: -50, repeat: -1, ease: 'none', duration: 14 });
  const skew = gsap.quickTo(mq, 'skewX', { duration: .4, ease: 'power3' });
  ScrollTrigger.create({
    trigger: m, start: 'top bottom', end: 'bottom top',
    onUpdate: s => {
      const v = s.getVelocity();
      skew(clamp(v / -120, -18, 18));
      gsap.to(loop, { timeScale: (i ? -1 : 1) * (1 + Math.min(Math.abs(v) / 250, 6)) * (s.direction || 1), duration: .3, overwrite: true });
    }
  });
});

/* ---------- products ---------- */
gsap.fromTo('.th-h .ch', { yPercent: 120, rotation: 20, autoAlpha: 0 }, { yPercent: 0, rotation: 0, autoAlpha: 1, stagger: .03, ease: 'back.out(2)', duration: .8, scrollTrigger: { trigger: '#thaali', start: 'top 70%' } });
gsap.fromTo('.pack', { rotateY: -100, y: 200, autoAlpha: 0 }, { rotateY: 0, y: 0, autoAlpha: 1, stagger: .18, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.packs', start: 'top 80%' } });
$$('.pack').forEach(pk => {
  const body = pk.querySelector('.pk');
  pk.addEventListener('pointermove', e => {
    const r = body.getBoundingClientRect(), u = (e.clientX - r.left) / r.width - .5, v = (e.clientY - r.top) / r.height - .5;
    body.style.setProperty('--ry', (u * 30).toFixed(1) + 'deg'); body.style.setProperty('--rx', (-v * 24).toFixed(1) + 'deg');
    body.style.setProperty('--sx', (u * 120).toFixed(0) + '%');
    pk.querySelector('.dog').classList.add('wagfast', 'happy');
  });
  pk.addEventListener('pointerleave', () => { body.style.setProperty('--ry', '0deg'); body.style.setProperty('--rx', '0deg'); body.style.setProperty('--sx', '-60%'); pk.querySelector('.dog').classList.remove('wagfast', 'happy'); });
});
const buy = $('.buy');
if (fine) {
  buy.addEventListener('pointermove', e => { const r = buy.getBoundingClientRect(); gsap.to(buy, { x: (e.clientX - r.left - r.width / 2) * .35, y: (e.clientY - r.top - r.height / 2) * .35, duration: .3 }); });
  buy.addEventListener('pointerleave', () => gsap.to(buy, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.3)' }));
}

/* ---------- the honest part, one word at a time ---------- */
$$('.sach-big').forEach(el => gsap.to(el.querySelectorAll('.wd'), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } }));
gsap.fromTo('.sach-last', { scale: .6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, ease: 'expo.out', duration: 1.2, scrollTrigger: { trigger: '.sach-last', start: 'top 85%' } });

/* ---------- start ---------- */
endLoader(() => {
  gsap.timeline({ onComplete: () => { loader.remove(); document.body.classList.remove('loading'); ScrollTrigger.refresh(); } })
    .to('.ld-word,.ld-count,.ld-note,.ld-paws', { y: -40, autoAlpha: 0, duration: .35, stagger: .05 })
    .to(loader, { clipPath: 'circle(0% at 50% 50%)', duration: .8, ease: 'expo.inOut' }, '<.1')
    .from('.hero-h .ch', { yPercent: 140, rotation: () => R(-30, 30), autoAlpha: 0, stagger: .02, duration: .9, ease: 'back.out(1.7)' }, '-=.4');
});
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
