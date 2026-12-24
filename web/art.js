// All graphics are generated here as SVG: item icons and the region scenes.

export function hue(text) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

// Shared paints: s steel, l leather, g gold, M the material's own colour.
const paints = (tint) => {
  const g = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  return `<defs>${g('s', '#f4f7fb', '#64708a')}${g('l', '#b9855a', '#4d2f20')}${g('g', '#ffe6a3', '#a06c24')}${g('M', `hsl(${tint},75%,78%)`, `hsl(${tint},55%,30%)`)}</defs>`;
};

const p = (d, fill, extra = '') => `<path d="${d}" fill="url(#${fill})" ${extra}/>`;
const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const haft = (x1, y1, x2, y2) => line(`M${x1} ${y1}L${x2} ${y2}`, '#5a3926', 5) + line(`M${x1} ${y1}L${x2} ${y2}`, '#a5744b', 2);

const ICONS = {
  unknown: p('M18 18q14-7 28 0l-6 5q18 12 14 26-4 9-22 9t-22-9q-4-14 14-26z', 'M') + line('M22 24q10 4 20 0', '#e8c46a', 4) + `<text x="32" y="50" font-size="22" font-family="serif" text-anchor="middle" fill="#0d0f16">?</text>`,
  Metall: p('M10 40l10-16h24l10 16-6 8H16z', 'M') + p('M20 24h24l10 16H10z', 'M', 'opacity=".75"') + line('M22 27h19', '#ffffffaa', 2),
  Pflanze: p('M14 50C10 24 28 10 54 10 54 36 40 54 14 50z', 'M') + line('M10 56Q26 34 46 18M24 40l-1-12M32 32l12 2', '#ffffff80', 2),
  Stein: p('M8 42l8-18 18-10 18 12 6 18-12 10H18z', 'M') + line('M16 24l16 10 20-8M32 34l-2 20', '#00000055', 2),
  Kristall: p('M24 8l12 12-4 36H18l-4-32z', 'M') + p('M42 24l12 10-6 22H34z', 'M') + line('M24 8v48M42 24l-2 32', '#ffffff90', 1.5),
  Harz: p('M32 6C40 22 52 32 52 42a20 17 0 01-40 0C12 32 24 22 32 6z', 'M') + line('M21 40q0 10 9 13', '#ffffffa0', 3),
  Legierung: p('M8 46l6-12h24l6 12z', 'M') + p('M20 32l6-12h24l6 12z', 'M') + p('M26 46l6-12h24l6 12z', 'M'),
  knife: p('M54 8C40 10 24 26 22 36l6 6C40 38 54 22 54 8z', 's') + haft(22, 42, 11, 53) + p('M17 33l14 14-4 4-14-14z', 'g'),
  rope: line('M32 12a20 16 0 100 32 20 16 0 100-32zM32 20a12 9 0 100 17 12 9 0 100-17zM44 42q6 12 14 12', '#c9a268', 5),
  gauge: haft(32, 28, 32, 56) + p('M14 10h36v18H14z', 's') + p('M28 8h8v22h-8z', 'g'),
  pick: haft(32, 18, 32, 58) + p('M6 30Q18 8 32 10q14-2 26 20-14-12-26-10-12-2-26 10z', 's') + p('M27 9h10v12H27z', 'g'),
  furnace: p('M14 56V26q0-14 18-14t18 14v30z', 's') + p('M22 56V38q0-9 10-9t10 9v18z', 'l') + p('M32 34q10 10 5 18-5 5-10 0-4-7 5-18z', 'g'),
  wiring: line('M16 10v26q0 16 16 16t16-16V10', '#d98a42', 5) + p('M12 6h8v14h-8z', 's') + p('M44 6h8v14h-8z', 's'),
  lab: p('M26 8h12v14l12 20q2 6-5 6H19q-7 0-5-6l12-20z', 's', 'opacity=".55"') + p('M19 36h26l4 7q1 4-4 4H19q-5 0-4-4z', 'M') + p('M8 50h48v6H8z', 'l'),
  coat: p('M22 8l10 8 10-8 14 12-6 12-4-3v29H18V29l-4 3-6-12z', 'M') + line('M32 16v42', '#e8c46a', 3) + line('M22 8l10 8 10-8', '#f2ead8', 5),
  shield: p('M32 6l22 8v18q-3 18-22 26Q13 50 10 32V14z', 's') + p('M32 12l16 6v14q-3 13-16 19-13-6-16-19V18z', 'l') + p('M32 20l8 11-8 12-8-12z', 'g'),
  boots: p('M14 8h14v30l16 6q6 3 4 12H14z', 'l') + p('M36 16h12v20l8 5q4 3 3 9H45l-9-9z', 'l') + line('M14 52h33', '#e8c46a', 3),
  diver: line('M14 8l12 24M50 8L38 32', '#a5744b', 6) + p('M20 28h24l8 28H12z', 's') + p('M28 36h8v12h-8z', 'g'),
  sword: p('M55 9L51 22 27 46l-9-9L42 13z', 's') + line('M24 40L50 14', '#ffffff', 1.5) + haft(20, 44, 11, 53) + p('M14 30l20 20-4 4-20-20z', 'g'),
  spear: haft(8, 56, 42, 22) + p('M58 6q-2 16-18 22l-4-4Q42 8 58 6z', 's') + p('M34 24l6 6-5 5-6-6z', 'g'),
  club: haft(10, 54, 32, 32) + p('M30 16q14-12 24 0t0 24L40 38 26 24z', 'l') + line('M34 20l16 16M44 12l8 10', '#e8c46a', 3),
  wand: haft(10, 54, 38, 26) + p('M45 4l12 12-6 14-14-2-3-14z', 'M') + line('M36 22q-2 12 12 10', '#e8c46a', 4),
};

const cache = new Map();

// Returns a data URL; the tint colours the parts made of the material itself.
export function icon(name, tint = 40) {
  const key = `${name}/${tint}`;
  if (!cache.has(key)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${paints(tint)}${ICONS[name] ?? ICONS.unknown}</svg>`;
    cache.set(key, `data:image/svg+xml,${encodeURIComponent(svg)}`);
  }
  return cache.get(key);
}

const SCENES = {
  glade: { sky: ['#1d3b5c', '#d99a6c', '#f6d9a0'], sun: '#fff0c4', ridges: ['#8d8a86', '#4f6a5e', '#24443a'], ground: '#122a22', deco: 'tree', mote: '#ffe9a0' },
  thicket: { sky: ['#06201f', '#1f5a4a', '#8fbf7a'], sun: '#e4ffd0', ridges: ['#3d7058', '#20503d', '#10342a'], ground: '#07201a', deco: 'vine', mote: '#baff9a' },
  peaks: { sky: ['#14143a', '#6a4f8f', '#f0a8a0'], sun: '#ffe0e8', ridges: ['#8a74a8', '#55487e', '#2e2a55'], ground: '#191834', deco: 'crystal', mote: '#aef4ff' },
  frost: { sky: ['#1b2c4a', '#6f8fb5', '#dbe8f2'], sun: '#ffffff', ridges: ['#a9bfd8', '#7592b4', '#d5e2ef'], ground: '#eef4fa', deco: 'pine', mote: '#ffffff' },
  swamp: { sky: ['#14160c', '#4a5020', '#b9b64a'], sun: '#e8f58a', ridges: ['#59622c', '#3a421e', '#232a14'], ground: '#121708', deco: 'dead', mote: '#c8ff3a' },
  ruins: { sky: ['#030b1c', '#0d3552', '#2f8a90'], sun: '#bff7ee', ridges: ['#1d5566', '#123b4e', '#0b2636'], ground: '#061621', deco: 'pillar', mote: '#8affee' },
  caldera: { sky: ['#0d0508', '#4a0f14', '#d8561f'], sun: '#ffb050', ridges: ['#5a1f1c', '#321114', '#1c0a0e'], ground: '#10070a', deco: 'rock', mote: '#ff9a30' },
};

const W = 1600;
const H = 900;

export function drawScene(svg, regionId, boss) {
  if (svg.dataset.key === `${regionId}/${boss}`) return;
  svg.dataset.key = `${regionId}/${boss}`;
  const look = SCENES[regionId];
  let n = hue(regionId) + 11;
  const rand = (min, max) => { n = (n * 9301 + 49297) % 233280; return min + (n / 233280) * (max - min); };
  const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  // A smooth ridge line, filled down to the bottom edge.
  const ridge = (base, rough, fill) => {
    let d = `M0 ${H}V${base}`;
    for (let x = 0; x < W; x += 200) d += `Q${x + rand(60, 140)} ${base - rand(-rough / 3, rough)} ${x + 200} ${base - rand(-20, rough / 3)}`;
    return path(`${d}V${H}z`, fill);
  };
  const deco = {
    tree: (x, y, s) => `<path d="M${x - 6 * s} ${y}l${4 * s} ${-70 * s}h${6 * s}l${4 * s} ${70 * s}z"/><circle cx="${x}" cy="${y - 100 * s}" r="${52 * s}"/><circle cx="${x - 36 * s}" cy="${y - 72 * s}" r="${34 * s}"/><circle cx="${x + 38 * s}" cy="${y - 76 * s}" r="${36 * s}"/>`,
    pine: (x, y, s) => [0, 1, 2].map((i) => `<path d="M${x} ${y - (190 - i * 45) * s}l${(32 + i * 14) * s} ${80 * s}h${-(64 + i * 28) * s}z"/>`).join(''),
    vine: (x, y, s) => `<path d="M${x} 0q${40 * s} ${200} 0 ${360 * s}t${10 * s} ${240 * s}" fill="none" stroke="currentColor" stroke-width="${9 * s}"/>` + [1, 2, 3, 4, 5].map((i) => `<ellipse cx="${x + (i % 2 ? 18 : -8)}" cy="${i * 95 * s}" rx="${24 * s}" ry="${11 * s}"/>`).join(''),
    crystal: (x, y, s) => [[-40, 90, -18], [0, 180, 0], [42, 120, 16]].map(([dx, h, a]) => `<g transform="rotate(${a} ${x + dx * s} ${y})"><path d="M${x + (dx - 22) * s} ${y}v${-h * s}l${22 * s} ${-36 * s} ${22 * s} ${36 * s}v${h * s}z" fill="#8fe0f0" opacity=".55"/><path d="M${x + dx * s} ${y}v${-(h + 36) * s}l${22 * s} ${36 * s}v${h * s}z" fill="#2a6a9a" opacity=".6"/></g>`).join(''),
    dead: (x, y, s) => `<path d="M${x} ${y}v${-170 * s}M${x} ${y - 90 * s}l${-55 * s} ${-55 * s}v${-30 * s}M${x} ${y - 125 * s}l${48 * s} ${-42 * s}v${-38 * s}" fill="none" stroke="currentColor" stroke-width="${11 * s}" stroke-linecap="round"/><ellipse cx="${x + 30}" cy="${y + 40}" rx="${90 * s}" ry="${12 * s}" fill="#9ccc2a" opacity=".45"/>`,
    pillar: (x, y, s) => { const h = rand(110, 270) * s; return `<path d="M${x - 24 * s} ${y}v${-h}l${16 * s} ${-14 * s} ${14 * s} ${18 * s} ${18 * s} ${-10 * s}v${h + 6 * s}z"/><path d="M${x - 36 * s} ${y}h${72 * s}v${18 * s}h${-72 * s}z"/>`; },
    rock: (x, y, s) => `<path d="M${x - 90 * s} ${y}l${50 * s} ${-95 * s} ${35 * s} ${30 * s} ${40 * s} ${-70 * s} ${55 * s} ${135 * s}z"/><path d="M${x - 5 * s} ${y - 120 * s}l${-12 * s} ${55 * s} ${18 * s} ${25 * s} ${-6 * s} ${40 * s}" fill="none" stroke="#ff7a20" stroke-width="${4 * s}"/>`,
  }[look.deco];
  const row = (xs, y, s) => xs.map((x) => deco(x + rand(-40, 40), y + rand(-10, 25), s * rand(0.8, 1.2))).join('');
  const sx = W * 0.62;

  let out = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${look.sky[0]}"/><stop offset=".55" stop-color="${look.sky[1]}"/><stop offset=".8" stop-color="${look.sky[2]}"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="${look.sun}" stop-opacity=".9"/><stop offset=".25" stop-color="${look.sun}" stop-opacity=".35"/><stop offset="1" stop-color="${look.sun}" stop-opacity="0"/></radialGradient></defs>`;
  out += `<rect width="${W}" height="${H}" fill="url(#sky)"/><circle cx="${sx}" cy="300" r="300" fill="url(#glow)"/><circle cx="${sx}" cy="300" r="46" fill="${look.sun}"/>`;
  // Haze between the layers gives the landscape depth.
  const haze = (y) => `<rect y="${y - 150}" width="${W}" height="250" fill="url(#haze)"/>`;
  out += `<linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${look.sky[2]}" stop-opacity="0"/><stop offset=".6" stop-color="${look.sky[2]}" stop-opacity=".35"/><stop offset="1" stop-color="${look.sky[2]}" stop-opacity="0"/></linearGradient>`;
  out += ridge(470, 210, look.ridges[0]) + haze(500) + ridge(550, 130, look.ridges[1]) + haze(580);
  out += `<g fill="${look.ridges[2]}" color="${look.ridges[2]}" opacity=".85">${row([120, 420, 1180, 1480], 590, 0.7)}</g>`;
  out += ridge(625, 60, look.ridges[2]) + ridge(690, 24, look.ground);
  out += `<g fill="${look.ground}" color="${look.ground}">${row([90, 330, 1270, 1520], 715, 1.2)}</g>`;

  // The wanderer, a cloaked figure with a lantern.
  const hx = boss ? 640 : 800;
  out += `<g transform="translate(${hx} 690) scale(1.35)"><ellipse cy="4" rx="56" ry="10" fill="#000" opacity=".4"/>
    <path d="M-30 0q4-62 18-92 2-10 12-12 16 2 16 18 20 34 24 86z" fill="#141019" stroke="${look.sun}" stroke-opacity=".55" stroke-width="1.5"/><path d="M-12-92q0-32 20-32 14 6 12 30l-14 8z" fill="#8c2f2a"/>
    <path d="M-28-2q8-56 20-82l10 2q-12 40-10 80z" fill="#a83a30"/><circle cx="42" cy="-44" r="34" fill="#ffd27a" opacity=".22"/><rect x="36" y="-52" width="12" height="16" rx="3" fill="#ffe3a0"/><path d="M26-66l16 14" stroke="#141019" stroke-width="5"/></g>`;
  if (boss) {
    out += `<g transform="translate(990 700)"><ellipse rx="190" ry="20" fill="#000" opacity=".5"/><circle cy="-170" r="240" fill="url(#glow)" opacity=".55"/>
      <path d="M-150 0l26-120-62-46 40-96 70-10-6-64-52-58 78 30 30 30h52l30-30 78-30-52 58-6 64 70 10 40 96-62 46 26 120h-78l-20-92h-44l-20 92z" fill="#160b10"/>
      <path d="M-38-300l26 8-22 10zM38-300l-26 8 22 10z" fill="#ffd060"/><path d="M-4-238l-34 46 22 8-18 52 50-70-22-6 20-30z" fill="#ff7a20"/></g>`;
  }
  for (let i = 0; i < 34; i++) {
    out += `<circle class="mote" cx="${rand(0, W)}" cy="${rand(150, H - 40)}" r="${rand(1.5, 4)}" fill="${look.mote}" style="animation-delay:${-rand(0, 9)}s"/>`;
  }
  svg.innerHTML = out;
}
