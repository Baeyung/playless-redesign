/* Playless card art: printed patterns, brand logos, game artwork (files in brand/art) and skin drawings.
   Logos and artwork come from the current playless.pk. They belong to their publishers: see DESIGN.md, "Placeholders".
   PATTERN[name]() returns SVG lines for a 200 x 250 card face, drawn in the card's second ink (--c2). */
(() => {
'use strict';
const r1 = n => Math.round(n * 10) / 10;
const poly = pts => 'M' + pts.map(p => p.map(r1).join(' ')).join('L');
const line = (d, w = 1.4, o = 1) => `<path d="${d}" fill="none" stroke="var(--c2)" stroke-width="${w}" opacity="${o}"/>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const PATTERN = {
  // Valorant Points: nested chevrons
  chevron: () => line(range(26, i => poly([[-20, -120 + i * 15], [100, 10 + i * 15], [220, -120 + i * 15]])).join(''), 3),
  // Valorant accounts: crossing blades of light
  blade: () => line(range(34, i => poly([[-60 + i * 11, 260], [40 + i * 9, -10]])).join(''), 1.5) + line(range(20, i => poly([[260 - i * 17, 260], [120 - i * 7, -10]])).join(''), 1.5),
  // PS Plus: plus signs growing outwards
  plus: () => line(range(11, i => { const a = 10 + i * 15, b = a / 2.6, x = 146, y = 78; return poly([[x - b, y - a], [x + b, y - a], [x + b, y - b], [x + a, y - b], [x + a, y + b], [x + b, y + b], [x + b, y + a], [x - b, y + a], [x - b, y + b], [x - a, y + b], [x - a, y - b], [x - b, y - b]]) + 'Z'; }).join(''), 2.4),
  // PSN wallet: banknote rosette
  rosette: () => line(range(4, k => poly(range(361, i => { const t = i / 360 * Math.PI * 2, r = 74 + k * 17 + (20 + k * 3) * Math.sin(t * 12 + k * .9); return [112 + r * Math.cos(t), 96 + r * Math.sin(t)]; }))).join(''), 1.5) + line(range(3, k => poly(range(241, i => { const t = i / 240 * Math.PI * 2, r = 30 + k * 9 + 9 * Math.sin(t * 8 + k); return [112 + r * Math.cos(t), 96 + r * Math.sin(t)]; }))).join(''), 1.2),
  // Robux: tilted blocks
  blocks: () => `<g transform="rotate(-14 100 125)">${range(8, y => range(7, x => `<rect x="${-50 + x * 44}" y="${-50 + y * 44}" width="30" height="30" rx="3" fill="${(x + y) % 3 ? 'none' : 'var(--c2)'}" stroke="var(--c2)" stroke-width="2.5"/>`).join('')).join('')}</g>`,
  // Game Pass: two moire rings
  rings: () => range(17, i => `<circle cx="30" cy="40" r="${8 + i * 13}" fill="none" stroke="var(--c2)" stroke-width="2.2"/>`).join('') + range(17, i => `<circle cx="182" cy="170" r="${8 + i * 13}" fill="none" stroke="var(--c2)" stroke-width="1.4"/>`).join(''),
  // Xbox games: stacked boxes
  crates: () => line(range(5, y => range(4, x => { const X = -20 + x * 62 + (y % 2) * 31, Y = -6 + y * 54; return poly([[X, Y + 16], [X + 31, Y], [X + 62, Y + 16], [X + 31, Y + 32], [X, Y + 16]]) + poly([[X, Y + 16], [X, Y + 54]]) + poly([[X + 31, Y + 32], [X + 31, Y + 70]]); }).join('')).join(''), 2),
  // ExitLag: a jittery line that goes flat
  ping: () => line(range(19, i => { const y = -4 + i * 14.5; return poly(range(41, k => { const x = k * 5.2 - 4, amp = Math.max(0, 1 - k / 24) * 15; return [x, y + (k % 2 ? -1 : 1) * amp * (0.45 + 0.55 * Math.abs(Math.sin(k * 2.3 + i)))]; })); }).join(''), 1.7),
  // Steam: rising steam
  steam: () => line(range(21, i => poly(range(54, k => { const y = k * 5 - 8; return [-14 + i * 11.5 + 13 * Math.sin(y / 27 + i * .16) * (1 - y / 520), y]; }))).join(''), 1.8),
  // Middleman: two parties and the overlap
  overlap: () => range(9, i => `<circle cx="66" cy="92" r="${74 - i * 8}" fill="none" stroke="var(--c2)" stroke-width="1.8"/><circle cx="134" cy="92" r="${74 - i * 8}" fill="none" stroke="var(--c2)" stroke-width="1.8"/>`).join(''),
  // Any game: dots
  dots: () => range(15, y => range(11, x => `<circle cx="${6 + x * 19}" cy="${6 + y * 18}" r="${r1(1.2 + 4.6 * Math.abs(Math.sin(x * .5 + y * .34)))}" fill="var(--c2)"/>`).join('')).join('')
};

/* ink sets: c1 ground, c2 pattern, t text */
const INK = {
  valorant: { c1: '#F2464F', c2: '#FF7B74', t: '#22070B', p: 'chevron' },
  'valorant-accounts': { c1: '#3A1840', c2: '#6B2F63', t: '#FFDAD2', p: 'blade' },
  psplus: { c1: '#FFC629', c2: '#F5A800', t: '#2B1B00', p: 'plus' },
  'psn-wallet': { c1: '#2148C7', c2: '#5277EE', t: '#FFFFFF', p: 'rosette' },
  robux: { c1: '#B9C7F5', c2: '#8FA3EA', t: '#131C4D', p: 'blocks' },
  'xbox-gamepass': { c1: '#0B6B3A', c2: '#2E9560', t: '#F1FFE9', p: 'rings' },
  'xbox-games': { c1: '#A9E08B', c2: '#74BF57', t: '#0B2E16', p: 'crates' },
  exitlag: { c1: '#FF7A2E', c2: '#FFA566', t: '#2B0F00', p: 'ping' },
  'steam-wallet': { c1: '#123B54', c2: '#2F6C90', t: '#DDF3FF', p: 'steam' },
  middleman: { c1: '#E3D4FF', c2: '#B798F2', t: '#2A1258', p: 'overlap' },
  request: { c1: '#FFFFFF', c2: '#C4D6CE', t: '#10211F', p: 'dots' },
  'gta-6': { c1: '#7A2BBF', c2: '#9547D6', t: '#FFFFFF', p: 'steam' }
};
const inkStyle = id => { const k = INK[id] || INK.request; return `--c1:${k.c1};--c2:${k.c2};--ct:${k.t}`; };

/* Brand logos, 24 x 24, printed in the card's text ink */
const LOGO = {
  valorant: 'M23.792 2.152a.252.252 0 0 0-.098.083c-3.384 4.23-6.769 8.46-10.15 12.69-.107.093-.025.288.119.265 2.439.003 4.877 0 7.316.001a.66.66 0 0 0 .552-.25c.774-.967 1.55-1.934 2.324-2.903a.72.72 0 0 0 .144-.49c-.002-3.077 0-6.153-.003-9.23.016-.11-.1-.206-.204-.167zM.077 2.166c-.077.038-.074.132-.076.205.002 3.074.001 6.15.001 9.225a.679.679 0 0 0 .158.463l7.64 9.55c.12.152.308.25.505.247 2.455 0 4.91.003 7.365 0 .142.02.222-.174.116-.265C10.661 15.176 5.526 8.766.4 2.35c-.08-.094-.174-.272-.322-.184z',
  playstation: 'M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z',
  xbox: 'M4.102 21.033C6.211 22.881 8.977 24 12 24c3.026 0 5.789-1.119 7.902-2.967 1.877-1.912-4.316-8.709-7.902-11.417-3.582 2.708-9.779 9.505-7.898 11.417zm11.16-14.406c2.5 2.961 7.484 10.313 6.076 12.912C23.002 17.48 24 14.861 24 12.004c0-3.34-1.365-6.362-3.57-8.536 0 0-.027-.022-.082-.042-.063-.022-.152-.045-.281-.045-.592 0-1.985.434-4.805 3.246zM3.654 3.426c-.057.02-.082.041-.086.042C1.365 5.642 0 8.664 0 12.004c0 2.854.998 5.473 2.661 7.533-1.401-2.605 3.579-9.951 6.08-12.91-2.82-2.813-4.216-3.245-4.806-3.245-.131 0-.223.021-.281.046v-.002zM12 3.551S9.055 1.828 6.755 1.746c-.903-.033-1.454.295-1.521.339C7.379.646 9.659 0 11.984 0H12c2.334 0 4.605.646 6.766 2.085-.068-.046-.615-.372-1.52-.339C14.946 1.828 12 3.545 12 3.545v.006z',
  roblox: 'M5.164 0 .16 18.928 18.836 24 23.84 5.072Zm8.747 15.354-5.219-1.417 1.399-5.29 5.22 1.418-1.4 5.29z',
  steam: 'M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z'
};
const LOGO_OF = { valorant: 'valorant', 'valorant-accounts': 'valorant', psplus: 'playstation', 'psn-wallet': 'playstation', robux: 'roblox', 'xbox-gamepass': 'xbox', 'xbox-games': 'xbox', 'steam-wallet': 'steam' };
const logo = id => id === 'exitlag' ? '<img class="lg" src="brand/art/exitlag-mark.png" alt="">' : LOGO_OF[id] ? `<svg class="lg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${LOGO[LOGO_OF[id]]}"/></svg>` : '';
/* Which artwork goes in a card's window. A pack for one game shows that game. No file: the logo fills the window. */
const PIC = new Set(['valorant', 'valorant-accounts', 'psplus', 'robux', 'xbox-gamepass', 'exitlag', 'steam-wallet', 'gta-6']);
const picOf = (id, big) => big === 'MW4' ? 'mw4' : id === 'valorant' && /^(7250|Prime)$/.test(big) ? 'prime' : id === 'xbox-games' && big !== 'RDR2' ? 'mw4' : PIC.has(id) ? id : '';
const picture = (id, big) => { const p = picOf(id, big); return p ? `<span class="pic" style="background-image:url(brand/art/${p}.webp)"></span>` : LOGO_OF[id] ? `<span class="pic mark">${logo(id)}</span>` : ''; };

/* one hidden sprite, every card just <use>s it */
const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(PATTERN).map(([k, f]) => `<symbol id="pt-${k}" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice">${f()}</symbol>`).join('')}</svg>`;
const pattern = id => `<svg class="pt" aria-hidden="true"><use href="#pt-${(INK[id] || INK.request).p}"/></svg>`;

/* Skin drawings: sample art standing in for real screenshots of each account. a = main ink, b = detail */
const WEAPON = {
  vandal: `<path fill="var(--a)" d="M6 37 44 31l8-6 66-2 8-8h20l3 8 46 1v6h39v7h-39l-2 6-42 3 7 29-22 5-12-31-13 1-9 25H88l5-27-30-2-50 17z"/><path fill="var(--b)" d="M60 31h52v6H60zM152 29h38v6h-38zM130 50l14-2 5 18-12 3z"/>`,
  phantom: `<path fill="var(--a)" d="M8 31l50-5 7-7h66l5 5h32v-2h64v19h-64v-2l-5 5h-27v27h-20V44h-17l-9 25H76l5-25-34-1-6 15H8z"/><path fill="var(--b)" d="M66 27h60v5H66zM174 27h52v4h-52zM120 49h12v17h-12zM16 37h22v5H16z"/>`,
  sniper: `<path fill="var(--a)" d="M4 42l46-9 10-5h92l6 4h78v6h-78l-6 5-40 2v15H98V46l-12 1-9 21H64l3-21-33 4-6 10H4z"/><path fill="var(--a)" d="M78 10h62v11H78zM92 20h8v9h-8zM122 20h8v9h-8z"/><path fill="var(--b)" d="M70 33h66v5H70zM82 13h8v5h-8zM128 13h8v5h-8z"/>`,
  karambit: `<path fill="var(--a)" d="M146 38c22-2 38-12 42-26 8 34-16 56-50 54-8 0-13-4-13-12 0-9 8-15 21-16z"/><path fill="var(--a)" d="M132 35 74 46c-7 1-10 8-7 14l2 5c3 5 8 7 13 5l52-16z"/><path fill="none" stroke="var(--a)" stroke-width="8" d="M64 48a13 13 0 1 0 2 18"/><path fill="var(--b)" d="M84 51l38-8 2 8-37 11zM150 45c16-2 27-8 34-17-3 17-17 28-40 29z"/>`,
  balisong: `<path fill="var(--a)" d="M118 44 222 22c-10 18-40 32-98 33z"/><path fill="var(--a)" d="M116 43 26 18l-5 12 92 25zM116 54 34 72l3 12 84-17z"/><path fill="var(--b)" d="M42 27l58 16-1 5-59-16zM50 74l52-11 1 5-51 11zM136 47l62-15c-12 9-34 15-60 17z"/><circle cx="117" cy="50" r="6" fill="var(--b)"/>`,
  fan: `<g fill="var(--a)">${range(7, i => `<path transform="rotate(${-72 + i * 24} 120 84)" d="M115 80 108 16c8-6 16-6 24 0l-7 64z"/>`).join('')}</g><g fill="var(--b)">${range(7, i => `<path transform="rotate(${-72 + i * 24} 120 84)" d="M117 44l-3-24q6-3 12 0l-3 24z"/>`).join('')}</g><circle cx="120" cy="82" r="7" fill="var(--a)"/>`,
  guardian: `<path fill="var(--a)" d="M6 40l48-6 8-7h84l5 4h84v7h-82l-6 6-38 2 3 18h-16l-5-18-9 1-9 22H60l5-23-28 2-8 12H6z"/><path fill="var(--b)" d="M72 32h66v5H72zM158 33h50v3h-50z"/>`,
  bundle: ''
};
const SKIN = [ // first match wins: [test, a, b, ground]
  [/prelude/i, '#E9E2FF', '#6A4BE0', '#211547'], [/champ/i, '#FFD25A', '#D3263B', '#3B0D18'], [/kuronami/i, '#8CF0E1', '#0F5D6A', '#0B2B39'],
  [/primordium/i, '#FF5B4A', '#FFD9A0', '#2A1020'], [/rgx/i, '#7CFF7A', '#1B4D2C', '#10241D'], [/prx/i, '#FF7BC2', '#5D2BD6', '#2B1254'],
  [/prime/i, '#F5C451', '#6E35D6', '#2A1755'], [/oni/i, '#FF6656', '#13514E', '#0C3230'], [/ion/i, '#F2FBFF', '#38B6E8', '#2A6BA8'],
  [/forsaken/i, '#D9C58B', '#2F7A5B', '#15392D'], [/recon/i, '#D8C79E', '#5B6B3A', '#38412A'], [/reaver/i, '#C9A6FF', '#40206F', '#231238'],
  [/celestial/i, '#FFE6A3', '#D77A36', '#173E66'], [/radiant/i, '#FFE04A', '#F0409A', '#1E2E8E'], [/evori/i, '#FFB7E2', '#8E6BFF', '#4B2A7A'],
  [/xerofang/i, '#F3F3F3', '#E8443B', '#4A0F1D'], [/neptune/i, '#9FF0FF', '#FF9A7A', '#0B4A72'], [/origin/i, '#F0D9B0', '#B5622F', '#3B2A22'],
  [/bolt/i, '#FFEB57', '#1C1C1C', '#4D5560'], [/gaia/i, '#FF9D8A', '#4B7A2A', '#26361C'], [/valiant/i, '#FFD36B', '#B3261E', '#5A1718'], [/neo/i, '#BFD2FF', '#2E6BFF', '#152651'],
  [/./, '#DCE5E1', '#6E7F7A', '#26413C']];
const weaponOf = s => /karambit/i.test(s) ? 'karambit' : /balisong/i.test(s) ? 'balisong' : /fan/i.test(s) ? 'fan' : /phantom/i.test(s) ? 'phantom' : /\bop\b|marshal/i.test(s) ? 'sniper' : /guardian/i.test(s) ? 'guardian' : /vandal/i.test(s) ? 'vandal' : 'bundle';
const skinInk = s => SKIN.find(k => k[0].test(s));
function skinArt(s) {
  const [, a, b, g] = skinInk(s), w = weaponOf(s);
  const inner = w === 'bundle'
    ? `<g transform="translate(34 4) scale(.72)">${WEAPON.vandal}</g><g transform="translate(6 46) scale(.6)">${WEAPON.phantom}</g><g transform="translate(112 42) scale(.62)">${WEAPON.karambit}</g>`
    : `<g transform="translate(0 4)">${WEAPON[w]}</g>`;
  return `<svg class="skin" viewBox="-14 -14 268 124" style="--a:${a};--b:${b};background:${g}" role="img" aria-label="Sample drawing of ${s.replace(/"/g, '')}">${range(9, i => `<path d="M${-60 + i * 42} 130 L${20 + i * 42} -20" stroke="${a}" stroke-opacity=".1" stroke-width="10"/>`).join('')}${inner}</svg>`;
}

/* A QR-looking block that does not scan. The real one comes from the client. */
function sampleQR() {
  const N = 29; let s = 7, c = '';
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const eye = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9) || (x > 9 && x < 19 && y > 11 && y < 17);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!eye(x, y) && rnd() > .52) c += `M${x} ${y}h1v1h-1z`;
  const E = (x, y) => `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z"/>`;
  return `<svg viewBox="-2 -2 33 33" role="img" aria-label="Sample QR code" shape-rendering="crispEdges"><rect x="-2" y="-2" width="33" height="33" fill="#fff"/><path d="${c}"/>${E(0, 0)}${E(N - 7, 0)}${E(0, N - 7)}<text x="14.5" y="15.6" font-size="3" font-weight="800" text-anchor="middle" font-family="Anybody">SAMPLE</text></svg>`;
}
window.Art = { inkStyle, sprite, pattern, logo, picture, skinArt, sampleQR, INK };
})();
