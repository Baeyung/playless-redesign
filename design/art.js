/* Playless card art. Every picture in the prototype is drawn here: no game logos, no key art.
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
  dots: () => range(15, y => range(11, x => `<circle cx="${6 + x * 19}" cy="${6 + y * 18}" r="${r1(1.2 + 4.6 * Math.abs(Math.sin(x * .5 + y * .34)))}" fill="var(--c2)"/>`).join('')).join(''),
  // GTA VI: sun going down in printed bands
  sunset: () => `<rect width="200" height="250" fill="var(--c1)"/><rect y="118" width="200" height="132" fill="var(--c4)"/><circle cx="128" cy="112" r="66" fill="var(--c2)"/>${range(7, i => `<rect y="${112 + i * 10}" width="200" height="${2 + i * 1.1}" fill="var(--c4)"/>`).join('')}${line(range(13, i => `M0 ${124 + i * i * .85} H200`).join(''), .8, .55)}
    <g fill="var(--c5)"><path d="M37 250 C40 190 34 140 44 84 L49 85 C42 140 48 192 48 250Z"/>${[[-150, 46], [-178, 50], [155, 44], [-118, 42], [-82, 40], [-45, 46], [-14, 48], [16, 40]].map(([a, l]) => `<path transform="translate(46 84) rotate(${a})" d="M0 0 C${l * .3} -13 ${l * .75} -12 ${l} 7 C${l * .7} -3 ${l * .35} 0 0 3Z"/>`).join('')}</g>`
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
  'gta-6': { c1: '#FF6FA8', c2: '#FFD23F', c4: '#7A2BBF', c5: '#26083F', t: '#FFFFFF', p: 'sunset' }
};
const inkStyle = id => { const k = INK[id] || INK.request; return `--c1:${k.c1};--c2:${k.c2};--ct:${k.t}${k.c4 ? `;--c4:${k.c4};--c5:${k.c5}` : ''}`; };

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
window.Art = { inkStyle, sprite, pattern, skinArt, sampleQR, INK };
})();
