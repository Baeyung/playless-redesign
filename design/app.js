/* Playless redesign prototype, part 4: header, footer, router and events. */
(() => {
'use strict';
const { $, $$, esc, rs, rsT, calm, S, ST, A, st, waA, ic, btn, packs, pk, lineOf, items, count, calcOut, wireScratch, foilPaint, crumb, fit, refont, P } = X;

/* ============ header, tabs, footer ============ */
const NAV = [['Games', '#/shop/games'], ['Top-ups', '#/shop/top-ups'], ['Subscriptions', '#/shop/subscriptions'], ['Accounts', '#/shop/accounts'], ['Offers', '#/home?offers=1']];
const TABS = [['home', 'Shop', 'shop', ['home', 'p', 'brand', 'shop', 'accounts', 'account']], ['search', 'Search', 'search', ['search']], ['cart', 'Cart', 'cart', ['cart', 'checkout']], ['orders', 'Orders', 'orders', ['orders', 'order']], ['help', 'Help', 'help', ['help', 'about', 'legal']]];
const word = 'P<i>L</i>AYLESS';
function header() {
  $('#top').innerHTML = `<div class="wrap"><a class="logo" href="#/home" aria-label="Playless, home"><img src="brand/mark.svg" width="34" height="34" alt=""><span aria-hidden="true">${word}</span></a>
    <nav aria-label="Main">${NAV.map(([t, h]) => `<a href="${h}"><span>${t}</span></a>`).join('')}</nav><div class="hs">${ic('search')}<input type="search" id="q1" placeholder="Search" aria-label="Search the store"></div>
    <a class="tool" href="#/orders" aria-label="My orders">${ic('orders')}<span>Orders</span></a><a class="tool" id="tcart" href="#/cart"></a><a class="tool" href="#/help" aria-label="Help">${ic('help')}<span>Help</span></a></div>`;
}
function chrome(r, path) {
  const n = count(), bdg = n ? `<b class="bdg">${n}</b>` : '';
  $$('#top nav a').forEach(a => a.getAttribute('href') === '#/' + path ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#tcart').innerHTML = `${ic('cart')}<span>Cart</span> ${bdg}`; $('#tcart').setAttribute('aria-label', n ? `Cart ${n} item${n === 1 ? '' : 's'}` : 'Cart, empty');
  if (r !== 'search') $('#q1').value = ''; else if (document.activeElement !== $('#q1')) $('#q1').value = parse().q.q || '';
  $('#tabs').innerHTML = TABS.map(([h, t, i, on]) => `<a href="#/${h}" ${on.includes(r) ? 'aria-current="page"' : ''}><span class="ti">${ic(i)}${h === 'cart' ? bdg : ''}</span>${t}</a>`).join('');
  const o = st.order, due = o && o.open && ['pay', 'checking', 'notfound', 'wrong'].includes(o.state) && r !== 'order' && r !== 'checkout';
  $('#bar').innerHTML = due ? `<a href="#/order/pay"><span>${rsT(o.pay)} to pay, <b data-timer>--:--</b> left</span><u>Pay now</u></a>` : '';
  const quiet = r === 'checkout' || r === 'order'; document.body.classList.toggle('quiet', quiet); document.body.classList.toggle('has-buybar', !!$('.buybar'));
  const key = quiet ? 'q' : 'f'; if ($('#foot').dataset.k === key) return; $('#foot').dataset.k = key;
  $('#foot').innerHTML = quiet ? `<div class="wrap fq">Stuck? WhatsApp <a ${waA('Hi, I need help with my order.')}>${ST.waShow}</a>, ${ST.hours}</div>` : `<div class="wrap"><div class="f-g"><p>Codes, subscriptions and accounts for players in Pakistan. Run by ${ST.owner}.</p><nav aria-label="Store"><a href="#/orders">My orders</a><a href="#/request">Ask for a price</a><a href="#/middleman">Middleman</a><a href="#/help">Help</a></nav><nav aria-label="Policies"><a href="#/about">About</a><a href="#/legal/terms">Terms</a><a href="#/legal/privacy">Privacy</a><a href="#/legal/refunds">Refunds</a></nav><p>WhatsApp<br><a class="mono" ${waA('Hi!')}>${ST.waShow}</a><br>${ST.hours}, every day</p></div>
    <button type="button" class="mega" aria-pressed="false" aria-label="Playless. Rub the L off the name"><span aria-hidden="true">${word}</span></button><p class="tiny">Not affiliated with Riot Games, Sony, Microsoft, Nintendo, Rockstar Games, Valve, Roblox or ExitLag.</p></div>`;
}

/* ============ router ============ */
let cur = '', auto;
function parse() {
  const [p, s = ''] = location.hash.replace(/^#\/?/, '').split('?'), q = {}, dec = v => { try { return decodeURIComponent(v); } catch { return v; } };
  s.split('&').filter(Boolean).forEach(x => { const [k, v = ''] = x.split('='); q[k] = dec(v); });
  const path = p || 'home', [r, a = ''] = path.split('/'); return { path, r, a: dec(a), q };
}
const TITLE = { home: 'Game codes, subscriptions and accounts in rupees' };
function render() {
  const { path, r, a, q } = parse(), same = cur === path, html = (Object.hasOwn(P, r) ? P[r] : P.lost)(a, q);
  const put = () => {
    $('#main').innerHTML = html; chrome(r, path); fit(); wireScratch($('#main')); tick();
    const h = $('#main h1'); document.title = `${TITLE[r] || (h ? h.textContent : 'Playless')} · Playless`;
    if (!same) { scrollTo(0, 0); if (cur && document.activeElement !== $('#q1')) $('#main').focus({ preventScroll: true }); }
    if (q.calc && $('#calc')) $('#calc').scrollIntoView({ block: 'center' }); if (q.offers) $('#offers').scrollIntoView();
    cur = path;
  };
  clearTimeout(auto); if (path === 'order/checking' && !q.demo) auto = setTimeout(() => { location.hash = '#/order/delivered'; }, 6000);   // demo: payment "arrives"
  if (document.startViewTransition && !calm() && cur && !same && r !== 'search') document.startViewTransition(put); else put();
}
const go = h => { if (location.hash === h) render(); else location.hash = h; };
const refresh = () => chrome(parse().r, parse().path);
function tick() { const o = st.order; if (!o) return; const l = Math.max(0, o.end - Date.now()); $$('[data-timer]').forEach(e => e.textContent = `${Math.floor(l / 6e4)}:${String(Math.floor(l / 1e3) % 60).padStart(2, '0')}`); }
setInterval(tick, 1000);

/* ============ actions ============ */
let tt; const toast = t => { const e = $('#toast'); e.innerHTML = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3200); };
const dialog = html => { const d = $('#dlg'); d.innerHTML = `<button type="button" class="dx" data-close aria-label="Close">${ic('x')}</button>${html}`; d.showModal(); };
function add(pid, i, q = 1) {
  if (count() + q > ST.max) return toast(`An order holds ${ST.max} items.`), false;
  if (packs(pid)[i].type === 'activation' && st.cart.some(l => pk(l).type === 'activation')) return toast('One “my own account” item per order. Check out first.'), false;
  const l = st.cart.find(x => x.pid === pid && x.i === i); if (l) l.q += q; else st.cart.push({ pid, i, q }); return true;
}
const TYPO = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'hotmial.com': 'hotmail.com', 'yaho.com': 'yahoo.com', 'outlok.com': 'outlook.com' };
function check(k) {
  const v = (st.form[k] || '').trim(), e = $('#e-' + k), f = $('#f-' + k); if (!e) return true; let m = '';
  if (k === 'name' && v.replace(/[^a-z]/gi, '').length < 3) m = 'Enter the full name on the account you pay from.';
  if (k === 'last4' && !/^\d{4}$/.test(v)) m = 'Enter the last 4 digits.';
  if (k === 'wa' && !/^(\+?92|0)3\d{9}$/.test(v.replace(/[\s-]/g, ''))) m = 'Enter a Pakistani mobile number, like 0300 1234567.';
  if (k === 'email') { const [u, d] = v.split('@'); if (!/^\S+@\S+\.\S{2,}$/.test(v)) m = 'Enter a full email address.'; else if (TYPO[d]) { const fix = esc(u + '@' + TYPO[d]); e.innerHTML = `Did you mean <button type="button" class="linkb" data-fixmail="${fix}">${fix}</button>?`; f.setAttribute('aria-invalid', 'true'); return false; } }
  e.textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m;
}
const checkAll = ks => { const bad = ks.filter(k => !check(k)); if (bad.length) $('#f-' + bad[0]).focus(); return !bad.length; };
function copy(t) { const s = $('span', t), o = s.dataset.o || s.textContent; s.dataset.o = o; const ok = () => { s.textContent = 'Copied'; setTimeout(() => s.textContent = o, 1400); }; if (navigator.clipboard) navigator.clipboard.writeText(t.dataset.copy).then(ok, ok); else ok(); }
function recalc(b, c) { $$('[data-need]', b).forEach(x => x.setAttribute('aria-pressed', x.dataset.need === String(c.need))); $$('[data-calcr]', b).forEach(x => x.setAttribute('aria-pressed', x.dataset.calcr === c.r)); $('.calc-out', b).innerHTML = calcOut(b.dataset.calc); }
function game(el) {
  let n = 0; const t0 = performance.now(), dot = () => { el.innerHTML = `<i style="left:${8 + Math.random() * 80}%;top:${12 + Math.random() * 70}%"></i>`; }; el.removeAttribute('data-game'); dot();
  el.onclick = e => { if (e.target.tagName !== 'I' && e.detail) return; crumb(e.clientX, e.clientY); if (++n < 15) return dot(); const ms = Math.round((performance.now() - t0) / 15); el.onclick = null; el.innerHTML = `<span>${ms} ms a dot. Again?</span>`; el.nextElementSibling.textContent = ms < 450 ? 'Duelist hands.' : ms < 700 ? 'Solid. Go again.' : 'Blame the ping.'; setTimeout(() => { el.dataset.game = ''; }, 250); };
}
const ACT = {
  close: () => $('#dlg').close(),
  cat: (t, v) => { st.cat = v; const y = scrollY; render(); scrollTo(0, y); $(`[data-cat="${v}"]`).focus({ preventScroll: true }); },
  copy,
  add: t => { const i = +t.dataset.add, id = t.dataset.pid; if (add(id, i)) { refresh(); toast(`${esc(lineOf({ pid: id, i }).name)} is in your cart. <a href="#/cart">Open cart</a>`); } },
  buy: t => { st.now = [{ pid: t.dataset.pid, i: +t.dataset.buy, q: 1 }]; go('#/checkout/payer'); },
  buyacc: (t, v) => { st.now = [{ acc: v, q: 1 }]; go('#/checkout/payer'); },
  addmix: (t, v) => { const m = v.split(',').map(x => x.split('x').map(Number)); if (count() + m.reduce((a, x) => a + x[1], 0) > ST.max) return toast(`An order holds ${ST.max} items.`); m.forEach(([i, q]) => add(t.dataset.pid, i, q)); refresh(); toast('The mix is in your cart. <a href="#/cart">Open cart</a>'); },
  need: (t, v) => { const b = t.closest('[data-calc]'), c = st.calc[b.dataset.calc]; c.need = v; $('[data-c=need]', b).value = v; recalc(b, c); },
  calcr: (t, v) => { const b = t.closest('[data-calc]'), c = st.calc[b.dataset.calc]; c.r = v; recalc(b, c); },
  q: (t, v) => { const [i, n] = v.split(':').map(Number); if (n > 0 && count() >= ST.max) return toast(`An order holds ${ST.max} items.`); st.cart[i].q += n; if (st.cart[i].q < 1) st.cart.splice(i, 1); render(); const b = $(`[data-q="${v}"]`); b && b.focus(); },
  rm: (t, v) => { const [x] = st.cart.splice(+v, 1); render(); toast(`Removed ${esc(lineOf(x).name)}.`); },
  app: (t, v) => { st.form.app = v; render(); $(`[data-app=${v}]`).focus(); },
  guide: () => dialog(X.guide()),
  next: (t, v) => { const f = t.closest('form'); if (f.dataset.step === 'payer' && !st.form.app) return toast('Choose the app or bank you will pay with.'); if (checkAll($$('[data-form]', f).map(x => x.dataset.form))) go('#/checkout/' + v); },
  fixmail: (t, v) => { st.form.email = v; $('#f-email').value = v; check('email'); },
  promo: () => { const v = (st.form.promo || '').trim(); if (!v) { $('#promomsg').textContent = 'Type a code first.'; return; } st.promo = 100; render(); toast('Sample discount of Rs. 100 applied.'); },
  place: () => { const open = $$('[data-reg]').find(x => !x.checked); if (open) { $('#regerr').textContent = 'Tick the box once you have checked your region.'; return open.focus(); } if (!st.form.name || !st.form.last4) return go('#/checkout/payer'); if (!st.form.wa || !st.form.email) return go('#/checkout/contact'); X.mkOrder(); if (!st.now) st.cart = []; st.now = null; st.promo = 0; go('#/order/pay'); },
  qr: () => dialog(`<h2 id="dlg-t">Scan with your bank or wallet app</h2><div class="bigqr">${A.sampleQR()}</div><p>The code does not include the amount. Type ${rs(st.order.pay)} yourself.</p>${btn('Save to my phone', 'data-toast="Sample only. The live site saves the image."', 'ghost')}`),
  toast: (t, v) => { $('#dlg').close(); toast(v); },
  cancel: () => dialog(`<h2 id="dlg-t">Cancel this order?</h2><p>Only cancel if you haven’t sent any money. If you already paid, wait here or send us the receipt on WhatsApp.</p><div class="buy-b">${btn('Keep the order', 'data-close')}${btn('Cancel order', 'data-cancelyes', 'ghost')}</div>`),
  cancelyes: () => { $('#dlg').close(); st.order = null; go('#/cancelled'); },
  accmore: () => { const n = st.acc.shown; st.acc.shown += 8; $('#acclist').innerHTML = X.accList(); const x = $$('.acc')[n]; x && x.focus({ preventScroll: true }); },
  accreset: () => { Object.assign(st.acc, { q: '', region: '', rank: '', max: 50000, sort: 'feat', shown: 8 }); render(); },
  sendlink: () => { if (checkAll(['email'])) go('#/orders/sent'); },
  sendreq: () => { if (checkAll(['wa', 'email'])) go('#/request/sent'); },
  swap: () => { const l = items().find(l => !l.acc && pk(l).type === 'activation'), p = pk(l), opts = packs(l.pid).filter(x => x.opt === 'new-account' && x.region === p.region), n = opts.find(x => x.pack === p.pack) || opts[0]; l.i = n.i; toast('Switched to a new account. No password needed.'); go('#/checkout/confirm'); },
  game
};
document.addEventListener('click', e => {
  const t = e.target.closest('button,a'); if (e.target.id === 'dlg') return e.target.close(); if (!t) return;
  if (t.matches('.skip')) { e.preventDefault(); $('#main').focus(); return; }
  if (t.matches('.mega')) { const on = t.classList.toggle('rub'); t.setAttribute('aria-pressed', on); return; }
  const k = Object.keys(t.dataset).find(k => ACT[k]); if (k) ACT[k](t, t.dataset[k]);
  else if (t.matches('#toast a')) $('#toast').classList.remove('on');
});
document.addEventListener('submit', e => { e.preventDefault(); const b = $('[data-next],[data-place],[data-sendlink],[data-sendreq]', e.target); b && b.click(); });
const runSearch = v => { history.replaceState(null, '', '#/search?q=' + encodeURIComponent(v)); $('#sout').innerHTML = X.searchOut(v); fit($('#sout')); };
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.form) { if (d.form === 'last4') { const v = t.value.replace(/\D/g, ''); t.value = v.slice(-4); if (v.length > 5) toast('Kept the last 4 digits.'); } st.form[d.form] = t.value; if (t.getAttribute('aria-invalid')) check(d.form); }
  else if (d.c) { const b = t.closest('[data-calc]'), c = st.calc[b.dataset.calc]; t.value = t.value.replace(/\D/g, ''); c[d.c] = t.value; recalc(b, c); }
  else if (d.acc) { st.acc[d.acc] = d.acc === 'max' ? +t.value : t.value; st.acc.shown = 8; $('#acclist').innerHTML = X.accList(); if (d.acc === 'max') $('#maxv').textContent = rsT(t.value); }
  else if (t.id === 'q2') runSearch(t.value);
  else if (t.id === 'q1') { if (parse().r === 'search') runSearch(t.value); else { history.pushState(null, '', '#/search?q=' + encodeURIComponent(t.value)); render(); } }
});
document.addEventListener('focusout', e => { const k = e.target.dataset && e.target.dataset.form; if (k && k !== 'promo' && e.target.value && !(e.relatedTarget && e.relatedTarget.closest('.btn'))) check(k); });
/* The light on the foil follows the pointer. */
if (matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', e => { if (!calm()) document.documentElement.style.setProperty('--mx', (e.clientX / innerWidth).toFixed(2)); }, { passive: true });

$('#sprite').innerHTML = A.sprite(); header();
addEventListener('hashchange', render);
let rw = innerWidth; addEventListener('resize', () => { if (rw === innerWidth) return; rw = innerWidth; fit(); $$('.scratch:not(.done)').forEach(x => { if (!x.dataset.begun) foilPaint(x); }); });
Promise.all([document.fonts.load('800 100px Anybody'), document.fonts.load('500 16px "Plex Mono"')]).then(refont);
render();
})();
