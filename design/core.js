/* Playless redesign prototype, part 1: helpers, state, the card, the calculator and the scratch foil.
   Plain JS, no build. Nothing typed here is sent anywhere.
   Order: catalogue.js (packs, prices), shop.js (copy, rules), art.js (pictures), core.js, pages.js, checkout.js, app.js */
const X = window.X = {};
(() => {
'use strict';
/* ============ helpers ============ */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => Number(n).toLocaleString('en-US');
const rs = n => `<span class="rs">Rs.&nbsp;${num(n)}</span>`, rsT = n => `Rs. ${num(n)}`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const S = window.SHOP, ST = window.STORE, ETA = window.ETA, A = window.Art;
const wa = t => `https://wa.me/${ST.wa}?text=${encodeURIComponent(t)}`;
const waA = t => `href="${esc(wa(t))}" target="_blank" rel="noopener"`;
const IC = {
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16 16', cart: 'M3 4h2.5l2 11h10l2-8H6.5M9 20h.01M17 20h.01', orders: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  help: 'M4 5h16v11H11l-4 4v-4H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01', shop: 'M5 3h14v18H5zM5 14h14M10 6.500h4', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7',
  check: 'M5 12.500l4.500 4.500L19 7', x: 'M6 6l12 12M18 6 6 18', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
/* The scratch: a coin stroke that floods a primary button on hover. One path, used everywhere. */
const SCR = '<svg class="scr" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M-6 34 8-4 14 44 26-6 33 45 45-5 52 45 64-5 71 45 83-5 90 44 106 2"/></svg>';
const btn = (label, attr = '', cls = '') => { const tag = /\bhref=/.test(attr) ? 'a' : 'button'; return `<${tag} ${tag === 'button' ? 'type="button"' : ''} class="btn ${cls}" ${attr}>${cls.includes('ghost') ? '' : SCR}<span>${label}</span></${tag}>`; };

/* ============ state ============ */
const st = X.st = { cart: [], now: null, form: {}, order: null, promo: 0, cat: 'All',
  calc: { valorant: { r: 'turkey', need: '2475', have: '' }, robux: { r: '', need: '', have: '' } },
  acc: { q: '', region: '', rank: '', max: 50000, sort: 'feat', shown: 8 } };
const PK = {};
const packs = id => PK[id] = PK[id] || (window.PACKS[id] || []).map((p, i) => ({ i, pid: id, region: p[0], opt: p[1], pack: p[2], price: p[3], type: p[4], stock: p[5], offer: p[6] }));
const pk = l => l.acc ? null : packs(l.pid)[l.i];
const fromOf = id => S[id].from || Math.min(...packs(id).map(p => p.price));
const etaOf = p => p.type === 'activation' ? ETA.activation : p.stock ? ETA.stock : p.type === 'account' ? ETA.account : ETA.code;
const regName = (id, r) => ((S[id].regions || []).find(x => x[0] === r) || [])[1] || '';
const accounts = window.ACCOUNTS.map(a => ({ id: a[0], region: a[1], skins: a[2], rank: a[3], level: a[4], spent: a[5], unused: a[6], price: a[7], link: a[8] }));
const accRegion = r => r === 'turkey' ? 'Turkey' : 'EU / Pakistan';
const unitOf = p => { const m = p.pack.match(/\b(VP|Robux|USD|TL)\b/); return m ? m[1] : ''; };
function bigOf(p) {                                    // what gets printed large on a pack's card
  const t = p.pack; if (p.pid === 'gta-6') return /ultimate/i.test(t) ? 'VI+' : 'VI';
  let m = t.match(/^(\d+) USD/); if (m) return '$' + m[1];
  m = t.match(/^(\d+)/); if (m) return m[1];
  m = t.match(/· (\d+) (Month|Day)/); if (m) return m[1] + (m[2] === 'Day' ? 'd' : 'mo');
  return /prime/i.test(t) ? (p.region === 'turkey' ? '7250' : 'Prime') : /modern/i.test(t) ? 'MW4' : /dead/i.test(t) ? 'RDR2' : t;
}
const lineOf = l => {                                  // everything a cart or order row needs to say
  if (l.acc) { const a = accounts.find(x => x.id === l.acc); return { name: a.skins.join(' + '), sub: `Valorant account ${a.id}, ${accRegion(a.region)}`, price: a.price, pid: 'valorant-accounts', big: 'Skins', eta: ETA.listing, region: a.region, type: 'listing', unit: '' }; }
  const p = pk(l), s = S[l.pid], r = regName(l.pid, p.region), self = ['valorant', 'robux', 'gta-6'].includes(l.pid);
  return { name: (self ? '' : s.name + ', ') + p.pack.replace(' · ', ', ').replace('Month', 'month'),
    sub: [l.pid === 'valorant' ? 'Valorant Points' : '', r && (s.regionLabel && l.pid !== 'gta-6' ? r + ' accounts only' : l.pid === 'gta-6' ? r : r + ' region'), p.opt ? (p.opt === 'new-account' ? 'New account' : 'On your own account') : ''].filter(Boolean).join(', ') || s.sub,
    price: p.price, pid: l.pid, big: bigOf(p), eta: etaOf(p), region: p.region, type: p.type };
};
const items = () => st.now || st.cart;
const sum = ls => ls.reduce((t, l) => t + lineOf(l).price * l.q, 0);
const count = () => st.cart.reduce((t, l) => t + l.q, 0);
const seed = () => { st.cart = [{ pid: 'valorant', i: 2, q: 1 }, { pid: 'robux', i: 8, q: 1 }, { pid: 'psplus', i: 0, q: 1 }]; };

/* ============ the card ============ */
/* Artwork on top, then three zones always in this order: what it is, where it works, when it arrives (the foil). */
const face = (id, o = {}) => { const pic = A.picture(id, o.big); return `<span class="face ${pic ? 'has-pic' : ''} ${o.cls || ''}" style="${A.inkStyle(id)}">${A.pattern(id)}<span class="hole"></span>
  ${o.top === '' ? '' : `<span class="f-top"><b>Playless</b><span>${esc(o.top)}</span></span>`}${pic}<span class="f-id">${pic.includes('mark') ? '' : A.logo(id)}<span class="f-big"><span data-fit>${esc(o.big)}</span></span></span>
  ${o.sub ? `<span class="f-sub">${esc(o.sub)}</span>` : ''}${o.foil ? `<span class="foil ${o.live ? 'live' : ''} ${o.here ? '' : 'wait'}">${o.foil}</span>` : ''}</span>`; };
const art = (id, o) => `<span class="art" aria-hidden="true">${face(id, o)}</span>`;
const eta = e => `<span class="eta ${e === ETA.stock ? 'here' : ''}">${e.short}</span>`;
const crumbs = (label, href) => `<a class="back" href="${href}">${ic('back')}<span>${label}</span></a>`;
const note = (t, cls = '') => `<div class="note ${cls}">${t}</div>`;
const copyRow = (label, val, mono) => `<div class="copyrow"><span><small>${label}</small><b class="${mono ? 'mono' : ''}">${esc(val)}</b></span><button type="button" class="mini" data-copy="${esc(val)}" aria-label="Copy ${esc(label.toLowerCase())}">${ic('copy')}<span>Copy</span></button></div>`;
const steps = list => `<ol class="steps">${list.map(x => `<li>${x}</li>`).join('')}</ol>`;
const more = (q, a, open, cls = '') => `<details class="more ${cls}" ${open ? 'open' : ''}><summary>${q}</summary><div>${a}</div></details>`;
const fld = (k, label, o = {}) => `<div class="fld"><label for="f-${k}">${label}</label><input id="f-${k}" data-form="${k}" value="${esc(st.form[k] || '')}" ${o.attr || ''} aria-describedby="e-${k}">${o.hint ? `<small>${o.hint}</small>` : ''}<em id="e-${k}" role="alert"></em></div>`;

/* ============ calculator ============ */
/* Cheapest mix of codes covering `want`, plus the mix with the fewest codes when that differs. */
function solve(pid, region, want) {
  const ps = packs(pid).filter(p => p.type === 'code' && (!region || p.region === region)).map(p => ({ ...p, n: parseInt(p.pack) }));
  const U = 5, N = Math.ceil(want / U), K = ST.max, INF = 1e12, pick = [], ends = [];
  let prev = new Float64Array(N + 1).fill(INF); prev[0] = 0;
  for (let k = 0; k < K; k++) {
    const cur = new Float64Array(N + 1).fill(INF), from = new Int16Array(N + 1).fill(-1);
    for (let v = 1; v <= N; v++) for (let j = 0; j < ps.length; j++) { const c = prev[Math.max(0, v - ps[j].n / U)] + ps[j].price; if (c < cur[v]) { cur[v] = c; from[v] = j; } }
    pick.push(from); ends.push(cur[N]); prev = cur;
  }
  const build = k => { let v = N, n = 0, tot = 0, cost = 0; const out = new Map(); for (let i = k; i >= 0; i--) { const j = pick[i][v]; out.set(j, (out.get(j) || 0) + 1); n++; tot += ps[j].n; cost += ps[j].price; v = Math.max(0, v - ps[j].n / U); } return { mix: [...out].map(([j, q]) => ({ p: ps[j], q })).sort((a, b) => b.p.n - a.p.n), tot, cost, codes: n }; };
  const best = Math.min(...ends); if (best >= INF) return null;
  const main = build(ends.indexOf(best)), few = build(ends.findIndex(x => x < INF));
  return { main, few: few.codes < main.codes ? few : null };
}
const PRE = { valorant: [1275, 1775, 2175, 2475, 4350, 5350], robux: [400, 800, 1700] };
const mixRow = (r, pid, title) => `<div class="mix"><div class="mix-h"><b>${title}</b><span>${r.codes} code${r.codes > 1 ? 's' : ''}</span></div><div class="mix-c">${r.mix.map(m => `<span class="chipcard" style="${A.inkStyle(pid)}">${A.pattern(pid)}${A.logo(pid)}<b>${num(m.p.n)}</b>${m.q > 1 ? `<i>× ${m.q}</i>` : ''}</span>`).join('')}</div>
  <div class="mix-f"><span class="price">${rs(r.cost)}</span>${btn('Add to cart', `data-addmix="${r.mix.map(m => m.p.i + 'x' + m.q).join(',')}" data-pid="${pid}"`, 'sm')}</div></div>`;
function calcOut(pid) {
  const c = st.calc[pid], u = S[pid].unit, want = (+c.need || 0) - (+c.have || 0);
  if (!+c.need) return '<p class="calc-empty">Type an amount, or tap a common one. We find the cheapest mix of codes.</p>';
  if (want <= 0) return '<p class="calc-empty">You already have enough. Nothing to buy.</p>';
  const r = solve(pid, c.r, want); if (!r) return `<p class="calc-empty">That needs more than ${ST.max} codes. <a ${waA('Hi, I need ' + c.need + ' ' + u)}>Ask us on WhatsApp</a> for one price.</p>`;
  const left = r.main.tot - want;
  return `<p class="calc-sum">You get <b>${num(r.main.tot)} ${u}</b>${left ? `, ${num(left)} more than you need.` : '. Exactly what you need.'}</p>${mixRow(r.main, pid, 'Cheapest')}${r.few ? mixRow(r.few, pid, `Fewer codes, ${rsT(r.few.cost - r.main.cost)} more`) : ''}`;
}
const calc = (pid, big) => { const c = st.calc[pid], s = S[pid]; return `<div class="calc" data-calc="${pid}"><div class="calc-in">
  ${s.regions && big ? `<div class="seg" role="group" aria-label="Region of your account">${s.regions.map(r => `<button type="button" data-calcr="${r[0]}" aria-pressed="${c.r === r[0]}">${r[1]}</button>`).join('')}</div>` : ''}
  <label class="calc-need"><span>I need</span><span class="calc-box"><input inputmode="numeric" maxlength="5" data-c="need" value="${c.need}" placeholder="0" aria-label="${s.unit} you need"><i>${s.unit}</i></span></label>
  <div class="chips" role="group" aria-label="Common amounts">${PRE[pid].map(n => `<button type="button" class="chip" data-need="${n}" aria-pressed="${+c.need === n}">${num(n)}</button>`).join('')}</div>
  <label class="calc-have"><span>I already have</span><input inputmode="numeric" maxlength="5" data-c="have" value="${c.have}" placeholder="0" aria-label="${s.unit} you already have"><i>${s.unit}</i></label></div>
  <div class="calc-out" aria-live="polite">${calcOut(pid)}</div></div>`; };

/* ============ scratch foil ============ */
/* The real content sits underneath as text. The canvas only covers it, and the button does the same job for keyboards. */
const scratch = (inner, hint, label) => `<div class="scratch" data-hint="${esc(hint)}"><div class="under" inert>${inner}</div><canvas aria-hidden="true"></canvas><button type="button" class="reveal">${label}</button></div>`;
function foilPaint(el) {
  const c = $('canvas', el), d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (!w) return;
  c.width = w * d; c.height = h * d; const g = c.getContext('2d', { willReadFrequently: true }); g.scale(d, d);
  const l = g.createLinearGradient(0, 0, w, h * .6); [[0, '#9DA9A9'], [.22, '#CBD4D3'], [.4, '#AAB5B5'], [.58, '#E6ECEA'], [.74, '#B1BCBC'], [1, '#97A3A4']].forEach(s => l.addColorStop(...s));
  g.fillStyle = l; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(16,33,31,.12)'; g.beginPath(); for (let x = -h; x < w; x += 5) { g.moveTo(x, h); g.lineTo(x + h, 0); } g.stroke();
  g.fillStyle = '#10211F'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${Math.max(14, Math.min(19, w / 15))}px Anybody`; g.fillText(el.dataset.hint, w / 2, h / 2);
}
function wireScratch(root) {
  $$('.scratch', root).forEach(el => {
    const c = $('canvas', el), b = $('.reveal', el), under = $('.under', el); let last = null, n = 0;
    foilPaint(el);
    const done = focus => { if (el.classList.contains('done')) return; el.classList.add('done'); under.inert = false; b.hidden = true; if (focus) { under.tabIndex = -1; under.focus({ preventScroll: true }); } };
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.clientWidth / r.width, (e.clientY - r.top) * c.clientHeight / r.height]; };
    const test = () => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0, t = 0; for (let i = 3; i < d.length; i += 164) { t++; if (d[i] < 90) k++; } if (k / t > .44) done(); };
    const rub = e => { const p = at(e), g = c.getContext('2d'); g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const o = (i - 2) * 5; g.lineWidth = 6 + Math.random() * 9; g.beginPath(); g.moveTo(last[0] + o * .5, last[1] + o); g.lineTo(p[0] + o * .5 + Math.random() * 3, p[1] + o); g.stroke(); }
      last = p; el.dataset.begun = 1; if (++n % 3 === 0) crumb(e.clientX, e.clientY); if (n % 14 === 0) test(); };
    c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); last = at(e); rub(e); });
    c.addEventListener('pointermove', e => { if (last) rub(e); });
    ['pointerup', 'pointercancel'].forEach(t => c.addEventListener(t, () => { if (last) test(); last = null; }));
    b.addEventListener('click', () => done(true));
  });
}
function crumb(x, y) { if (calm()) return; const s = document.createElement('i'); s.className = 'crumb'; s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.append(s);
  s.animate([{ transform: 'translate(-50%,-50%) rotate(0)' }, { transform: `translate(${(Math.random() - .5) * 70}px, ${60 + Math.random() * 90}px) rotate(${Math.random() * 400}deg)`, opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.3,.1,.7,1)' }).onfinish = () => s.remove(); }

/* ============ width-fitted numbers ============ */
/* The type's width axis does the fitting: every number is stretched or squeezed until it fills its card. */
const EM = new Map(); let probe;
function em(t) {
  if (!EM.has(t)) { probe = probe || Object.assign(document.body.appendChild(document.createElement('span')), { className: 'probe', ariaHidden: 'true' }); probe.textContent = t; EM.set(t, [50, 100, 150].map(w => { probe.style.fontVariationSettings = `"wdth" ${w}`; return probe.getBoundingClientRect().width / 100; })); probe.textContent = ''; }
  return EM.get(t);
}
function fit(root = document) {
  const jobs = $$('[data-fit]', root).map(e => [e, e.parentElement.clientWidth, e.parentElement.clientHeight, em(e.textContent)]);
  jobs.forEach(([e, w, h, m]) => { if (!w) return; const fs = Math.min(h / (/[a-z]/.test(e.textContent) ? .9 : .76), w / m[0] * .98), need = w * .98 / fs;
    const a = need >= m[1] ? 100 + 50 * Math.min(1, (need - m[1]) / (m[2] - m[1])) : 50 + 50 * Math.max(0, (need - m[0]) / (m[1] - m[0]));
    e.style.fontSize = fs.toFixed(1) + 'px'; e.style.fontVariationSettings = `"wdth" ${a.toFixed(1)}`; });
}
const refont = () => { EM.clear(); fit(); $$('.scratch:not(.done)').forEach(x => { if (!x.dataset.begun) foilPaint(x); }); };

Object.assign(X, { $, $$, esc, num, rs, rsT, calm, S, ST, ETA, A, wa, waA, ic, btn, SCR, packs, pk, fromOf, etaOf, regName, accounts, accRegion, unitOf, bigOf, lineOf, items, sum, count, seed, face, art, eta, crumbs, note, copyRow, steps, more, fld, calc, calcOut, scratch, wireScratch, foilPaint, crumb, fit, refont, P: {} });
})();
