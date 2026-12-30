import { S, esc, $, $$, calm, fmt, short, yr, eraOf, im, tag, pixels, PLAY, watch, who, LINES } from './data.js';
import { ERAS, opener, seam, ditherSeam, wall, art, leaders } from './art.js';
import { initUI } from './ui.js';

const byTitle = t => S.E.find(e => e.t === t && e.k === 'product') || S.E.find(e => e.t === t);
const openPic = (t, how) => { const e = byTitle(t), p = e && im(e); return p ? `<button type="button" class="op-btn" data-e="${e.id}" aria-label="${esc(e.t)}, open details">${tag(p, e.t, how, '', false)}</button>` : ''; };

// The overview: one device each, cut to its real height in millimeters. Then place in img/strip.webp: left, width, height.
const HERO_SHEET = [3963, 615], HERO = [['Apple II', 410, 0, 673, 615], ['Macintosh 128K', 380, 681, 495, 570], ['PowerBook 100', 262, 1184, 436, 393], ['iMac', 401, 1628, 651, 602], ['iPod', 102, 2287, 92, 153], ['iPhone', 115, 2387, 90, 173], ['iPad', 243, 2485, 284, 365], ['Apple Watch', 42, 2777, 56, 63], ['AirPods', 46, 2841, 96, 69], ['MacBook Air (M1)', 192, 2945, 495, 288], ['Apple Vision Pro', 130, 3448, 298, 195], ['iPhone Duo', 118, 3754, 201, 177]];

function when(e) {
  if (e.k !== 'product') return fmt(e.d);
  if (e.a && e.r && e.a !== e.r) return e.a.slice(0, 7) === e.r.slice(0, 7) && e.a.length < 10 ? fmt(e.r) : `Announced ${fmt(e.a)}<br>Released ${fmt(e.r)}`;
  return (e.r ? e.a ? 'Released ' : 'Introduced ' : 'Announced ') + fmt(e.r || e.a || e.d);
}

function stage(e) {
  const line = SAY[e.t] || e.g || e.t, inner = `<span class="st-l">${esc(line)}</span>${e.v ? `<span class="st-p">${PLAY}</span>` : ''}`;
  return e.v ? `<a class="stage" href="${watch(e.v)}" data-film="${e.id}" target="_blank" rel="noopener" aria-label="Watch ${esc(e.t)}">${inner}</a>` : `<div class="stage off">${inner}</div>`;
}

function media(e, y) {
  const p = im(e), pre = y < 1991 && y > 1983;
  if (e.k === 'event') return e.n < 3 ? stage(e) : '';
  const drawn = e.k === 'product' ? '' : art(e);
  if (drawn) return drawn;
  if (!p && LOAN[e.t]) { const o = byTitle(LOAN[e.t]), q = o && im(o); if (q) return `<button type="button" class="pic" data-e="${o.id}" aria-label="${esc(o.t)}, open details">${pre && q.d ? tag(q, o.t, 'd', 'dt') : tag(q, o.t, 'c')}</button>`; }
  if (!p) return e.v && e.n < 3 ? stage(e) : e.k === 'product' ? '' : fig(e);
  const pics = pre && p.d ? tag(p, e.t, 'd', 'dt') + (p.c ? tag(p, '', 'c', 'cl') : '') : tag(p, e.t, 'c');
  return `<button type="button" class="pic${p.c ? '' : ' framed'}" data-photo="${e.id}" aria-label="View ${esc(e.t)} full screen">${pics}</button>`;
}

function acts(e) {
  const b = [];
  if (e.v) b.push(`<a class="btn play" href="${watch(e.v)}" data-film="${e.id}" target="_blank" rel="noopener">${PLAY}${e.k === 'event' ? 'Watch the recording' : 'Watch the film'}</a>`);
  b.push(`<button type="button" class="btn" data-e="${e.id}" aria-label="Details of ${esc(e.t)}">Details</button>`);
  if (e.k === 'product' && e.n < 3 && e.s.length > 1) b.push(`<button type="button" class="btn" data-cmp="${e.id}" aria-label="Compare ${esc(e.t)}">Compare</button>`);
  return `<div class="acts">${b.join('')}</div>`;
}

// Milestones without a photograph: their own words, or the one figure that matters.
const SAY = { '1984': 'You’ll see why 1984 won’t be like “1984.”', 'Think different': 'Here’s to the crazy ones.', 'Stay hungry, stay foolish': 'Stay hungry. Stay foolish.', 'Knowledge Navigator': 'Knowledge Navigator' };
const FIG = {
  'Ronald Wayne sells his tenth': ['$800', 'for ten percent of Apple'], 'Apple Computer, Inc.': ['$250,000', 'from Mike Markkula'], 'Apple goes public': ['$22', 'a share, on December 12, 1980'],
  'Welcome, IBM. Seriously.': ['Welcome, IBM. Seriously.', '', 'quote'], 'Steve Jobs resigns': ['One share', 'is what he kept'], 'The move to PowerPC': ['<s>68000</s>PowerPC', '', 'long'], 'Copland': ['Mac OS <s>8</s>', 'as it was first planned', 'long'],
  'Apple buys NeXT': ['$400 million', 'and Steve Jobs with it', 'long'], 'The move to Intel': ['<s>PowerPC</s>Intel', '', 'long'], 'Get a Mac': ['Hello, I’m a Mac.', '', 'quote'], 'Apple Computer becomes Apple Inc.': ['Apple <s>Computer,</s>Inc.', '', 'long'],
  'The App Store opens': ['500 apps', 'on July 10, 2008', 'long'], 'One trillion dollars': ['$1,000,000,000,000', '', 'long tiny'], 'The move to Apple silicon': ['<s>Intel</s>Apple M1', '', 'long'], 'The iPod ends': ['450 million', 'iPods sold in twenty-one years', 'long'], 'Project Titan': ['10 years', 'and no car'], 'Fifty years': ['50', 'years on April 1, 2026']
};
const fig = e => { const f = FIG[e.t]; return f ? `<figure class="fig ${f[2] || ''}"><b>${f[0]}</b>${f[1] ? `<span>${f[1]}</span>` : ''}</figure>` : ''; };
// Design essays borrow the picture of the product that showed the idea first.
const LOAN = { 'A case for the Apple II': 'Apple II', 'Snow White': 'Apple IIc', 'Translucency': 'iMac', 'Aluminum': 'PowerBook G4 12-inch', 'The palm rest': 'PowerBook 170', 'Silhouettes': 'iPod (3rd generation)', 'Multi-touch': 'iPhone', 'Skeuomorphism': 'iPhone 5', 'Unibody': 'MacBook Pro (Unibody)', 'Retina': 'iPhone 4', 'Flat': 'iPhone 5c', 'Edge to edge': 'iPhone X', 'Apple III recall': 'Apple III', 'Carl Sagan v. Apple': 'Power Macintosh 7100', 'PowerBook 5300 battery fires': 'PowerBook 5300', 'Power Mac G4 Cube cracks': 'Power Mac G4 Cube', 'iPod battery settlement': 'iPod (3rd generation)', 'iPhone price cut': 'iPhone', 'iPod nano scratch settlement': 'iPod nano', 'Lost iPhone 4 prototype': 'iPhone 4', 'Antennagate': 'iPhone 4', 'iPhone 4 antenna settlement': 'iPhone 4 (Verizon)', 'Bendgate': 'iPhone 6 and 6 Plus', 'Chipgate': 'iPhone 6s and 6s Plus', 'Error 53': 'iPhone 6 and 6 Plus', 'The missing headphone jack': 'iPhone 7 and 7 Plus', 'Touch Disease': 'iPhone 6 and 6 Plus', 'Batterygate': 'iPhone 7 and 7 Plus', 'iPhone battery settlement': 'iPhone SE', 'The butterfly keyboard': 'MacBook (12-inch)', 'Beautygate': 'iPhone XS and XS Max', 'Flexgate': 'MacBook Pro with Touch Bar', 'Masimo and the Apple Watch': 'Apple Watch Series 9', 'Crush!': 'iPad Pro (M4)', 'The late Siri settlement': 'iPhone 16 and 16 Plus' };
// Sizes such as 24-inch stay on one line in a headline.
const head = t => esc(t).replace(/[\d.]+-inch/g, '<span class="nb">$&</span>');
const real = ([k, v], e) => !(k === 'By' && (v === 'Apple' || e.t.includes(v)));
let flip = 0;
function item(e, y) {
  if (e.t.startsWith('Steve Jobs, 1955')) return memorial(e);
  if (e.t === 'Apple Park') return park(e);
  const m = media(e, y), big = e.n === 1, f = e.k === 'product' || (big && m);
  const lead = e.f === 'Leadership' ? leaders(e.t.split(',')[0], y < 2026) : '';
  const facts = e.n < 3 && e.s.length ? `<dl class="facts">${e.p ? `<dt>Price</dt><dd>${esc(e.p)}</dd>` : ''}${e.s.filter(v => real(v, e)).slice(0, big ? 6 : 3).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : e.p ? `<p class="price">${esc(e.p)}</p>` : '';
  const c = `it n${e.n} k-${e.k}${big && m && e.k !== 'product' ? ' split' : ''}${big && f && flip++ % 2 ? ' flip' : ''}${m ? '' : ' bare'}`;
  return `<article class="${c}" data-id="${e.id}" data-c="${esc(e.c)}"><div class="bar" aria-hidden="true"><span>${esc(e.k === 'product' ? e.c : e.f)}</span></div>${m}<div class="tx"><p class="when">${when(e)}</p><h3>${head(e.t)}</h3>${e.tl ? `<p class="tagline">“${esc(e.tl[0])}”</p>` : ''}${e.x ? `<p class="sum">${esc(e.x)}</p>` : ''}${e.nk ? `<p class="nick">${/code name/.test(e.nk[0][1]) ? 'Code name' : 'Nicknamed'} ${e.nk.map(k => `“${esc(k[0])}”`).join(' and ')}</p>` : ''}${facts}${acts(e)}</div>${lead}</article>`;
}

function memorial(e) {
  const p = im(e);
  return `<article class="it memorial" data-id="${e.id}" data-c="Company">${p ? `<button type="button" class="pic" data-photo="${e.id}" aria-label="View the portrait full screen">${tag(p, 'Portrait of Steve Jobs', 'p')}</button>` : '<div></div>'}<div class="tx"><h3>Steve Jobs</h3><p class="life">February 24, 1955 to October 5, 2011</p><p class="sum">${esc(e.x)}</p><div class="acts">${e.v ? `<a class="btn" href="${watch(e.v)}" data-film="${e.id}" target="_blank" rel="noopener">${PLAY}Apple’s memorial film</a>` : ''}<button type="button" class="btn" data-e="${e.id}">His life in dates</button></div></div></article>`;
}

function park(e) {
  const p = im(e);
  return `<article class="it park" data-id="${e.id}" data-c="Company">${p ? `<div class="pk-im">${tag(p, 'Apple Park seen from the air', 'p')}</div>` : ''}<div class="pk-in"><div class="tx"><p class="when">Opened ${fmt(e.d)}</p><h3>Apple Park</h3><p class="sum">${esc(e.x)}</p><div class="acts"><button type="button" class="btn" data-e="${e.id}">Details</button><button type="button" class="btn" data-photo="${e.id}">Full-screen photograph</button></div></div><div class="pk-ring"><svg viewBox="0 0 420 420" role="img" aria-label="Drawing: a ring 1,512 feet, or 461 meters, across, with the 330 meter Eiffel Tower laid beside it at the same scale"><circle class="rg" pathLength="1" cx="210" cy="190" r="168"/><circle class="rg" pathLength="1" cx="210" cy="190" r="134"/><path class="rg" pathLength="1" d="M42 190h336"/><path d="M42 183v14M378 183v14"/><text x="210" y="178" text-anchor="middle">1,512 ft across (461 m)</text><path class="tw" d="M89 404 330 392v24z"/><text x="210" y="386" text-anchor="middle">Eiffel Tower on its side, 330 m</text></svg></div><dl class="facts">${e.s.slice(0, 7).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div></article>`;
}

function year(y) {
  const L = S.E.filter(e => yr(e) === y), main = L.filter(e => e.n < 4), rest = L.filter(e => e.n > 3);
  const est = 340 + main.reduce((s, e) => s + (e.n === 1 ? 760 : e.n === 2 ? 390 : 170), 0) + (rest.length > 10 ? 90 : rest.length * 24);
  const row = e => `<li data-id="${e.id}" data-c="${esc(e.c)}"><button type="button" data-e="${e.id}"><span>${esc(short(e.d)) || y}</span><span>${esc(e.t)}${e.p ? `, ${esc(e.p)}` : ''}</span></button></li>`;
  return `<section class="year y${y}${y > 1990 && y < 1998 ? ' sys7' : ''}" id="y${y}" data-y="${y}" style="--est:${est}px" aria-labelledby="h${y}"><div class="year-in"><h2 class="yh" id="h${y}"><span class="yn">${y}</span> <span class="ys">${esc(LINES[y] || '')}</span></h2><div class="flow">${main.map(e => item(e, y)).join('')}</div>${rest.length ? `<details class="cat"${rest.length < 9 ? ' open' : ''}><summary>Also released in ${y}<small>${rest.length} ${rest.length === 1 ? 'product' : 'products'}</small></summary><ul>${rest.map(row).join('')}</ul></details>` : ''}</div></section>`;
}

function hero() {
  const L = HERO.map(([t, ...r]) => [byTitle(t), ...r]).filter(([e]) => e), el = $('#lineup'), [W, H] = HERO_SHEET;
  el.setAttribute('aria-label', `${L.length} Apple products from ${yr(L[0][0])} to ${yr(L.at(-1)[0])}, at the same scale`);
  el.innerHTML = L.map(([e, mm, x, w, h]) => `<button type="button" data-y="${yr(e)}" style="--mm:${mm};--r:${(w / h).toFixed(4)}" aria-label="${esc(e.t)}, ${yr(e)}. Go to ${yr(e)}"><i style="background-size:${(W / w * 100).toFixed(2)}% ${(H / h * 100).toFixed(2)}%;background-position:${(x / (W - w) * 100).toFixed(3)}% 100%"></i><b>${yr(e)}</b><span>${esc(e.t.replace(' 128K', '').replace(' (M1)', '').replace('Apple Vision', 'Vision'))}</span></button>`).join('');
  // As large as the window allows with every product in view; narrow screens scroll sideways instead.
  const fit = () => {
    const cs = getComputedStyle(el), room = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), gap = parseFloat(cs.columnGap), need = k => L.reduce((s, [, mm, , w, h]) => s + Math.max(76, mm * w / h * k) + gap, -gap);
    let k = .62; while (k > .34 && need(k) > room) k -= .005;
    el.style.setProperty('--px', k.toFixed(3) + 'px');
  };
  fit(); new ResizeObserver(fit).observe(el);
  const n = c => S.E.filter(e => e.k === c).length;
  $('#fullCount').textContent = `${n('product')} products, ${n('event')} keynotes and events, ${n('software')} software releases, year by year`;
}

function foot() {
  const cr = S.I.map((p, i) => ({ p, e: S.E.find(e => (e.i || []).includes(i)) })).filter(x => x.e).sort((a, b) => a.e.d < b.e.d ? -1 : 1);
  const noV = S.E.filter(e => e.k === 'event' && !e.v).length, noP = S.E.filter(e => e.k === 'product' && !im(e)).length, plain = S.E.filter(e => e.n > 3 && !e.x).length, ap = cr.filter(x => x.p.l === 'Apple').length;
  $('#sources').innerHTML = `<div class="foot-in"><div><h2>How this was made</h2><p>Dates, prices and specifications come from Wikipedia’s product lists and articles, Apple’s newsroom and press reports, checked in December 2026. Early records disagree, so a date shows only the month or year when nothing more exact is documented.</p><p>Prices are the US starting price at launch.</p></div><div><h2>What is missing</h2><p>${plain ? `${plain} smaller products are listed with dates only. ` : ''}${noP} products, most of them early accessories and printers, have no picture that could be found. ${noV} keynotes and events have no public recording that could be found.</p><p>Many recordings before 2007 were saved and uploaded by viewers, not by Apple. Each one says so.</p></div><div><h2>Independent</h2><p>This is an unofficial history. It is not made, sponsored or approved by Apple Inc. Product names, logos and Apple’s own pictures belong to Apple and appear here to document them.</p></div><div><h2>Pictures</h2><p>${ap} pictures are Apple’s own, from its support pages, newsroom and leadership pages, or show its software. They are Apple’s copyright. The rest are photographs from Wikimedia Commons under free licenses. Some were cut out from their background, reduced to one-bit dots for 1984 to 1990, or cropped.</p><p>Software logos come from Wikipedia and Logopedia; each entry links to its source.</p></div><details><summary>Credits for ${cr.length} pictures</summary><ul class="creds">${cr.map(({ p, e }) => `<li><a href="${esc(p.p)}" target="_blank" rel="noopener">${esc(e.t)}</a>, ${esc(p.a || 'unknown author')}, ${p.u ? `<a href="${esc(p.u)}" target="_blank" rel="noopener">${esc(p.l)}</a>` : esc(p.l)}</li>`).join('')}</ul></details></div>`;
}

async function boot() {
  const tl = $('#timeline');
  let A;
  const models = fetch('data/models.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
  try { const r = await fetch('data/archive.json'); if (!r.ok) throw r.status; A = await r.json(); }
  catch { tl.innerHTML = '<p class="loading">The archive could not be loaded. Reload the page to try again.</p>'; return; }
  S.I = A.images; S.E = A.entries; S.E.forEach(e => S.id.set(e.id, e));
  // Entries that cover several models, such as iPhone 15 Pro and Pro Max, split into one choice each for Compare.
  const B = await models;
  S.P = S.E.filter(e => e.k === 'product').flatMap(e => B[e.id] ? B[e.id].map((m, i) => { const o = { ...e, ...m, id: `${e.id}~${i}`, of: e.id }; S.id.set(o.id, o); return o; }) : [e]);
  S.years = [...new Set(S.E.map(yr))].sort();
  tl.innerHTML = ERAS.map(r => `<section class="era" data-era="${r.n}" aria-labelledby="era-${r.n}-t">${r.n === 7 ? wall() : ''}${seam(r.n)}${opener(r, openPic)}${S.years.filter(y => eraOf(y) === r.n).map(year).join('')}</section>`).join('');
  hero(); foot();
  $$('[data-seam=dither]').forEach(ditherSeam);
  initUI(); pixels();
}
boot();
