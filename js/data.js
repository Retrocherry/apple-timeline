export const S = { E: [], I: [], id: new Map(), years: [] };
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const $ = (q, r = document) => r.querySelector(q);
export const $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const fmt = d => { if (!d) return ''; const [y, m, x] = d.split('-'); return !m ? y : !x ? `${M[m - 1]} ${y}` : `${M[m - 1]} ${+x}, ${y}`; };
export const short = d => { const [, m, x] = d.split('-'); return !m ? '' : M[m - 1].slice(0, m === '05' ? 3 : 3) + (x ? ' ' + +x : ''); };
export const yr = e => +e.d.slice(0, 4);
export const eraOf = y => y < 1984 ? 1 : y < 1998 ? 2 : y < 2001 ? 3 : y < 2007 ? 4 : y < 2013 ? 5 : y < 2020 ? 6 : 7;
export const im = e => e.i && e.i.length ? S.I[e.i[0]] : null;
// Cut-outs sit on each era's own surface; photographs with a setting keep their frame.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
export const src = (p, how) => p.c && (how !== 'p' || p.o) ? `img/c/${p.s}.webp` : `img/p/${p.s}.webp`;
export const dims = (p, how) => how === 'd' && p.d ? p.d : p.c && (how !== 'p' || p.o) ? p.c : [p.w, p.h];
export const tag = (p, alt, how, cls = '', lazy = true) => { const [w, h] = dims(p, how); return `<img ${p.j ? `data-xt="${p.s}" src="${S.xt?.[p.s] || BLANK}"` : how === 'd' && p.d ? `data-px="${p.s}" src="${S.px?.[p.s] || BLANK}"` : `src="${src(p, how)}"`} width="${w}" height="${h}" alt="${esc(alt)}" class="${cls}${how !== 'd' && (how === 'p' || !p.c) ? ` ph${h > w * .9 ? ' tall' : ''}` : ''}"${lazy ? ' loading="lazy"' : ''} decoding="async"${how === 'd' ? ` style="--dw:${w}"` : ''}>`; };
// The pixel-art versions of early Macs travel in one small file, and arrive after the page itself.
export async function pixels() {
  try { const r = await fetch('data/pixels.json'); if (!r.ok) throw r.status; S.px = await r.json(); } catch { S.px = {}; }
  $$('img[data-px]').forEach(i => { i.src = S.px[i.dataset.px] || `img/c/${i.dataset.px}.webp`; });
}
// Pictures of the smaller entries travel together too, and are fetched when one is first opened.
let extra;
export const more = r => { if (!$('img[data-xt][src^="data:image/gif"]', r)) return; extra ||= fetch('data/extra.json').then(q => q.ok ? q.json() : {}).catch(() => ({})); extra.then(x => { S.xt = x; $$('img[data-xt]', r).forEach(i => { if (x[i.dataset.xt]) i.src = x[i.dataset.xt]; }); }); };
export const credit = p => p.l === 'Apple' ? 'Picture: Apple' : `Photograph: ${esc(p.a || 'unknown')}, ${esc(p.l)}`;
// Photographs seen only full screen sit eight to a sheet, in date order: p.z is [sheet, distance from the top].
const sheets = new Map();
export async function photograph(p, alt) {
  if (!p.z) return null;
  const [n, y] = p.z; let im = sheets.get(n);
  if (!im) { im = new Image(); im.src = `img/s/${n}.webp`; sheets.set(n, im); if (sheets.size > 2) sheets.delete(sheets.keys().next().value); }
  try { await im.decode(); } catch { sheets.delete(n); return null; }
  const c = document.createElement('canvas'); c.width = p.w; c.height = p.h; c.getContext('2d').drawImage(im, 0, y, p.w, p.h, 0, 0, p.w, p.h);
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', alt); return c;
}
export const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12-7.500z"/></svg>';
export const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
export const watch = v => v ? `https://www.youtube.com/watch?v=${v.id}` : '';
export const who = v => ({ A: 'On Apple’s channel', O: v.by ? `On the ${v.by} channel` : 'Official upload', E: 'Excerpt', U: v.by ? `Uploaded by ${v.by}` : 'Archive upload' }[v.q] || '');

export const LINES = {
  1976: 'Two friends sell a circuit board without a case.', 1977: 'The Apple II arrives finished, in color, in plastic.', 1978: 'A disk drive makes the Apple II useful for work.', 1979: 'A visit to Xerox changes what a screen can be.',
  1980: 'The Apple III overheats and the company goes public.', 1981: 'IBM enters the market and Apple says welcome.', 1982: 'Printers and disks, and two secret projects upstairs.', 1983: 'Lisa brings the mouse to business for $9,995.',
  1984: 'Macintosh says hello.', 1985: 'The LaserWriter starts desktop publishing. Jobs leaves.', 1986: 'The Macintosh gets a fast port and a full keyboard.', 1987: 'Color, slots and a Macintosh that opens.', 1988: 'Faster Macs, a disc drive and a lawsuit.', 1989: 'The first Macintosh you can carry, if you are strong.',
  1990: 'Three cheaper Macs, the lowest under $1,000.', 1991: 'PowerBook moves the keyboard back. System 7 adds color.', 1992: 'A tiny notebook that docks into a desk.', 1993: 'Newton, Centris, Performa, and too many names.', 1994: 'The Macintosh changes its processor.', 1995: 'Other companies are licensed to build Macs.', 1996: 'Heavy losses, a new chief executive and a call to NeXT.', 1997: 'Steve Jobs returns.',
  1998: 'iMac, in Bondi Blue.', 1999: 'Five fruit colors and a notebook with a handle.', 2000: 'A cube, a new interface and a second try at the desktop.',
  2001: 'iPod, Mac OS X and the first two stores, in eight months.', 2002: 'The iMac grows a neck.', 2003: 'Aluminum notebooks and songs for 99 cents.', 2004: 'The computer disappears behind the screen.', 2005: 'A nano, a mini and a new processor.', 2006: 'Every Mac moves to Intel within the year.',
  2007: 'iPhone.', 2008: 'The App Store opens. A notebook comes out of an envelope.', 2009: 'Faster phones and glass-topped notebooks.', 2010: 'iPad, and a phone with a sharper screen than print.', 2011: 'Siri, iCloud and a farewell.', 2012: 'Lightning, Retina notebooks and a smaller iPad.',
  2013: 'iOS drops the leather. The Mac Pro becomes a cylinder.', 2014: 'Bigger phones, and a watch announced.', 2015: 'Watch, Pencil and a notebook with one port.', 2016: 'The headphone jack goes and AirPods arrive.', 2017: 'Apple Park opens. The Home button starts to vanish.', 2018: 'Face ID spreads to every new phone and to iPad.', 2019: 'Three cameras, a modular Mac and a designer’s exit.',
  2020: 'The Mac runs on Apple’s own chip.', 2021: 'Seven colors of iMac, and ports return to the notebook.', 2022: 'The iPod ends and the watch goes underwater.', 2023: 'A headset is shown and the iPhone takes USB-C.', 2024: 'Vision Pro ships. The thinnest iPad arrives.', 2025: 'Liquid Glass, and the thinnest iPhone.', 2026: 'Fifty years, a folding iPhone and a new chief executive.'
};
