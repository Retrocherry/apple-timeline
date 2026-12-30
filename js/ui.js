import { S, esc, $, $$, calm, fmt, yr, eraOf, im, src, tag, photograph, more, credit, PLAY, X, watch, who, LINES } from './data.js';
import { ERAS, logo } from './art.js';

const html = document.documentElement, store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
const hash = h => { try { history.replaceState(null, '', h); } catch { } };
const era = n => ERAS[n - 1];
let cur = 0, filters = new Set(), cmp = [];

/* Native dialogs. The outside-click fallback only runs where closedby is missing. */
function open(d) { if (!d.open) d.showModal(); }
function light(d) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  let down = false; const out = e => { const r = d.getBoundingClientRect(); return e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
  d.addEventListener('pointerdown', e => { down = out(e); }); d.addEventListener('pointerup', e => { if (down && out(e)) d.close(); down = false; });
}
const close = l => `<button type="button" class="x" data-close aria-label="${l}">${X}</button>`;

/* The first jump, on arrival, lands without a fade. A hidden page can refuse a transition, so every promise is caught. */
let arrived = false;
const fade = land => {
  if (!arrived || !document.startViewTransition || document.hidden || calm()) return void land();
  const t = document.startViewTransition(land); for (const p of [t.ready, t.finished, t.updateCallbackDone]) p.catch(() => { });
};
/* Travel: a cross-fade, then a few corrections while the skipped years lay themselves out. */
export function go(id, focus) {
  const el = document.getElementById(id); if (!el) return;
  $$('dialog[open]').forEach(d => d.close());
  if (el.closest('.filtering') && id.startsWith('era-')) setFilter([]);
  const land = async () => { for (let i = 0; i < 6; i++) { el.scrollIntoView({ block: 'start', behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)); } track(); };
  fade(land);
  if (focus) { el.tabIndex = -1; el.focus({ preventScroll: true }); }
  hash('#' + id);
}
const goYear = y => go('y' + S.years.reduce((a, b) => Math.abs(b - y) < Math.abs(a - y) ? b : a));

function goEntry(e) {
  if (filters.size && !match(e)) setFilter([]);
  const n = $(`[data-id="${e.id}"]`); if (!n) return;
  $$('dialog[open]').forEach(d => d.close());
  const det = n.closest('details'); if (det) det.open = true;
  const land = async () => { for (let i = 0; i < 6; i++) { n.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)); } track(); };
  fade(land);
}

/* Where are we? One read per frame, seven eras and at most fourteen years. */
let eras, tick = false;
function track() {
  tick = false; const line = Math.min(innerHeight * .34, 320);
  let n = scrollY < innerHeight * .5 && !filters.size ? 0 : 8, y = 0;
  for (const s of eras) { const r = s.getBoundingClientRect(); if (r.top <= line && r.bottom > line) { n = +s.dataset.era; for (const v of s.querySelectorAll('.year:not([hidden])')) { const q = v.getBoundingClientRect(); if (q.top <= line) y = +v.dataset.y; else break; } break; } }
  if (html.dataset.era !== String(n)) { html.dataset.era = n; $('meta[name=theme-color]').content = ['#f4f3f0', '#e5dcc7', '#ffffff', '#eaf7f9', '#c3c5c9', '#22252a', '#ffffff', '#0b1020', '#111111'][n]; }
  const m = $('.memorial'); if (m) { const r = m.getBoundingClientRect(); html.classList.toggle('quiet', r.height > 0 && r.top < innerHeight * .4 && r.bottom > innerHeight * .4); }
  const key = y || (n && n < 8 ? 'e' + n : n);
  if (key === cur) return; cur = key;
  const nm = y || (n > 0 && n < 8 ? era(n).t : n === 8 ? 'Sources' : '1976 to 2026'), sm = y || (n > 0 && n < 8 ? era(n).a : n === 8 ? '2026' : 'Years');
  $('#navYear').innerHTML = `<span class="wide">${nm}</span><span class="slim">${sm}</span>`;
  $$('.rail .on').forEach(l => { l.classList.remove('on'); l.firstChild.removeAttribute('aria-current'); });
  const at = $(`.rail [data-y="${y || (n > 0 && n < 8 ? era(n).a : 0)}"]`);
  if (at) { at.parentNode.classList.add('on'); at.setAttribute('aria-current', 'true'); const ol = $('.rail ol'); if (ol.scrollWidth > ol.clientWidth && !$('.near', ol)) ol.scrollTo({ left: at.offsetLeft - ol.clientWidth / 2 + 26, behavior: calm() ? 'instant' : 'smooth' }); }
}

function rail() {
  const r = $('#rail');
  r.innerHTML = `<ol>${S.years.map(y => `<li class="${y % 10 === 0 || y === 1976 || y === 2026 ? 'dec' : ''}"><a href="#y${y}" data-y="${y}"><span>${y}</span></a></li>`).join('')}</ol><div class="rail-tip" aria-hidden="true"></div>`;
  const tip = $('.rail-tip', r), ol = $('ol', r), wide = matchMedia('(min-width:761px)');
  let drag = false, moved = false, at = 0, wt = 0, acc = 0, swipe = false, st = 0;
  const last = S.years.length - 1, clamp = i => Math.max(0, Math.min(last, i));
  const show = i => { at = S.years[i]; const b = ol.getBoundingClientRect(), c = b.top - r.getBoundingClientRect().top + (i + .5) / (last + 1) * b.height; tip.innerHTML = `${at}<small>${esc(LINES[at] || '')}</small>`; tip.style.top = Math.max(0, Math.min(r.clientHeight - 60, c - 28)) + 'px'; };
  const pick = e => { const b = ol.getBoundingClientRect(); show(clamp(Math.floor((e.clientY - b.top) / b.height * (last + 1)))); };
  r.addEventListener('dragstart', e => e.preventDefault());
  r.addEventListener('pointerdown', e => { if (!wide.matches || e.button) return; drag = true; moved = false; clearTimeout(wt); acc = 0; r.setPointerCapture(e.pointerId); r.classList.add('drag'); pick(e); });
  r.addEventListener('pointermove', e => { if (!wide.matches) return; if (drag) { moved = true; pick(e); } else if (e.pointerType === 'mouse') { r.classList.add('drag'); pick(e); } });
  r.addEventListener('pointerleave', () => { if (!drag) r.classList.remove('drag'); });
  const up = e => { if (!drag) return; drag = false; r.classList.remove('drag'); if (e.type === 'pointerup') goYear(at); };
  r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up);
  /* Wheel over the rail steps through the years, then goes to the one you stop on. */
  r.addEventListener('wheel', e => {
    if (!wide.matches || e.ctrlKey) return; e.preventDefault();
    acc += e.deltaY * (e.deltaMode ? 24 : 1); const n = Math.trunc(acc / 30); if (!n) return; acc -= n * 30;
    r.classList.add('drag'); show(clamp(S.years.indexOf(at || S.years[0]) + n));
    clearTimeout(wt); wt = setTimeout(() => { acc = 0; r.classList.remove('drag'); goYear(at); }, 260);
  }, { passive: false });
  /* On a phone the strip is a dial: swipe it and the year that stops in the middle opens. */
  const mid = () => { let b = null, d = 1e9; const c = ol.getBoundingClientRect(), x = c.left + c.width / 2; for (const a of $$('a', ol)) { const q = a.getBoundingClientRect(), k = Math.abs(q.left + q.width / 2 - x); if (k < d) { d = k; b = a; } } return b; };
  ol.addEventListener('touchstart', () => { swipe = true; }, { passive: true });
  ol.addEventListener('scroll', () => {
    if (wide.matches || !swipe) return; const m = mid(); $$('.near', ol).forEach(l => l.classList.remove('near')); m.parentNode.classList.add('near');
    clearTimeout(st); st = setTimeout(() => { swipe = false; m.parentNode.classList.remove('near'); goYear(+m.dataset.y); }, 280);
  }, { passive: true });
  r.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); clearTimeout(st); swipe = false; if (!wide.matches || e.detail === 0) goYear(+a.dataset.y); } else if (moved) e.preventDefault(); });
}

/* The opening line-up: arrows, drag, and a bar that shows how far along you are. */
function strip() {
  const l = $('#lineup'), bar = $('#stripBar'), [prev, next] = $$('#stripNav button'); let on = false, x0 = 0, s0 = 0, dx = 0, v = 0, lx = 0, lt = 0, raf = 0, slid = false;
  const max = () => l.scrollWidth - l.clientWidth;
  const paint = () => { const m = max(); $('#stripNav').hidden = m < 8; prev.disabled = l.scrollLeft < 4; next.disabled = l.scrollLeft > m - 4; bar.style.setProperty('--w', l.clientWidth / l.scrollWidth); bar.style.setProperty('--x', m > 0 ? l.scrollLeft / m : 0); };
  const step = k => { cancelAnimationFrame(raf); l.scrollBy({ left: k * l.clientWidth * .72, behavior: calm() ? 'instant' : 'smooth' }); };
  prev.onclick = () => step(-1); next.onclick = () => step(1);
  l.addEventListener('scroll', paint, { passive: true }); new ResizeObserver(paint).observe(l); l.addEventListener('load', paint, true);
  l.addEventListener('dragstart', e => e.preventDefault());
  l.addEventListener('pointerdown', e => { slid = false; if (e.pointerType !== 'mouse' || e.button) return; cancelAnimationFrame(raf); on = true; x0 = lx = e.clientX; s0 = l.scrollLeft; v = 0; lt = e.timeStamp; });
  addEventListener('pointermove', e => { if (!on) return; if (!e.buttons) return end(e); dx = e.clientX - x0; if (!slid && Math.abs(dx) < 5) return; slid = true; l.classList.add('grab'); l.scrollLeft = s0 - dx; const t = e.timeStamp - lt; if (t > 0) v = .7 * (lx - e.clientX) / t + .3 * v; lx = e.clientX; lt = e.timeStamp; });
  function end(e) { if (!on) return; on = false; l.classList.remove('grab'); if (calm() || !slid || e.timeStamp - lt > 80) return; let p = performance.now(); const go = n => { const t = n - p; p = n; l.scrollLeft += v * t; v *= Math.exp(-t / 260); if (Math.abs(v) > .03) raf = requestAnimationFrame(go); }; raf = requestAnimationFrame(go); }
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  l.addEventListener('click', e => { if (slid) { e.preventDefault(); e.stopPropagation(); slid = false; } }, true);
  const seek = e => { const b = bar.getBoundingClientRect(), w = b.width * l.clientWidth / l.scrollWidth; l.scrollLeft = (e.clientX - b.left - w / 2) / (b.width - w) * max(); };
  let hold = false; bar.addEventListener('pointerdown', e => { hold = true; cancelAnimationFrame(raf); bar.setPointerCapture(e.pointerId); seek(e); }); bar.addEventListener('pointermove', e => hold && seek(e)); for (const t of ['pointerup', 'pointercancel']) bar.addEventListener(t, () => { hold = false; });
  paint();
}

/* Filter */
const CATS = [['Products', ['Mac', 'iPhone', 'iPad', 'iPod', 'Watch', 'Audio', 'TV and Home', 'Vision', 'Accessories', 'Early computers', 'Newton and handhelds', 'Servers']], ['History', ['Keynotes', 'Software', 'Design', 'Company', 'Gates and lawsuits', 'Canceled and experimental']]];
const inCat = (e, c) => c === 'Canceled and experimental' ? e.f === 'Experiment' : c === 'Gates and lawsuits' ? /^(Controversy|Lawsuit)$/.test(e.f) : e.c === c;
const match = e => !filters.size || [...filters].some(c => inCat(e, c));
function setFilter(list, jump) {
  const y = typeof cur === 'number' && cur > 1900 ? cur : 0; filters = new Set(list);
  const on = filters.size > 0; document.body.classList.toggle('filtering', on); let n = 0;
  $$('#timeline [data-id]').forEach(el => { const ok = match(S.id.get(el.dataset.id)); el.hidden = !ok; if (ok) n++; });
  $$('.year').forEach(s => { s.hidden = on && !$('[data-id]:not([hidden])', s); const d = $('.cat', s); if (d) { const left = $$('li:not([hidden])', d).length; d.hidden = !left; d.open = on || $$('li', d).length < 9; $('small', d).textContent = `${left} ${left === 1 ? 'product' : 'products'}`; } });
  $$('.era').forEach(s => { s.hidden = on && !$('.year:not([hidden])', s); });
  $$('.rail li').forEach(l => { l.style.opacity = on && $('#y' + l.firstChild.dataset.y).hidden ? .22 : ''; });
  const st = $('#status'); st.hidden = !on;
  st.innerHTML = on ? `<span>Showing ${n} ${n === 1 ? 'entry' : 'entries'}: ${[...filters].map(esc).join(', ')}</span><button type="button" data-clear>Show everything</button>` : '';
  $('#keyBtn').setAttribute('aria-pressed', filters.size === 1 && filters.has('Keynotes'));
  if (jump !== false) { const t = y && !$('#y' + y).hidden ? 'y' + y : on ? 'timeline' : y ? 'y' + y : 'top'; const el = document.getElementById(t); for (const ms of [0, 60, 160]) setTimeout(() => el.scrollIntoView({ block: 'start', behavior: 'instant' }), ms); }
  cur = 0; setTimeout(track, 200);
}
function filterSheet() {
  const d = $('#filter');
  d.innerHTML = `${close('Close the filter')}<h2 id="fl-t">Show only</h2>${CATS.map(([t, l]) => `<h3>${t}</h3><div class="chips">${l.map(c => `<button type="button" data-cat="${esc(c)}" aria-pressed="${filters.has(c)}">${esc(c)}<small>${S.E.filter(e => inCat(e, c)).length}</small></button>`).join('')}</div>`).join('')}<div class="row"><button type="button" class="btn" data-clear>Clear</button><button type="button" class="btn pri" data-close>Done</button></div>`;
  open(d);
}

/* Years */
function yearSheet() {
  const d = $('#years'), now = +cur || 0;
  d.innerHTML = `${close('Close the year list')}<h2 id="yr-t">Go to a year</h2><div class="dec">${[1976, 1980, 1990, 2000, 2010, 2020].map(y => `<button type="button" class="btn" data-goy="${y}">${y === 1976 ? '1970s' : y + 's'}</button>`).join('')}</div>${ERAS.map(r => `<div class="er"><button type="button" data-go="era-${r.n}">${r.t}<small>${r.a} to ${r.n === 7 ? 'today' : r.b}</small></button><div class="ys">${S.years.filter(y => eraOf(y) === r.n).map(y => `<button type="button" data-goy="${y}"${y === now ? ' aria-current="true"' : ''}>${y}</button>`).join('')}</div></div>`).join('')}`;
  open(d);
}

/* Entry details */
const line = e => S.E.filter(o => o.k === 'product' ? e.k === 'product' && o.f === e.f : o.k === e.k && o.f === e.f);
function detail(e, which = 0) {
  const d = $('#detail'), n = eraOf(yr(e)), p = e.i && e.i.length ? S.I[e.i[which]] : null, L = line(e), i = L.indexOf(e), prev = L[i - 1], next = L[i + 1];
  d.dataset.era = n; d.classList.toggle('sf', n === 6 && yr(e) > 2016); d.classList.toggle('ga', yr(e) === 2001);
  const row = (k, v, miss) => v || miss ? `<dt>${k}</dt><dd${v ? '' : ' class="nd"'}>${esc(v || miss)}</dd>` : '';
  const dates = e.k === 'product' && !e.a && e.r ? row('Introduced', fmt(e.r)) + row('Discontinued', fmt(e.e)) + row('Launch price', e.p, 'Not documented') : e.k === 'product' ? row('Announced', fmt(e.a), 'Not documented') + row('Released', fmt(e.r), e.a && +e.a.slice(0, 4) > 2025 ? 'Not yet' : 'Not documented') + row('Discontinued', fmt(e.e)) + row('Launch price', e.p, 'Not documented') : row(e.k === 'software' && e.a ? 'Announced' : 'Date', fmt(e.a || e.d)) + (e.k === 'software' && e.a && e.r !== e.a ? row('Released', fmt(e.r)) : '') + row('Price', e.p);
  const same = e.d.length === 10 ? S.E.filter(o => o !== e && (e.k === 'event' ? o.k !== 'event' && (o.a || o.d) === e.d : o.k === 'event' && o.d === (e.a || e.d))) : [];
  const art0 = $(`article[data-id="${e.id}"] :is(.art,.plate,.stage)`);
  const pic = p ? `<button type="button" data-photo="${e.id}" data-w="${which}" aria-label="View full screen">${tag(p, e.t, 'c', '', false)}</button><p class="dt-cap"><span>${credit(p)}</span>${e.in && !which ? `<span>${esc(e.in)}</span>` : ''}</p>${e.i.length > 1 ? `<div class="dt-thumbs dt-th">${e.i.map((k, j) => `<button type="button" data-thumb="${j}" aria-label="Photograph ${j + 1}"${j === which ? ' aria-current="true"' : ''}>${tag(S.I[k], '', 'c', '', false)}</button>`).join('')}</div>` : ''}` : art0 ? `<div class="dt-art">${art0.outerHTML.replace(/ id="[^"]*"/g, m => /url|glBg|glLens/.test(m) ? '' : m)}</div>` : `<span class="noimg">No freely licensed photograph found</span>`;
  d.innerHTML = `${close('Close')}<div class="dt-pic">${pic}</div><div class="dt-tx" tabindex="0" role="region" aria-label="Details"><h1 id="dt-t">${esc(e.t).replace(/[\d.]+-inch/g, '<span class="nb">$&</span>')}</h1>${e.tl ? `<p class="tagline">“${esc(e.tl[0])}”</p>` : ''}${e.x ? `<p class="lede">${esc(e.x)}</p>` : '<p class="lede">Listed in Apple’s product record. No further history has been written for this entry.</p>'}<dl>${dates}${(e.nk || []).map(([k, w]) => row(/code name/.test(w) ? 'Code name' : 'Nickname', `“${k}”${w && !/^(One of )?Apple[’']s code names?\.$/.test(w) ? '. ' + w : ''}`)).join('')}${e.s.map(([k, v]) => row(esc(k), v)).join('')}${e.m ? row('Models', e.m && [].concat(e.m).join(', ')) : ''}</dl>
  <div class="acts">${e.v ? `<a class="btn pri" href="${watch(e.v)}" data-film="${e.id}" target="_blank" rel="noopener">${PLAY}${e.k === 'event' ? 'Watch the recording' : 'Watch the film'}</a>` : ''}${e.k === 'product' && L.length > 1 ? `<button type="button" class="btn" data-cmp="${e.id}">Compare models</button>` : ''}<button type="button" class="btn" data-show="${e.id}">Show in the timeline</button></div>${e.v ? `<p class="dt-src">${esc(who(e.v))}</p>` : e.k === 'event' ? '<p class="dt-src">No public recording found</p>' : ''}
  ${same.length ? `<h2>${e.k === 'event' ? 'Announced here' : 'Shown at'}</h2><div class="chips">${same.map(o => `<button type="button" data-e="${o.id}">${esc(o.t)}</button>`).join('')}</div>` : ''}
  ${prev || next ? `<h2>${esc(e.k === 'product' ? e.f : e.c)}</h2><div class="dt-lin">${prev ? `<button type="button" data-e="${prev.id}"><small>Before, ${yr(prev)}</small>${esc(prev.t)}</button>` : '<span></span>'}${next ? `<button type="button" data-e="${next.id}"><small>After, ${yr(next)}</small>${esc(next.t)}</button>` : ''}</div>` : ''}
  <p class="dt-src">${e.w ? `<a class="linkish" href="https://en.wikipedia.org/wiki/${encodeURIComponent(e.w)}" target="_blank" rel="noopener">Read more on Wikipedia</a>` : ''}${p ? `<a class="linkish" href="${esc(p.p)}" target="_blank" rel="noopener">${p.l === 'Apple' ? 'Picture source' : 'Photograph source'}</a>` : ''}${e.lg ? `<a class="linkish" href="${esc(e.lg[4])}" target="_blank" rel="noopener">${e.lg[3] & 2 ? 'Screenshot' : 'Logo'} source</a>` : ''}${e.tl && e.tl[1] ? `<a class="linkish" href="${esc(e.tl[1].split(' ')[0])}" target="_blank" rel="noopener">Apple’s words, archived</a>` : ''}</p></div>`;
  more(d); open(d); $('.dt-tx', d).scrollTop = 0; d.scrollTop = 0; hash('#e-' + e.id);
}

/* Full-screen photographs, in the order of history */
let ph = [], pi = 0;
function photo(e, w = 0) {
  if (!ph.length) ph = S.E.flatMap(o => (o.i || []).map((k, j) => ({ e: o, p: S.I[k], j }))).filter(o => o.p);
  pi = Math.max(0, ph.findIndex(o => o.e === e && o.j === w)); showPh(); open($('#photo'));
}
function showPh() {
  const { e, p } = ph[pi], d = $('#photo');
  d.innerHTML = `${close('Close the photograph')}<div class="ph-stage" tabindex="0" role="button" aria-label="Zoom the photograph">${tag(p, e.t, p.z ? 'c' : 'p', p.z ? 'wait' : '', false)}</div><div class="ph-cap"><span><b>${esc(e.t)}</b>, ${yr(e)}<br><a href="${esc(p.p)}" target="_blank" rel="noopener">${credit(p)}</a></span><span class="ph-nav"><button type="button" data-ph="-1"${pi ? '' : ' disabled'}>Earlier</button><button type="button" data-ph="1"${pi < ph.length - 1 ? '' : ' disabled'}>Later</button></span></div>`;
  // The cut-out stands in until its photograph is ready, and stays if that cannot load.
  more(d); const at = pi, stand = $('.wait', d);
  if (stand) photograph(p, e.t).then(c => { if (at !== pi || !stand.isConnected) return; if (c) stand.replaceWith(c); else stand.classList.remove('wait'); });
}

/* Recordings play here, in a window that borrows the look of their year. Some hosts forbid players from other sites: then the window says so. */
let films, barred = false;
document.addEventListener('securitypolicyviolation', e => { if (/^(frame|child|default)-src/.test(e.effectiveDirective || e.violatedDirective) && /youtube/.test(e.blockedURI)) { barred = true; const s = $('#film .fm-screen'); if (s) s.innerHTML = sorry(S.id.get($('#film').dataset.id)); } });
const sorry = e => `<div class="fm-no"><p>${esc(e.g || e.t)}</p><span>This copy of the site is not allowed to play YouTube inside the page.</span><a class="btn" href="${watch(e.v)}" target="_blank" rel="noopener">${PLAY}Play on YouTube</a></div>`;
function film(e) {
  films ??= S.E.filter(o => o.v); const d = $('#film'), n = eraOf(yr(e)), i = films.indexOf(e), nav = (o, l) => o ? `<button type="button" data-film="${o.id}"><small>${l}, ${yr(o)}</small>${esc(o.t)}</button>` : '<span></span>';
  d.dataset.era = n; d.dataset.id = e.id; d.classList.toggle('sf', n === 6 && yr(e) > 2016); d.classList.toggle('old', e.v.r === 43);
  d.innerHTML = `<div class="fm-top"><p>${esc(fmt(e.a || e.d))}</p>${close('Close the recording')}</div><div class="fm-screen">${barred ? sorry(e) : `<iframe src="https://www.youtube-nocookie.com/embed/${e.v.id}?autoplay=1&rel=0&playsinline=1" title="${esc(e.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}</div><div class="fm-foot"><div class="fm-tx"><h1 id="fm-t">${esc(e.t)}</h1><p class="dt-src"><span>${esc(who(e.v))}</span><a class="linkish" href="${watch(e.v)}" target="_blank" rel="noopener">Open on YouTube</a></p></div><div class="fm-nav">${nav(films[i - 1], 'Before')}${nav(films[i + 1], 'After')}</div></div>`;
  open(d); d.scrollTop = 0;
}

/* Zoom toward the point that was pressed */
function zoom(st, e) {
  const im = $('img,canvas', st), b = im.getBoundingClientRect(), on = !st.classList.contains('zoom');
  const fx = on && e && e.clientX ? Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) : .5, fy = on && e && e.clientY ? Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)) : .5;
  st.classList.toggle('zoom', on); if (on) st.scrollTo({ left: im.offsetWidth * fx - st.clientWidth / 2, top: im.offsetHeight * fy - st.clientHeight / 2, behavior: 'instant' });
}

/* Search */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let IX, hits = [], si = 0;
function find(q) {
  IX ??= S.E.map(e => ({ e, t: norm(e.t), a: norm([e.t, e.f, e.c, fmt(e.d), e.x, e.g || '', ...(e.nk || []).flat(), ...e.s.flat(), e.m || '', e.p].join(' ')) }));
  const nq = norm(q).trim(), w = nq.split(/\s+/).filter(Boolean); if (!w.length) return [];
  return IX.map(o => { if (!w.every(x => o.a.includes(x))) return null; let s = 5 - o.e.n; if (o.t === nq) s += 100; else if (o.t.startsWith(nq)) s += 50; else if (o.t.includes(nq)) s += 30; for (const x of w) if (o.t.split(/[^a-z0-9.]+/).some(v => v.startsWith(x))) s += 14; return { e: o.e, s }; }).filter(Boolean).sort((a, b) => b.s - a.s || (a.e.d < b.e.d ? -1 : 1));
}
function searchBox() {
  const d = $('#search');
  d.innerHTML = `<div class="sr-top"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M15.600 15.600 20 20"/></svg><input id="q" type="search" autofocus autocomplete="off" spellcheck="false" placeholder="Search products, keynotes, years" aria-label="Search the archive" role="combobox" aria-expanded="true" aria-controls="sr" aria-autocomplete="list">${close('Close search')}</div><ul class="sr-list" id="sr" role="listbox" aria-label="Results"></ul><p class="sr-note" id="srn" role="status"></p><div class="sr-try">${['iPhone', 'PowerBook', 'Steve Jobs', '1984', 'Apple Park', 'trash can', 'WWDC 2007'].map(t => `<button type="button" data-try="${t}">${t}</button>`).join('')}</div>`;
  $('#srn').textContent = `${S.E.length} entries from 1976 to 2026.`; open(d); hits = []; $('#q').addEventListener('input', runSearch); $('#q').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); si = Math.max(0, Math.min(hits.length - 1, si + (e.key === 'ArrowDown' ? 1 : -1))); mark(); } else if (e.key === 'Enter' && hits[si]) { e.preventDefault(); d.close(); detail(hits[si]); }
  });
}
function mark() { $$('#sr button').forEach((b, i) => { b.setAttribute('aria-selected', i === si); if (i === si) { b.scrollIntoView({ block: 'nearest' }); $('#q').setAttribute('aria-activedescendant', b.id); } }); }
function runSearch() {
  const q = $('#q').value, all = find(q), w = norm(q).split(/\s+/).filter(Boolean); hits = all.slice(0, 60).map(h => h.e); si = 0;
  const hl = t => { const r = w.map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'); return r ? esc(t).replace(new RegExp(`(${r})(?![^&]*;)`, 'gi'), '<mark>$1</mark>') : esc(t); };
  $('#sr').innerHTML = hits.map((e, i) => { const p = im(e); return `<li role="presentation"><button type="button" role="option" id="so${i}" data-e="${e.id}" aria-selected="${i === 0}"><span class="im">${p ? tag(p, '', 'c') : e.lg ? logo(e) : ''}</span><span><span class="t">${hl(e.t)}</span><span class="m" style="display:block">${esc(e.k === 'product' ? [e.f, e.p].filter(Boolean).join(', ') : e.k === 'event' ? (e.v ? 'Keynote with recording' : 'Keynote') : e.f)}</span></span><span class="y">${yr(e)}</span></button></li>`; }).join('');
  more($('#sr')); $('.sr-try').hidden = !!q.trim(); $('#srn').textContent = !q.trim() ? `${S.E.length} entries from 1976 to 2026.` : !all.length ? `Nothing matches “${q.trim()}”. Try a product name, a year or a chip.` : all.length > 60 ? `Showing the first 60 of ${all.length}.` : `${all.length} ${all.length === 1 ? 'result' : 'results'}`;
}

/* Compare */
const fams = () => { const m = new Map(); for (const e of S.P) if (e.s.length > 1) (m.get(e.f) || m.set(e.f, []).get(e.f)).push(e); return [...m].filter(([, l]) => l.length > 2).sort((a, b) => (b[0] === 'iPhone') - (a[0] === 'iPhone') || b[1].length - a[1].length); };
function addCmp(e) {
  const l = S.P.filter(o => o.f === e.f && o.s.length > 1), own = l.filter(o => (o.of || o.id) === e.id);
  if (own.length > 1) { const rest = cmp.filter(c => c.f === e.f && !own.includes(c)); cmp = [...own.slice(0, 3)]; if (cmp.length < 3) { const o = rest.at(-1) || l.findLast(q => !own.includes(q)); if (o) cmp.push(o); } cmp.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : l.indexOf(a) - l.indexOf(b)); badge(); compare(); return; }
  e = own[0] || e; const i = l.indexOf(e);
  if (!cmp.length || cmp.every(c => c.f === e.f)) { if (!cmp.includes(e)) cmp = [...cmp, e].slice(-3); if (cmp.length === 1) { const o = l[i + 1] || l[i - 1]; if (o) cmp.push(o); } if (cmp.length === 2 && l.length > 2) { const last = l[l.length - 1]; if (!cmp.includes(last)) cmp.push(last); } } else { cmp = [e, ...l.filter(o => o !== e).slice(-2)]; }
  cmp.sort((a, b) => a.d < b.d ? -1 : 1); badge(); compare();
}
function badge() { const b = $('#cmpN'); b.hidden = !cmp.length; b.textContent = cmp.length; store.set('at-cmp', cmp.map(e => e.id)); }
const mm = e => { const v = (e.s.find(([k]) => k === 'Size') || [])[1]; if (!v) return null; let m = v.match(/^([\d.]+) × ([\d.]+)(?: × ([\d.]+))? mm/); if (m) return { h: +m[1], w: +m[2], t: +m[3] || 0 }; m = v.match(/([\d.]+)-inch square, ([\d.]+) inches tall/); if (m) return { h: m[2] * 25.4, w: m[1] * 25.4, t: 0 }; return null; };
function compare() {
  const d = $('#compare'), F = fams();
  if (!cmp.length) { const l = F.find(f => f[0] === 'iPhone')?.[1] || F[0][1]; cmp = [l[0], l[Math.floor(l.length / 2)], l[l.length - 1]]; badge(); }
  const fam = cmp[0].f, L = (F.find(f => f[0] === fam) || [0, S.P.filter(e => e.f === fam && e.s.length)])[1], n = innerWidth < 760 ? Math.min(2, cmp.length) : cmp.length, C = cmp.slice(0, n);
  const keys = [...new Set(C.flatMap(e => e.s.map(s => s[0])))], get = (e, k) => (e.s.find(s => s[0] === k) || [])[1];
  const row = (k, f, miss = 'Not recorded') => { const v = C.map(f); return v.some(Boolean) ? `<div class="cm-row"><h2>${esc(k)}</h2>${v.map(x => `<p${x ? '' : ' class="nd"'}>${esc(x || miss)}</p>`).join('')}</div>` : ''; };
  const Z = C.map(e => ({ e, z: mm(e) })).filter(o => o.z);
  let scale = '';
  if (Z.length > 1) {
    const H = Math.max(...Z.map(o => o.z.h)), g = H * .22, W = Z.reduce((s, o) => s + o.z.w + (o.z.t || 0) * 1 + g * 1.6, 0), f = Math.max(H, W / 4) * .055; let x = 0;
    scale = `<div class="cm-scale"><h2>At the same scale, front and side</h2><svg viewBox="0 ${-f} ${W.toFixed(1)} ${(H + f * 4.4).toFixed(1)}" role="img" aria-label="${Z.map(o => `${o.e.t}: ${o.z.h.toFixed(0)} by ${o.z.w.toFixed(0)} millimeters`).join('; ').replace(/"/g, '')}" style="max-height:440px">${Z.map(({ e, z }) => { const r = Math.min(z.w, z.h) * .11, s = `<g transform="translate(${x.toFixed(1)} ${(H - z.h).toFixed(1)})"><rect width="${z.w}" height="${z.h.toFixed(1)}" rx="${r.toFixed(1)}" fill="none" stroke="#111" stroke-width="${(f / 9).toFixed(2)}"/>${z.t ? `<rect x="${(z.w + g * .3).toFixed(1)}" width="${z.t}" height="${z.h}" rx="${(z.t * .35).toFixed(1)}" fill="#111"/>` : ''}</g><text x="${x.toFixed(1)}" y="${(H + f * 1.6).toFixed(1)}" font-size="${f.toFixed(1)}" font-weight="600">${esc(e.t.length > 20 ? e.t.replace(/ and .*| \(.*/, '') : e.t)}</text><text x="${x.toFixed(1)}" y="${(H + f * 2.900).toFixed(1)}" font-size="${(f * .92).toFixed(1)}" fill="#6d6b66">${z.t ? z.t + ' mm thick' : z.h.toFixed(0) + ' mm tall'}</text>`; x += z.w + (z.t || 0) + g * 1.6; return s; }).join('')}</svg></div>`;
  }
  const st = d.scrollTop, Y = [...new Set(L.map(yr))].reverse();
  const pic = e => e.mi ? `<img src="img/m/${e.mi[0]}.webp" width="${e.mi[1]}" height="${e.mi[2]}" alt="${esc(e.t)}" decoding="async">` : im(e) ? tag(im(e), e.t, 'c', '', false) : '<span class="noimg">No photograph</span>';
  d.innerHTML = `${close('Close the comparison')}<div class="cm-in"><h1 id="cm-t">Compare models</h1><p class="cm-sub">Choose any exact model from the menus.</p><div class="cm-fam" role="group" aria-label="Product family">${F.map(([k, l]) => `<button type="button" data-fam="${esc(k)}" aria-pressed="${k === fam}">${esc(k)}</button>`).join('')}</div><div class="cm-grid" style="--n:${n}">${C.map((e, i) => `<div class="cm-col"><label class="vh" for="cs${i}">Product ${i + 1}</label><select id="cs${i}" data-slot="${i}">${Y.map(y => `<optgroup label="${y}">${L.filter(o => yr(o) === y).sort((a, b) => a.t.localeCompare(b.t, 'en', { numeric: true })).map(o => `<option value="${o.id}"${o === e ? ' selected' : ''}>${esc(o.t)}</option>`).join('')}</optgroup>`).join('')}</select><button type="button" class="cm-im" data-e="${e.of || e.id}" aria-label="${esc(e.t)} details">${pic(e)}</button></div>`).join('')}${scale}${row('Announced', e => fmt(e.a || e.d))}${row('Released', e => fmt(e.r), 'Not documented')}${row('Launch price', e => e.p)}${keys.map(k => row(k, e => get(e, k))).join('')}${row('Discontinued', e => fmt(e.e), 'Still sold, or not documented')}</div></div>`;
  open(d); d.scrollTop = st;
}

/* Liquid Glass study: a lens you can drag */
function glass() {
  const b = $('#glBg'), l = $('#glLens'); if (!b) return; let on = false, x = .5, y = .52;
  const put = () => { x = Math.max(.12, Math.min(.88, x)); y = Math.max(.16, Math.min(.84, y)); l.style.left = x * 100 + '%'; l.style.top = y * 100 + '%'; };
  const mv = e => { const r = b.getBoundingClientRect(); x = (e.clientX - r.left) / r.width; y = (e.clientY - r.top) / r.height; put(); };
  l.addEventListener('pointerdown', e => { on = true; l.setPointerCapture(e.pointerId); }); l.addEventListener('pointermove', e => on && mv(e)); l.addEventListener('pointerup', () => { on = false; });
  l.addEventListener('keydown', e => { const k = { ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[e.key]; if (k) { e.preventDefault(); x += k[0]; y += k[1]; put(); } }); put();
}

/* "Slide to explore" also works as a plain button */
function slider() {
  const s = $('.slide'), k = s && $('.kn', s); if (!s) return; let x0 = null, dx = 0;
  s.addEventListener('pointerdown', e => { if (e.target.closest('.kn')) { x0 = e.clientX; dx = 0; s.setPointerCapture(e.pointerId); } });
  s.addEventListener('pointermove', e => { if (x0 === null) return; const m = s.clientWidth - k.clientWidth - 10; dx = Math.max(0, Math.min(m, e.clientX - x0)); k.style.transform = `translateX(${dx}px)`; s.style.setProperty('--f', 1 - dx / m); });
  s.addEventListener('pointerup', () => { if (x0 === null) return; const done = dx > (s.clientWidth - k.clientWidth) * .8; x0 = null; k.style.transform = ''; s.style.removeProperty('--f'); if (done) goYear(2007); });
}

export function initUI() {
  eras = $$('.era'); rail(); strip(); glass(); slider(); $$('.dlg').forEach(light);
  cmp = (store.get('at-cmp') || []).map(i => S.id.get(i) || null).map(e => e && !e.of && S.id.get(e.id + '~0') || e).filter(e => e && e.k === 'product').slice(0, 3); if (cmp.length && !cmp.every(e => e.f === cmp[0].f)) cmp = []; badge();
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(track); } }, { passive: true }); addEventListener('resize', () => { cur = null; track(); });
  $('#searchBtn').onclick = searchBox; $('#filterBtn').onclick = filterSheet; $('#yearBtn').onclick = yearSheet; $('#cmpBtn').onclick = compare;
  $('#keyBtn').onclick = () => setFilter(filters.size === 1 && filters.has('Keynotes') ? [] : ['Keynotes']);
  document.addEventListener('keydown', e => { if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !e.target.closest('input,select,textarea') && !$('dialog[open]')) { e.preventDefault(); searchBox(); } if ($('#photo').open && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) step(e.key === 'ArrowLeft' ? -1 : 1); if ($('#photo').open && e.key === 'Enter' && e.target.matches('.ph-stage')) zoom(e.target); });
  const step = n => { const t = pi + n; if (t >= 0 && t < ph.length) { pi = t; showPh(); $(`[data-ph="${n}"]`).focus(); } };
  document.addEventListener('change', e => { const s = e.target.closest('[data-slot]'); if (s) { cmp[+s.dataset.slot] = S.id.get(s.value); badge(); compare(); $('#cs' + s.dataset.slot).focus(); } });
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a,.ph-stage'); if (!t) return; const D = t.dataset;
    if (D.film) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); film(S.id.get(D.film)); }
    else if (t.matches('.ph-stage')) zoom(t, e);
    else if ('close' in D) t.closest('dialog').close();
    else if (D.ph) step(+D.ph);
    else if (D.thumb) detail(S.id.get($('#detail [data-photo]').dataset.photo), +D.thumb);
    else if (D.photo) photo(S.id.get(D.photo), +D.w || 0);
    else if (D.cmp) { $('#detail').close(); addCmp(S.id.get(D.cmp)); }
    else if (D.show) goEntry(S.id.get(D.show));
    else if (D.e) { $('#search').close(); $('#compare').close(); detail(S.id.get(D.e)); }
    else if (D.fam) { const l = S.P.filter(o => o.f === D.fam && o.s.length > 1); cmp = [...new Set([l[0], l[Math.floor(l.length / 2)], l[l.length - 1]])]; badge(); compare(); $(`[data-fam="${CSS.escape(D.fam)}"]`).focus(); }
    else if (D.cat) { filters.has(D.cat) ? filters.delete(D.cat) : filters.add(D.cat); t.setAttribute('aria-pressed', filters.has(D.cat)); setFilter([...filters]); }
    else if ('clear' in D) { setFilter([]); if ($('#filter').open) $$('#filter [data-cat]').forEach(b => b.setAttribute('aria-pressed', false)); }
    else if (D.try) { $('#q').value = D.try; runSearch(); $('#q').focus(); }
    else if (D.goy) goYear(+D.goy);
    else if (D.find) { const o = S.E.find(v => v.f === 'Leadership' && v.t.startsWith(D.find)); if (o) goEntry(o); }
    else if (t.matches('.lineup button')) goYear(+D.y);
    else if (D.go) go(/^\d/.test(D.go) ? 'y' + D.go : D.go);
  });
  $('#film').addEventListener('close', () => { $('#film').textContent = ''; });
  $('#detail').addEventListener('close', () => { if (location.hash.startsWith('#e-')) hash(typeof cur === 'number' && cur > 1900 ? '#y' + cur : '#top'); });
  track();
  const h = location.hash.slice(1); if (h.startsWith('e-')) { const e = S.id.get(h.slice(2)); if (e) { goEntry(e); setTimeout(() => detail(e), 260); } } else if (/^(y\d{4}|era-\d)$/.test(h)) go(h);
  arrived = true;
  addEventListener('hashchange', () => { const v = location.hash.slice(1); if (/^(y\d{4}|era-\d)$/.test(v)) go(v); });
}
