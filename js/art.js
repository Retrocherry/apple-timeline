// Original illustrations: era openings, transitions, interface studies, media plates.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const SIX = ['#5ebd3e', '#ffb900', '#f78200', '#e23838', '#973999', '#009cdf'];

export const ERAS = [
  { n: 1, a: 1976, b: 1983, t: 'Six colors', x: 'Hobbyists soldered computers together. Apple put one in a plastic case, gave it color and sold it to everybody else.' },
  { n: 2, a: 1984, b: 1997, t: 'Hello', x: 'A screen of black and white dots learned to look like a desk. In 1991 the dots turned to color.' },
  { n: 3, a: 1998, b: 2000, t: 'Translucent', x: 'Apple was close to closing. It came back with a computer you could see into.' },
  { n: 4, a: 2001, b: 2006, t: 'Aqua', x: 'Buttons looked wet, windows looked milled, and a music player went into a pocket.' },
  { n: 5, a: 2007, b: 2012, t: 'Glass and leather', x: 'One sheet of glass could become anything, so it dressed as things people already knew.' },
  { n: 6, a: 2013, b: 2019, t: 'Flat', x: 'The leather went overnight. What stayed was thin type, white space and bright color.' },
  { n: 7, a: 2020, b: 2026, t: 'Depth', x: 'Apple made its own chips. Its screens turned back into layers of light and glass.' }
];

const stripes = (path, w) => SIX.map((c, i) => `<path class="sg" style="--i:${i}" pathLength="1" d="${path(i)}" stroke="${c}" stroke-width="${w}" fill="none"/>`).join('');

export function opener(era, pic) {
  const { n, a, b, t, x } = era, range = n === 7 ? `${a} to today` : `${a} to ${b}`;
  const head = `<div class="op-tx"><p class="op-r">${range}</p><h2 id="era-${n}-t">${t}</h2><p class="op-x">${x}</p></div>`;
  const art = {
    1: `<svg class="op-bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${stripes(i => `M-40 ${128 + i * 34}H${1010 - i * 34}a${300 - i * 34} ${300 - i * 34} 0 0 1 ${300 - i * 34} ${300 - i * 34}V960`.replace(/a(\S+) (\S+) 0 0 1 (\S+) (\S+)V/, (m, r) => `a${430 - i * 34} ${430 - i * 34} 0 0 1 ${430 - i * 34} ${430 - i * 34}V`).replace(`H${1010 - i * 34}`, 'H980'), 34.6)}</svg><div class="op-pic">${pic('Apple II')}</div>`,
    2: `<div class="op-win"><div class="op-bar"><span>Hello</span></div><div class="op-in">${pic('Macintosh 128K', 'd')}<svg class="hello" viewBox="-1 -1 640 203" aria-hidden="true"><path pathLength="100" d="M8.69 166.55C36.24 151.24 61.34 131.55 89.82 98.03 109.2 75.15 119.63 49.02 120.12 31 120.37 17.6 113.84 7.44 101.76 7.44 88.36 7.44 79.92 17.6 74.71 40.94 69 66.58 64.79 96 54.12 190.36"/><path pathLength="100" d="M55.16 181.14C60.63 133.11 81.41 98.05 107.96 98.05 123.84 98.05 133.94 110.7 131.07 128.82 129.46 139.49 127.59 150.4 125.41 163.06 122.87 178.94 130.13 191.35 152.12 191.35 184.2 191.35 219.19 173.52 237.1 145.92 243.2 136.51 245.68 128.07 245.93 119.88 246.18 105 237.74 93.83 222.85 93.83 203.99 93.83 189.6 115.17 189.6 142.47 189.6 171.75 205.48 192.34 239.21 192.34 285.07 192.34 335.86 137.29 359.2 75.86 365.79 58.51 368.26 42.41 368.26 31.15 368.26 17.81 364.04 7.56 352.13 7.56 340.47 7.56 332.78 16.61 325.83 30.91 317.69 47.5 311.67 71.42 309.2 98.45 303 166.3 316.9 191.35 349.94 191.35 390 191.35 434.54 135.53 457.29 75.67 463.8 58.51 466.28 42.41 466.28 31.15 466.28 17.81 462.06 7.56 450.15 7.56 438.48 7.56 430.79 16.61 423.84 30.91 415.7 47.5 409.68 71.42 407.22 98.45 401.02 166.3 414.91 191.35 444.42 191.35 473.87 191.35 489.88 165.67 499.47 138.4 508.96 111.45 520.62 94.82 544.94 94.82 565.04 94.82 580.92 109.71 580.92 137.75 580.92 168.77 560.79 192.09 535.36 192.34 512.98 192.59 498.29 174.48 499.77 147.18 501.51 116.91 519.87 94.82 543.94 94.82 557.84 94.82 569.51 101 578.68 107.73 603.55 125.87 622.71 114.66 630.05 96.72"/></svg></div></div>`,
    3: `<div class="blobs" aria-hidden="true">${['#00a0bd', '#f0640c', '#7a4fc4', '#7cc400', '#e8316e'].map((c, i) => `<i style="--c:${c};--i:${i}"></i>`).join('')}</div><div class="op-pic">${pic('iMac')}</div>`,
    4: `<svg class="op-bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="aq0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4fae"/><stop offset=".55" stop-color="#3b8fe4"/><stop offset="1" stop-color="#cbe8ff"/></linearGradient><linearGradient id="aq1" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="1600" height="900" fill="url(#aq0)"/><g class="swoosh"><path d="M-80 640C300 380 620 820 1000 540S1500 300 1700 420V1000H-80Z" fill="#fff" opacity=".22"/><path d="M-80 720C340 480 700 860 1080 620S1540 420 1700 520V1000H-80Z" fill="#0a63c9" opacity=".32"/><path d="M-80 640C300 380 620 820 1000 540S1500 300 1700 420" fill="none" stroke="url(#aq1)" stroke-width="5"/><path d="M-80 600C260 330 640 770 1010 480S1500 250 1700 350" fill="none" stroke="url(#aq1)" stroke-width="2"/><path d="M-80 800C340 600 700 900 1080 700S1540 520 1700 600V1000H-80Z" fill="#fff" opacity=".35"/></g></svg><div class="op-pic">${pic('iMac G4')}</div>`,
    5: `<div class="lock"><p class="lock-t">2007</p><button type="button" class="slide" data-go="2007"><span class="kn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h8V4l8 8-8 8v-5H4z"/></svg></span><b>slide to explore</b></button></div>`,
    6: `<svg class="op-bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[[1180, 260, 330, '#ff2d55'], [1430, 610, 270, '#ffcc00'], [960, 640, 210, '#5ac8fa'], [1240, 820, 150, '#4cd964'], [820, 150, 120, '#5856d6']].map(([x, y, r, c], i) => `<circle class="dot" style="--i:${i}" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}</svg>`,
    7: `<div class="lens" aria-hidden="true"></div><div class="op-pic">${pic('iPhone Duo')}</div>`
  }[n];
  return `<div class="open op${n}" id="era-${n}" aria-labelledby="era-${n}-t" role="group">${art}${head}</div>`;
}

// The edge between two eras, made from the materials of both.
const APPS67 = ['Phone', 'Mail', 'Safari', 'Music', 'Messages', 'Camera', 'Photos', 'Notes', 'Weather', 'App Store'];
export function seam(n) {
  if (n === 2) return '<div class="seam s2" data-seam="dither" aria-hidden="true"></div>';
  if (n === 3) return `<div class="seam s3" aria-hidden="true">${['#00a0bd', '#e8600a', '#5b3fa6', '#7cc400', '#e8316e', '#0068c9'].map(c => `<i style="background-color:${c}"></i>`).join('')}</div>`;
  if (n === 4) return '<div class="seam s4" aria-hidden="true"></div>';
  if (n === 5) return '<div class="seam s5" aria-hidden="true"><i></i></div>';
  if (n === 6) return `<div class="seam s6" role="img" aria-label="Ten app icons from iOS 6 above the same ten from iOS 7: ${APPS67.join(', ')}">${[0, 1].map(r => `<div class="r${r}"><b>${r ? 'iOS 7' : 'iOS 6'}</b>${APPS67.map((a, i) => `<i style="background-position:${i / 9 * 100}% ${r * 100}%"></i>`).join('')}</div>`).join('')}</div>`;
  if (n === 7) return '<div class="seam s7" aria-hidden="true"></div>';
  return '';
}

export function ditherSeam(el) {
  const B = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  const c = document.createElement('canvas'), H = 80; c.width = 8; c.height = H;
  const g = c.getContext('2d');
  for (let y = 0; y < H; y++) for (let x = 0; x < 8; x++) {
    const k = y / (H - 1), th = (B[(y % 8) * 8 + x] + .5) / 64;
    // beige gives way to black dots, then black gives way to the white desktop
    g.fillStyle = k < .5 ? (k * 2 > th ? '#000' : '#d9ceb6') : ((k - .5) * 2 > th ? '#fff' : '#000');
    g.fillRect(x, y, 1, 1);
  }
  el.style.backgroundImage = `url(${c.toDataURL()})`;
}

export function wall() {
  const hill = (d, c, i) => `<path class="hill" style="--i:${i}" d="${d}" fill="${c}"/>`;
  return `<div class="wall" aria-hidden="true"><svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="w0" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#0c1638"/><stop offset=".5" stop-color="#35316f"/><stop offset="1" stop-color="#93406f"/></linearGradient><linearGradient id="w1" x1="0" x2="1"><stop offset="0" stop-color="#2c4aa4"/><stop offset="1" stop-color="#c4476f"/></linearGradient><linearGradient id="w2" x1="0" x2="1"><stop offset="0" stop-color="#1c2f78"/><stop offset="1" stop-color="#8b3277"/></linearGradient><linearGradient id="w3" x1="0" x2="1"><stop offset="0" stop-color="#111c4c"/><stop offset="1" stop-color="#4c215f"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#w0)"/>${hill('M-60 560C240 380 480 660 820 500S1360 300 1700 430V1100H-60Z', 'url(#w1)', 0)}${hill('M-60 700C300 520 560 800 930 640S1420 520 1700 600V1100H-60Z', 'url(#w2)', 1)}${hill('M-60 850C260 720 640 930 1000 800S1480 720 1700 780V1100H-60Z', 'url(#w3)', 2)}</svg></div>`;
}

const svg = (body, cap, vb = '0 0 640 420') => `<figure class="art ill"><svg viewBox="${vb}" role="img" aria-label="Illustration: ${esc(cap)}">${body}</svg><figcaption>Illustration</figcaption></figure>`;
const T = (x, y, s, t, o = '') => `<text x="${x}" y="${y}" font-size="${s}" ${o}>${esc(t)}</text>`;
const CH = 'font-family="ChicagoFLF,Chicago,sans-serif"', LG = 'font-family="Lucida Grande,Source Sans 3,sans-serif"', HN = 'font-family="Helvetica Neue,Helvetica,Inter,Arial,sans-serif"', SF = 'font-family="SF Pro Display,-apple-system,system-ui,Inter,sans-serif"';

function win1(x, y, w, h, title, body = '') {
  let l = ''; for (let i = 0; i < 6; i++) l += `<path d="M${x + 3} ${y + 5.5 + i * 2.6}h${w - 6}" stroke="#000"/>`;
  const tw = title.length * 8.4 + 14;
  return `<g shape-rendering="crispEdges"><path d="M${x + 3} ${y + 3}h${w}v${h}h-${w}z" fill="#000"/><path d="M${x} ${y}h${w}v${h}h-${w}z" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M${x} ${y + 23}h${w}" stroke="#000" stroke-width="1.5"/>${l}<path d="M${x + 8} ${y + 5}h13v13h-13z" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M${x + w / 2 - tw / 2} ${y + 2}h${tw}v19h-${tw}z" fill="#fff"/></g>${T(x + w / 2, y + 17, 14, title, CH + ' text-anchor="middle"')}${body}`;
}
const folder1 = (x, y, l) => `<g shape-rendering="crispEdges" fill="#fff" stroke="#000" stroke-width="1.5"><path d="M${x} ${y + 5}h4v-4h13v4h17v21h-34z"/></g>${T(x + 17, y + 41, 11, l, 'font-family="Geneva,Verdana,sans-serif" text-anchor="middle"')}`;


const SPEC = {
  'Motter Tektura': ['apple computer inc.', '"Six Colors"', 'The letters of Apple’s 1977 wordmark, redrawn', '400'],
  'Chicago': ['File Edit View Special', 'ChicagoFLF', 'Shown in ChicagoFLF, a public domain revival', '400'],
  'Apple Garamond': ['The computer for the rest of us.', 'Instrument Serif', 'Shown in Instrument Serif, a similar face', '400'],
  'Belwe and Goudy': ['Simplicity is the ultimate sophistication.', '"Belwe Std",Belwe,"Sorts Mill Goudy"', 'Shown in Sorts Mill Goudy, a free revival of Goudy Old Style', '400'],
  'Myriad': ['iPod iPhone iPad', '"Apple Myriad","Source Sans 3"', 'Shown in Myriad where it is installed, otherwise in a close relative', '700'],
  'San Francisco': ['0123456789 Hamburgefonts', '"SF Pro Display",-apple-system,system-ui,Inter', 'Shown in the system font on Apple devices', '700']
};

export function art(e) {
  if (SPEC[e.t]) { const [s, f, c, w] = SPEC[e.t]; return `<figure class="art spec"><p style="font-family:${esc(f).replace(/&quot;/g, "'")};font-weight:${w}">${esc(s)}</p><figcaption>${c}</figcaption></figure>`; }
  if (e.k === 'software') return plate(e);
  return '';
}

// Each release under its own logo; where Apple made none, the screen it put up.
const GRID = [9, 10];
export function plate(e) {
  if (!e.lg) return '';
  const [, , ar, f] = e.lg, shot = f & 2;
  return `<figure class="plate${e.n > 2 ? ' sm' : ''}${shot ? ' shot' : ''}${f & 1 ? ' mono' : ''}${ar > 1.9 ? ' wide' : ''}">${logo(e, `${e.t} ${shot ? 'screen' : 'logo'}`)}</figure>`;
}
export const logo = (e, t = '') => `<span class="lg"${t ? ` role="img" aria-label="${esc(t)}"` : ' aria-hidden="true"'} style="background-position:${e.lg[0] / (GRID[0] - 1) * 100}% ${e.lg[1] / (GRID[1] - 1) * 100}%"></span>`;

export const CEOS = [
  ['Michael Scott', '1977-02-15', '1981-03-15'], ['Mike Markkula', '1981-03-15', '1983-04-08'], ['John Sculley', '1983-04-08', '1993-06-18'],
  ['Michael Spindler', '1993-06-18', '1996-02-02'], ['Gil Amelio', '1996-02-02', '1997-07-09'], ['Steve Jobs', '1997-09-16', '2011-08-24'],
  ['Tim Cook', '2011-08-24', '2026-09-01'], ['John Ternus', '2026-09-01', '2026-12-29']];

export function leaders(hi, mini) {
  const t = s => Date.parse(s), A = t('1977-01-01'), Z = t('2026-12-31'), p = d => (t(d) - A) / (Z - A) * 100;
  const span = (a, b) => { const n = (t(b) - t(a)) / 31557600000; return n < 2 ? Math.round(n * 12) + ' months' : Math.round(n) + ' years'; };
  const at = CEOS.findIndex(c => c[0] === hi);
  return `<div class="ceos${mini ? ' mini' : ''}"><h4>${mini ? `Chief executive ${at + 1} of eight, ${span(CEOS[at][1], CEOS[at][2])}` : 'Eight chief executives, 1977 to today'}</h4><ol>${CEOS.map(([n, a, b], i) => `<li class="${n === hi ? 'hi' : ''}" style="--a:${p(a).toFixed(2)}%;--w:${(p(b) - p(a)).toFixed(2)}%;--g:${Math.round((p(b) - p(a)) * 10)}"><button type="button" data-find="${esc(n)}"${mini ? ` aria-label="${esc(n)}, ${a.slice(0, 4)} to ${i === 7 ? 'today' : b.slice(0, 4)}" title="${esc(n)}"` : ''}>${mini ? '<i></i>' : `<b>${esc(n)}</b><i></i><span>${a.slice(0, 4)} to ${i === 7 ? 'today' : b.slice(0, 4) + ', ' + span(a, b)}</span>`}</button></li>`).join('')}</ol></div>`;
}
