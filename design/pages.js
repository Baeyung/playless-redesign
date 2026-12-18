/* Playless redesign prototype, part 2: shop pages (home, category, brand, product, accounts, search, help, policies). */
(() => {
'use strict';
const { $, esc, num, rs, rsT, S, ST, ETA, A, st, waA, ic, btn, packs, fromOf, etaOf, regName, accounts, accRegion, unitOf, bigOf, face, art, eta, crumbs, note, steps, more, fld, calc, scratch, P } = X;
const B = window.BRANDS, CATS = window.CATS;

/* ============ the rack ============ */
const link = id => S[id].route || `#/p/${id}`;
const stub = (name, sub, price) => `<span class="stub"><b>${name}</b><small>${sub}</small><span class="price">${price}</span></span>`;
const one = id => `<a class="item" href="${link(id)}">${art(id, { big: S[id].glyph, top: S[id].short })}${stub(S[id].name, S[id].sub, 'from ' + rs(fromOf(id)))}</a>`;
const duo = k => { const b = B[k], [x, y] = b.of; return `<a class="item duo" href="#/brand/${k}"><span class="art fan" aria-hidden="true">${face(y, { big: S[y].glyph, top: S[y].short })}${face(x, { big: S[x].glyph, top: S[x].short })}</span>${stub(b.name, `${S[x].short} and ${S[y].short.toLowerCase()}`, 'from ' + rs(Math.min(fromOf(x), fromOf(y))))}</a>`; };
const askCard = () => `<a class="item" href="#/request">${art('request', { big: '?', top: 'Any game' })}${stub('Another game?', 'We can get almost any title', 'Ask for a price')}</a>`;
const midCard = () => `<a class="item" href="#/middleman">${art('middleman', { big: 'Deal', top: 'Middleman' })}${stub('Middleman service', 'Safe account trades', 'How it works')}</a>`;
const row = (href, id, big, name, sub, small, price) => `<a class="row" href="${href}">${art(id, { big, top: '' })}<span class="row-t"><b>${name}</b><small>${sub}</small></span><span class="row-p"><small>${small}</small>${price}</span>${ic('next')}</a>`;
const prodRow = id => row(link(id), id, S[id].glyph, S[id].name, S[id].sub, 'from', rs(fromOf(id)));

P.home = () => {
  const list = { All: [duo('valorant'), duo('playstation'), duo('xbox'), one('robux'), one('steam-wallet'), one('exitlag'), midCard(), askCard()], Games: [one('gta-6'), one('xbox-games'), askCard()] };
  ['Top-ups', 'Subscriptions', 'Accounts'].forEach(c => list[c] = Object.keys(S).filter(k => S[k].cat === c).map(one).concat(c === 'Accounts' ? [midCard()] : []));
  const offers = [['valorant', 'Prime Collection', '4325 + 2925 VP, Turkey', 'turkey'], ['valorant', 'Prime Collection', 'Valorant Points, EU / Pakistan', 'eu-pakistan'], ['psn-wallet', 'COD: Modern Warfare 4', 'PSN wallet codes, USA', 'usa']].map(([id, n, sub, r]) => { const p = packs(id).find(x => x.offer && x.region === r);
    return `<a class="ticket" href="#/p/${id}?r=${r}&k=${p.i}">${A.picture(id, bigOf(p))}<span class="tk-l" aria-hidden="true">${A.logo(id)}</span><span class="tk-t"><b>${n}</b><small>${sub}</small><span class="price">${rs(p.price)}</span></span></a>`; });
  const how = [['Order', 'Your name, the last 4 digits of the account you pay from, WhatsApp and email. No sign-up.'], ['Pay', `We show one exact amount. Send it by bank, Raast or wallet app within ${ST.mins} minutes.`], ['We confirm', 'The page updates by itself, usually 1 to 3 minutes after you pay. First order? We check it by hand.'], ['Scratch', 'Your code or login shows on the page and lands in your email.']];
  return `<div class="hero"><div class="hero-t"><h1><span>Play more.</span> <span>Pay less.</span></h1><p class="hero-p">Game codes, subscriptions and accounts, priced in rupees. Pay from Easypaisa, JazzCash or any bank app.</p>
      <div class="hero-s only-d"><p>Every order ends with one of these. Try it.</p>${scratch('<span class="mono code">SMPL-CODE-0000</span><small>Just a sample. Yours looks like this after you pay.</small>', 'Scratch here', 'Reveal the sample code')}</div></div>
    <section class="launch" aria-labelledby="h-l">${A.picture('gta-6', 'VI')}<span class="launch-c" aria-hidden="true">${face('gta-6', { big: 'VI', top: 'PlayStation and Xbox' })}</span><div class="launch-t"><h2 id="h-l">GTA VI is out</h2><p>Standard and Ultimate, from ${rs(fromOf('gta-6'))}</p>${btn('Choose your edition', 'href="#/p/gta-6"')}</div></section></div>
  <section class="sec rack-sec" aria-labelledby="h-shop"><div class="sec-h"><h2 id="h-shop">The rack</h2><div class="chips" role="group" aria-label="Category">${['All', ...CATS].map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${st.cat === c}">${c}</button>`).join('')}</div></div><div class="rack">${list[st.cat].join('')}</div></section>
  <section class="calc-sec" aria-labelledby="h-calc"><div class="wrap"><div class="calc-h"><h2 id="h-calc">Need an exact amount?</h2><p>Type what the skin costs. We work out the cheapest codes to get there. <a href="#/p/robux?calc=1">Buying Robux?</a></p></div>${calc('valorant', 1)}</div></section>
  <section class="sec" id="offers" aria-labelledby="h-off"><h2 id="h-off">On offer now</h2><div class="tickets">${offers.join('')}</div></section>
  <section class="sec how" aria-labelledby="h-how"><h2 id="h-how">What happens after you tap buy</h2><ol class="how-l">${how.map(([h, t], i) => `<li><span class="how-f" aria-hidden="true"><i style="--r:${[4, 36, 70, 100][i]}%"></i></span><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol></section>
  <section class="sec who"><div><h2>Who you are paying</h2><p>Playless is run by ${ST.owner}. Payments go to a personal bank account in that name, so that is the name your app will show.</p><p>We answer on WhatsApp ${ST.hours}, every day.</p><p class="links"><a href="#/about">About the store</a><a href="${ST.daraz}" rel="noopener" target="_blank">See us on Daraz</a></p></div>
    <div><h2>Before you buy</h2><ul class="rules"><li>Pay from your own account. Someone else’s account slows the check down.</li><li>Send the exact amount, within the time shown.</li><li>Code not working? Send a screen recording within 24 hours and we replace it.</li><li>Delivered codes, accounts and activations can’t be refunded.</li></ul></div></section>`;
};

P.shop = c => {
  const t = CATS.find(x => x.toLowerCase() === c); if (!t) return P.lost();
  const line = { Games: 'Full games for PlayStation and Xbox. Missing one? Ask us.', 'Top-ups': 'Codes that add money or points. Check the region before you buy.', Subscriptions: 'Monthly and yearly plans, on a new account or your own.', Accounts: 'Ready accounts, each one sold once.' }[t];
  return `<div class="page"><div class="page-h"><h1>${t}</h1><p>${line}</p></div><div class="rows">${Object.keys(S).filter(k => S[k].cat === t).map(prodRow).join('')}
    ${t === 'Games' ? row('#/request', 'request', '?', 'Another game', 'Tell us the title, we send a price', 'price', 'On request') : ''}${t === 'Accounts' ? row('#/middleman', 'middleman', 'Deal', 'Trading with someone else?', 'We hold the money until both sides are happy', 'middleman', 'How it works') : ''}</div></div>`;
};
P.brand = k => {
  const b = B[k]; if (!b) return P.lost();
  return `<div class="page"><div class="page-h"><h1>${b.name}</h1><p>${b.line}</p></div><div class="pairs">${b.of.map(id => `<a class="bigpick" href="${link(id)}" style="${A.inkStyle(id)}">${A.pattern(id)}${A.picture(id, S[id].glyph)}<span class="bp-b" aria-hidden="true">${A.picture(id, S[id].glyph).includes('mark') ? '' : A.logo(id)}<span class="bp-g"><span data-fit>${S[id].glyph}</span></span></span><span class="bp-t"><b>${S[id].name}</b><small>${S[id].sub}. ${id === 'valorant-accounts' ? accounts.length + ' accounts' : packs(id).length + ' packs'}</small><span class="price">from ${rs(fromOf(id))}</span></span></a>`).join('')}</div></div>`;
};

/* ============ product ============ */
const url = X.url = (id, q) => { const s = Object.entries(q).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&'); return `#/p/${id}${s ? '?' + s : ''}`; };
const packUrl = p => url(p.pid, { r: S[p.pid].regionLabel ? p.region : '', o: p.opt, k: p.i });
function packList(id, list, q) {
  const s = S[id], per = p => p.price / parseInt(p.pack), isNum = p => /^\d/.test(p.pack) && unitOf(p);
  const on = p => `aria-current="${q.k !== undefined && +q.k === p.i}"`;
  if (s.plans) {
    const groups = new Map(); list.forEach(p => { const [g, t] = p.pack.split(' · '); groups.has(g) || groups.set(g, []); groups.get(g).push([p, t]); });
    const picked = q.k ? packs(id)[+q.k].pack.split(' · ')[0] : '', cur = [q.plan, picked].find(x => groups.has(x)) || [...groups.keys()][0];
    return `<nav class="seg plan" aria-label="Plan">${[...groups.keys()].map(n => `<a href="${url(id, { o: q.o, plan: n })}" ${n === cur ? 'aria-current="true"' : ''}>${n.replace(' Game Pass', '')}</a>`).join('')}</nav><div class="plist">${groups.get(cur).map(([p, t]) => { const m = /^(\d+) Months?$/.exec(t); return `<a class="prow" href="${packUrl(p)}" ${on(p)}><span class="dot"></span><span class="pr-t"><b>${t.replace('Month', 'month').replace('Day', 'day')}</b>${m && +m[1] > 1 ? `<small>${rsT(Math.round(p.price / m[1]))} a month</small>` : ''}</span>${eta(etaOf(p))}<span class="price">${rs(p.price)}</span></a>`; }).join('')}</div>`;
  }
  const nums = list.filter(isNum), named = list.filter(p => !isNum(p)), by = nums.slice().sort((a, b) => per(a) - per(b)), best = by.length > 1 && per(by[0]) < per(by[1]) - 1e-9 ? by[0] : null;
  const sub = p => p.offer ? (/prime/i.test(p.pack) ? (p.region === 'turkey' ? '4325 + 2925 VP, sold together' : 'A set of codes sold together') : 'Wallet codes that cover the game') : id === 'gta-6' && p.type === 'bundle' ? 'Wallet codes that cover the game' : '';
  return `${nums.length ? `<div class="pgrid">${nums.map(p => `<a class="pack" href="${packUrl(p)}" ${on(p)}><span class="pk-n"><b>${unitOf(p) === 'USD' ? '$' : ''}${num(parseInt(p.pack))}</b>${unitOf(p) === 'USD' ? '' : `<i>${unitOf(p)}</i>`}</span><span class="price">${rs(p.price)}</span>${eta(etaOf(p))}${p === best ? '<em>Best value</em>' : ''}</a>`).join('')}</div>` : ''}
    ${named.length ? `<div class="plist">${named.map(p => `<a class="prow" href="${packUrl(p)}" ${on(p)}><span class="dot"></span><span class="pr-t"><b>${esc(p.pack.replace('Month', 'month'))}${p.offer ? ' <em>Offer</em>' : ''}</b>${sub(p) ? `<small>${sub(p)}</small>` : ''}</span>${eta(etaOf(p))}<span class="price">${rs(p.price)}</span></a>`).join('')}</div>` : ''}`;
}
P.p = (id, q) => {
  const s = S[id]; if (!s || s.route) return P.lost();
  const sel = q.k !== undefined ? packs(id)[+q.k] : null; if (sel) { q.o = q.o || sel.opt; q.r = q.r || sel.region; }
  const r = s.regions && !s.regionLabel ? s.regions[0][0] : q.r || '';
  const need = []; if (s.regionLabel) need.push('r'); if (s.opts && (id !== 'gta-6' || r !== 'playstation-usa')) need.push('o'); need.push('k');
  const okR = !s.regionLabel || r, okO = !need.includes('o') || q.o, pos = k => need.indexOf(k) + 1;
  const list = packs(id).filter(p => (!s.regions || p.region === r) && (!need.includes('o') || p.opt === q.o));
  const chosen = (k, label, val) => `<div class="st done"><span class="st-n">${ic('check')}</span><span><small>${label}</small><b>${val}</b></span><a class="chg" href="${url(id, k === 'r' ? {} : { r: s.regionLabel ? r : '' })}" aria-label="Change ${label.toLowerCase()}">Change</a></div>`;
  const ask = (k, label, opts, help = '') => `<section class="st open"><h2><span class="st-n">${pos(k)}</span>${label}</h2><div class="picks">${opts.map(o => `<a class="pick" href="${url(id, k === 'r' ? { r: o[0] } : { r: s.regionLabel ? r : '', o: o[0] })}"><b>${o[1]}</b><small>${o[2]}</small>${ic('next')}</a>`).join('')}</div>${help}</section>`;
  const later = (k, label) => `<div class="st later"><span class="st-n">${pos(k)}</span><b>${label}</b></div>`;
  const packLabel = s.plans ? 'Choose a plan' : id === 'gta-6' ? 'Choose your edition' : s.months ? 'How long?' : id === 'xbox-games' ? 'Choose a game' : 'Choose an amount';
  const body = [];
  if (need.includes('r')) body.push(r ? chosen('r', id === 'gta-6' ? 'Console' : 'Account region', regName(id, r)) : ask('r', s.regionLabel, s.regions, s.regionHelp ? more('How do I check my region?', steps(s.regionHelp) + `<p><a ${waA('Hi, can you check my account region?')}>Ask us to check it</a></p>`) : ''));
  if (need.includes('o')) body.push(!okR ? later('o', 'New account or your own?') : q.o ? chosen('o', 'Goes on', q.o === 'new-account' ? 'A new account' : 'My own account') : ask('o', 'New account or your own?', s.opts));
  body.push(okR && okO ? `<section class="st open packs-s"><h2>${need.length > 1 ? `<span class="st-n">${pos('k')}</span>` : ''}${packLabel}</h2>${packList(id, list, q)}</section>` : later('k', packLabel));
  const e = sel && etaOf(sel), act = sel && sel.type === 'activation', sib = s.brand && B[s.brand].of;
  const where = r ? regName(id, r) + (id === 'gta-6' ? '' : ' accounts only') : s.regionLabel ? (id === 'gta-6' ? 'Pick a console' : 'Pick a region') : s.opts ? 'Any region' : 'Works on any account';
  const card = art(id, { big: sel ? bigOf(sel) : s.glyph, top: s.short, sub: where, foil: e ? e.short : 'Delivery time', here: e === ETA.stock, live: e === ETA.stock, cls: 'vt' });
  const buy = sel ? `<div class="buy"><div class="buy-t"><span><b class="price">${rs(sel.price)}</b><small>${esc(sel.pack)}</small></span>${eta(e)}</div><p class="buy-e">${e.long}</p><div class="buy-b">${btn('Buy now', `data-buy="${sel.i}" data-pid="${id}"`)}${btn('Add to cart', `data-add="${sel.i}" data-pid="${id}"`, 'ghost')}</div><p class="small">${act ? 'One of these per order, because it needs your account details.' : 'Buy now checks out this item only. Your cart stays as it is.'}</p></div>` : `<div class="buy idle"><p>${need.length > 1 ? 'Answer the questions' : 'Choose an amount'} and the total shows here.</p></div>`;
  if (s.calc) st.calc[id].r = r;
  return `<div class="page product">${s.brand ? crumbs(B[s.brand].name, '#/brand/' + s.brand) : crumbs(s.cat, '#/shop/' + s.cat.toLowerCase())}
    ${sib ? `<nav class="tabs" aria-label="${B[s.brand].name}">${sib.map(x => `<a href="${link(x)}" ${x === id ? 'aria-current="page"' : ''}>${S[x].short}</a>`).join('')}</nav>` : ''}
    <div class="pd"><div class="pd-h"><h1>${s.name}</h1><p class="lead">${s.about}</p></div><aside class="pd-l" aria-label="Your choice"><div class="pd-card">${card}</div><div class="only-d">${buy}</div></aside>
    <div class="pd-r"><div class="sts">${body.join('')}</div>
    ${s.calc && okR ? `<section class="pcalc" id="calc"><h2>Need an exact amount?</h2>${calc(id)}</section>` : ''}
    ${s.request ? `<a class="askline" href="#/request"><b>Looking for a different game?</b><span>Ask for a price</span>${ic('next')}</a>` : ''}
    <div class="mores">${more('What to do once you have it', steps(act ? ['Keep WhatsApp open in case we need a sign-in code.', 'We add it to your account and mark the order delivered.', 'Change your password once it is done.'] : s.redeem))}${more('If something goes wrong', '<p>If a code shows as invalid, send us a screen recording of the attempt within 24 hours and we replace it. Delivered codes can’t be refunded.</p><p><a href="#/help">Read all answers</a></p>')}</div></div></div></div>
    ${sel ? `<div class="buybar"><span><b class="price">${rs(sel.price)}</b><small>${e.short}</small></span>${btn('Add to cart', `data-add="${sel.i}" data-pid="${id}"`, 'ghost sm')}${btn('Buy now', `data-buy="${sel.i}" data-pid="${id}"`, 'sm')}</div>` : ''}`;
};

/* ============ Valorant accounts ============ */
/* Fresh accounts with the same skins are one entry ("5 available"), which cuts the list by a third. */
const groups = (() => { const m = new Map(); accounts.forEach(a => { const k = a.region + a.skins.join('+') + (a.level > 1 ? a.id : ''); m.has(k) || m.set(k, []); m.get(k).push(a); }); return [...m.values()]; })();
X.accList = () => {
  const f = st.acc, g = groups.filter(([a]) => (!f.q || (a.skins.join(' ') + ' ' + a.rank + ' ' + a.id).toLowerCase().includes(f.q.toLowerCase())) && (!f.region || a.region === f.region) && (!f.rank || (f.rank === 'ranked') === (a.rank !== 'Unranked')) && a.price <= f.max);
  const by = { low: (x, y) => x[0].price - y[0].price, high: (x, y) => y[0].price - x[0].price, vp: (x, y) => y[0].spent - x[0].spent, level: (x, y) => y[0].level - x[0].level }[f.sort]; if (by) g.sort(by);
  if (!g.length) return `<div class="empty flat"><div><h2>No account matches</h2><p>Try a higher price or another skin name.</p>${btn('Clear filters', 'data-accreset', 'ghost')}</div></div>`;
  const n = g.reduce((t, x) => t + x.length, 0);
  return `<p class="count">${n} account${n > 1 ? 's' : ''}</p><div class="accs">${g.slice(0, f.shown).map(x => { const a = x[0]; return `<a class="acc" href="#/account/${a.id}"><span class="shots n${Math.min(a.skins.length, 3)}" aria-hidden="true">${a.skins.slice(0, 3).map(A.skinArt).join('')}</span><span class="acc-t"><b>${esc(a.skins.join(' + '))}</b><small>${accRegion(a.region)}, ${a.rank.toLowerCase()}, level ${a.level}</small><span class="acc-f"><span class="price">${x.length > 1 && x.some(y => y.price !== a.price) ? 'from ' : ''}${rs(a.price)}</span><i>${x.length > 1 ? x.length + ' available' : num(a.spent) + ' VP spent'}</i></span></span></a>`; }).join('')}</div>${g.length > f.shown ? `<div class="mid">${btn(`Show ${Math.min(8, g.length - f.shown)} more`, 'data-accmore', 'ghost')}</div>` : ''}`;
};
const opt = (v, t, cur) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${t}</option>`;
P.accounts = () => { const f = st.acc; return `<div class="page">${crumbs('Valorant', '#/brand/valorant')}<nav class="tabs" aria-label="Valorant"><a href="#/p/valorant">Points</a><a href="#/accounts" aria-current="page">Accounts</a></nav><div class="page-h"><h1>Valorant accounts</h1><p>Each comes with full email access and is sold once. Riot does not allow account sales, so <a href="#/help">read about the risk</a> first.</p></div>
  <div class="filt"><div class="fld"><label for="a-q">Skin name</label><input id="a-q" type="search" data-acc="q" value="${esc(f.q)}" placeholder="Karambit, Oni, Kuronami"></div>
  <details class="filt-m" ${innerWidth > 900 ? 'open' : ''}><summary>Filter and sort</summary><div><div class="fld"><label for="a-r">Region</label><select id="a-r" data-acc="region">${opt('', 'Any', f.region)}${opt('turkey', 'Turkey', f.region)}${opt('eu-pakistan', 'EU / Pakistan', f.region)}</select></div>
  <div class="fld"><label for="a-k">Rank</label><select id="a-k" data-acc="rank">${opt('', 'Any', f.rank)}${opt('un', 'Unranked', f.rank)}${opt('ranked', 'Ranked', f.rank)}</select></div>
  <div class="fld"><label for="a-s">Sort by</label><select id="a-s" data-acc="sort">${opt('feat', 'Our picks', f.sort)}${opt('low', 'Price, low first', f.sort)}${opt('high', 'Price, high first', f.sort)}${opt('vp', 'Most VP spent', f.sort)}${opt('level', 'Highest level', f.sort)}</select></div>
  <div class="fld"><label for="a-m">Up to <b id="maxv">${rsT(f.max)}</b></label><input id="a-m" type="range" min="2500" max="50000" step="500" data-acc="max" value="${f.max}"></div></div></details></div><div id="acclist">${X.accList()}</div></div>`; };
P.account = id => {
  const a = accounts.find(x => x.id === id); if (!a) return P.lost(); const same = groups.find(g => g.includes(a)).filter(x => x !== a);
  const buy = `<div class="buy"><div class="buy-t"><span><b class="price">${rs(a.price)}</b><small>Account ${a.id}</small></span>${eta(ETA.listing)}</div><p class="buy-e">${ETA.listing.long}</p><div class="buy-b">${btn('Buy this account', `data-buyacc="${a.id}"`)}${btn('Copy link', `data-copy="https://playless.pk/valorant-accounts/${a.id}"`, 'ghost')}</div><p class="small">Accounts are bought one at a time, not through the cart.</p></div>`;
  return `<div class="page">${crumbs('All accounts', '#/accounts')}<div class="ad"><div class="ad-l"><div class="gal n${a.skins.length}">${a.skins.map(s => `<figure>${A.skinArt(s)}<figcaption>${esc(s)}</figcaption></figure>`).join('')}</div><p class="small">Sample drawings. Real screenshots of this account go here.</p></div>
  <div class="ad-r"><h1 class="${a.skins.length > 2 ? 'long' : ''}">${esc(a.skins.join(' + '))}</h1><dl class="facts"><div><dt>Region</dt><dd>${accRegion(a.region)}</dd></div><div><dt>Rank</dt><dd>${a.rank}</dd></div><div><dt>Level</dt><dd>${a.level}</dd></div><div><dt>VP spent</dt><dd>${num(a.spent)}</dd></div><div><dt>Unused VP</dt><dd>${num(a.unused)}</dd></div></dl>${a.link ? `<p><a href="${a.link}" target="_blank" rel="noopener">See every skin on this account</a></p>` : ''}<div class="only-d">${buy}</div>
  <h2 class="h3">You get</h2><ul class="rules"><li>The Riot login and full access to its email.</li><li>The skins above and ${num(a.unused)} unused VP.</li><li>Help on WhatsApp while you change the passwords.</li></ul>
  ${note('<p><b>The risk.</b> Riot’s terms do not allow account sales. Riot can lock a traded account, and we can’t undo that.</p>', 'warn')}
  ${same.length ? `<h2 class="h3">Same skins, different account</h2><div class="plist">${same.map(x => `<a class="prow" href="#/account/${x.id}"><span class="pr-t"><b>${x.id}</b><small>${x.unused} unused VP</small></span><span class="price">${rs(x.price)}</span></a>`).join('')}</div>` : ''}</div></div></div>
  <div class="buybar"><span><b class="price">${rs(a.price)}</b><small>${ETA.listing.short}</small></span>${btn('Buy this account', `data-buyacc="${a.id}"`, 'sm')}</div>`;
};

P.middleman = () => `<div class="page"><div class="mm"><div class="mm-t"><h1>Trade accounts safely</h1><p class="lead">Buying or selling a game account with a stranger? We hold the money until the buyer has checked everything.</p>${btn('Start on WhatsApp', waA('Hi, I need a middleman for an account trade.'))}<p class="small">Our commission is agreed in the chat before anyone pays. We reply ${ST.hours}.</p></div><div class="mm-c">${art('middleman', { big: 'Deal', top: 'Middleman', foil: 'Held until both agree', here: 1 })}</div></div>
  <ol class="mm-l">${[['Open a group', 'You, the other person and us. The seller states the price, we state our commission.'], ['Buyer pays us', 'Price plus commission goes to our separate middleman account, shared in the group.'], ['Seller hands over', 'The account and its original email.'], ['Buyer checks', 'Changes every password and looks through the account.'], ['We pay the seller', 'Only after the buyer says yes in the group.']].map(([h, t]) => `<li><h2>${h}</h2><p>${t}</p></li>`).join('')}</ol>${note(`<p>Only pay to details shared in a group that our number, <span class="mono">${ST.waShow}</span>, is part of.</p>`, 'warn')}</div>`;

/* ============ search ============ */
function hits(q) {
  const w = q.toLowerCase().replace(/,/g, '').trim().split(/\s+/).filter(Boolean), ok = t => w.every(x => t.toLowerCase().includes(x));
  return { prods: Object.keys(S).filter(id => ok([S[id].name, S[id].short, S[id].sub, S[id].brand, S[id].maker, id].join(' '))),
    lines: Object.keys(S).flatMap(id => packs(id).filter(p => ok([S[id].name, S[id].short, S[id].brand, p.pack, regName(id, p.region), p.opt, p.type].join(' ')))) };
}
X.searchOut = q => {
  if (!q.trim()) return `<h2 class="h3">People often look for</h2><div class="chips">${['1700 VP', 'Game Pass', 'PS Plus 12 months', '1000 Robux', 'Steam', 'GTA'].map(x => `<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</div>`;
  const { prods, lines } = hits(q);
  if (!prods.length && !lines.length) return `<div class="empty">${art('request', { big: '?', top: 'Any game' })}<div><h2>We don’t list “${esc(q)}” yet</h2><p>We can get almost any game or top-up. Tell us what you want and we send a price on WhatsApp.</p><div class="buy-b">${btn('Ask for a price', `href="#/request?g=${encodeURIComponent(q)}"`)}${btn('Message us', waA('Hi, do you have ' + q + '?'), 'ghost')}</div></div></div>`;
  return `${prods.length ? `<div class="rows">${prods.slice(0, 4).map(prodRow).join('')}</div>` : ''}
  ${lines.length ? `<h2 class="h3">Packs</h2><div class="plist">${lines.slice(0, 12).map(p => `<a class="prow" href="${packUrl(p)}"><span class="sw" style="${A.inkStyle(p.pid)}"></span><span class="pr-t"><b>${esc(p.pack.replace(' · ', ', ').replace('Month', 'month'))}</b><small>${[S[p.pid].name, regName(p.pid, p.region), p.opt ? (p.opt === 'new-account' ? 'new account' : 'your account') : ''].filter(Boolean).join(', ')}</small></span>${eta(etaOf(p))}<span class="price">${rs(p.price)}</span></a>`).join('')}</div>${lines.length > 12 ? `<p class="count">${lines.length - 12} more. Add a region or a number to narrow it down.</p>` : ''}` : ''}`;
};
P.search = (_, q) => `<div class="page narrow"><h1>Search</h1><div class="bigsearch only-m">${ic('search')}<input type="search" id="q2" value="${esc(q.q || '')}" placeholder="Game, card or amount" aria-label="Search the store"></div><div id="sout">${X.searchOut(q.q || '')}</div></div>`;

/* ============ price request ============ */
P.request = (sub, q) => sub === 'sent' ? `<div class="page"><div class="empty">${art('request', { big: 'Sent', top: 'Price request' })}<div><h1>We’re on it</h1><p>You get a price and a private payment link on WhatsApp, ${ST.hours}. Nothing to pay yet.</p>${btn('See a sample quote', 'href="#/quote"', 'ghost')}</div></div></div>`
  : `<div class="page narrow"><h1>Ask for a price</h1><p class="lead">Any game, any platform. Tell us what you want and we reply on WhatsApp.</p><form class="stack" novalidate><div class="fld"><label for="rq-g">Which game?</label><input id="rq-g" value="${esc(q.g || '')}" placeholder="Forza Horizon 6"></div><div class="fld"><label for="rq-n">Edition or notes (optional)</label><textarea id="rq-n" rows="3" placeholder="Deluxe edition, on my own Xbox account"></textarea></div>${fld('wa', 'WhatsApp number', { attr: 'inputmode="tel" autocomplete="tel" placeholder="0300 1234567"' })}${fld('email', 'Email', { attr: 'type="email" autocomplete="email" placeholder="you@example.com"' })}${btn('Send request', 'data-sendreq')}</form></div>`;
P.quote = () => `<div class="page"><div class="mm"><div class="mm-t"><h1>Your price is ready</h1><p class="lead">You asked for Forza Horizon 6, Deluxe edition, on your own Xbox account.</p><dl class="facts"><div><dt>Price</dt><dd>${rs(14500)}</dd></div><div><dt>Good until</dt><dd>21 Dec, 11pm</dd></div><div><dt>Delivery</dt><dd>${ETA.activation.short}</dd></div></dl><div class="buy-b">${btn('Accept and pay', 'href="#/checkout/payer?demo=1"')}${btn('Ask a question', waA('Hi, about my quote for Forza Horizon 6'), 'ghost')}</div></div><div class="mm-c">${art('request', { big: '14500', top: 'Quote', sub: 'Forza Horizon 6', foil: 'Made for you', here: 1, live: 1 })}</div></div></div>`;

/* ============ help, about, policies ============ */
const FAQ = [['How do I know which region my account is?', 'For Valorant, open the Store. Prices in Turkish lira (TRY) mean your account is Turkey region. For PlayStation, open PlayStation Store: dollars mean USA, lira mean Turkey. Not sure? Send us a screenshot on WhatsApp before you pay.'],
  ['When will I get my order?', `Each pack shows its own time before you buy. “Instant” means it is in stock and shows on your order page 1 to 3 minutes after you pay. Everything else is handled between ${ST.hours}.`],
  ['Why is my first order checked by hand?', 'To catch payments made from stolen accounts. Send your payment screenshot on WhatsApp and it goes faster. Later orders skip this.'],
  ['My code does not work. What now?', 'Record your screen while you redeem it and send us the video within 24 hours. If the code is invalid, we replace it.'],
  ['Can I get a refund?', 'Not for codes, accounts or activations we have already delivered. If you overpaid, or we can’t deliver, message us and we return the money or sort out the order.'],
  ['Why am I paying a personal account?', `Playless is run by ${ST.owner}, and payments go to that person’s account. The name in your banking app should match the one on the payment page.`],
  ['Do you keep my game password?', 'We only ask for it when something goes on your own account. It is used once, for that order. If you would rather not share it, choose a new account instead.'],
  ['Is buying a Valorant account safe?', 'You get the login and full email access. Riot’s terms do not allow account sales, so Riot could lock the account, and we can’t reverse that.']];
P.help = () => `<div class="page"><div class="helpg"><div><h1>Help</h1><p class="lead">Most answers are on this page. For anything else, talk to a person.</p><div class="panel wa"><h2>WhatsApp</h2><p class="mono big">${ST.waShow}</p><p>Open ${ST.hours}, every day.</p>${btn('Open WhatsApp', waA('Hi, I need help.'))}</div><p class="links"><a href="#/orders">Find my order</a><a href="#/about">About</a><a href="#/legal/refunds">Refunds</a><a href="#/legal/terms">Terms</a><a href="#/legal/privacy">Privacy</a></p></div><div class="faq">${FAQ.map(([a, b], i) => more(a, `<p>${b}</p>`, i === 0)).join('')}</div></div></div>`;
P.about = () => `<div class="page narrow prose"><h1>About Playless</h1><p class="lead">A Pakistani store for game codes, subscriptions and accounts, run by ${ST.owner}.</p><p>Most game stores want a foreign card. We take a normal transfer from Easypaisa, JazzCash, SadaPay, NayaPay or your bank, and hand you the code.</p><h2>How to reach us</h2><p>WhatsApp <span class="mono">${ST.waShow}</span>, ${ST.hours}. We also sell on <a href="${ST.daraz}" target="_blank" rel="noopener">Daraz</a>, where past buyers leave reviews.</p><h2>What we are not</h2><p>Playless is an independent store. We are not affiliated with Riot Games, Sony, Microsoft, Nintendo, Rockstar Games, Valve, Roblox or ExitLag.</p></div>`;
const LEGAL = {
  terms: ['Terms', [['Paying', 'Send the exact amount shown, within the time shown, from an account in your own name. We may ask for a payment screenshot before we deliver.'], ['Regions', 'Codes only work in the region printed on the product. Check yours before you pay. We can’t swap a working code bought for the wrong region.'], ['Accounts', 'Change every password as soon as you receive an account. Game publishers may restrict accounts that change hands.']]],
  privacy: ['Privacy', [['What we keep', 'Your name, the last 4 digits of the paying account, WhatsApp number, email and order history.'], ['On your device', 'Your cart for 24 hours and, if you agree, your contact details for 180 days. You can clear both.'], ['Game passwords', 'Used once, for the order you placed. The store still has to confirm where they are stored and when they are deleted.']]],
  refunds: ['Refunds', [['Codes that fail', 'Send a screen recording of the attempt within 24 hours. We replace invalid codes.'], ['After delivery', 'Codes, accounts and activations can’t be refunded once you have them.'], ['Wrong amount sent', 'Message us with your order number and receipt. We finish the order or send the money back.']]] };
P.legal = k => { const x = LEGAL[k] ? k : 'terms', [t, b] = LEGAL[x]; return `<div class="page narrow prose"><nav class="tabs" aria-label="Switch policy">${Object.keys(LEGAL).map(y => `<a href="#/legal/${y}" ${y === x ? 'aria-current="page"' : ''}>${LEGAL[y][0]}</a>`).join('')}</nav><h1>${t}</h1>${note('<p>Draft wording, based on the rules on the current site. The store needs to approve it.</p>', 'warn')}${b.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}</div>`; };

/* ============ states ============ */
P.loading = () => `<div class="page" aria-busy="true"><h1>The rack</h1><p class="sr">Loading products</p><div class="rack">${'<div class="item sk"><span class="art"><span class="face"><span class="hole"></span></span></span><span class="stub"><i></i><i></i></span></div>'.repeat(8)}</div></div>`;
P.offline = () => `<div class="page"><div class="empty">${art('request', { big: '...', top: 'No signal' })}<div><h1>You’re offline</h1><p>Your cart is safe on this device. If you were placing an order, we pick it up where it stopped and won’t create a second one.</p>${btn('Try again', 'href="#/home"')}</div></div></div>`;
P.lost = () => `<div class="page"><div class="empty">${art('valorant', { big: '404', top: 'Void card', foil: 'Nothing under here', here: 1 })}<div><h1>This card is void</h1><p>The page moved or the product sold out. Everything we have right now is on the rack.</p><div class="buy-b">${btn('Go to the rack', 'href="#/home"')}${btn('Search', 'href="#/search"', 'ghost')}</div></div></div></div>`;
})();
