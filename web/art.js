// All graphics are drawn here in code: 12x12 icons and the region scenes.

const INK = '#1a1020';
const BASE = { k: INK, w: '#f4efe0', g: '#9aa3b5', d: '#5b6274', b: '#8a5a32', t: '#c08a4e', y: '#f2c14e', r: '#d0473a', o: '#ee8a32', u: '#4a7fd0', n: '#4f9a54', p: '#9a62c0', s: '#e8b48c' };

const ICONS = {
  unknown: ['............', '....kkkk....', '...kmmmmk...', '....kyyk....', '...kMMMMk...', '..kMMkkMMk..', '.kMMMMMMkMk.', '.kMMMMkkMMk.', '.kMMMMMMMMk.', '.kmMMkkMMmk.', '..kmmmmmmk..', '...kkkkkk...'],
  Metall: ['............', '............', '............', '....kkkkkk..', '...kMMMMMk..', '..kMMMMMmk..', '.kkkkkkkmk..', '.kmmmmmkmk..', '.kmmmmmkk...', '.kkkkkkk....', '............', '............'],
  Pflanze: ['............', '.......kkk..', '.....kkMMk..', '....kMMMmk..', '...kMMMmMk..', '...kMMmMMk..', '..kMMmMMk...', '..kMmMMk....', '..kmkkk.....', '..kk........', '.kk.........', '............'],
  Stein: ['............', '............', '....kkkk....', '...kMMMMk...', '..kMMMMMMk..', '..kMMmMMMMk.', '.kMMMMmMMmk.', '.kmMMMMMmmk.', '.kmmMMmmmmk.', '..kkkkkkkk..', '............', '............'],
  Kristall: ['.....kk.....', '....kwMk....', '....kwMk....', '.kk.kwMk....', '.kMkkwMk.kk.', '.kwMkwMkkMk.', '..kwMwMkwMk.', '..kwMMMkMk..', '...kmMMMMk..', '..kmmmmmmmk.', '..kkkkkkkkk.', '............'],
  Harz: ['............', '.....kk.....', '.....kk.....', '....kMMk....', '....kMMk....', '...kMMMMk...', '..kMwMMMMk..', '..kMwMMMmk..', '..kMMMMMmk..', '...kmmmmk...', '....kkkk....', '............'],
  Legierung: ['............', '............', '....kkkkkk..', '...kMwMwMk..', '..kMwMwMmk..', '.kkkkkkkmk..', '.kmMmMmkmk..', '.kMmMmMkk...', '.kkkkkkk....', '............', '............', '............'],
  knife: ['............', '.........kk.', '........kwk.', '.......kwgk.', '......kwgk..', '.....kwgk...', '....kwgk....', '...kkkk.....', '...kbtk.....', '..kbtk......', '.kbtk.......', '.kkk........'],
  rope: ['............', '...kkkkk....', '..kttttbk...', '.ktbkkktbk..', '.ktk...ktk..', '.ktk...ktk..', '.kbtkkktbk..', '..kbttttk...', '...kkkktbk..', '........ktk.', '.........kk.', '............'],
  gauge: ['............', '..kkkkkkk...', '..kgggggk...', '..kdddddk...', '..kkkbkkk...', '....kbk.....', '....kbk.....', '....kbk.....', '....kbk.....', '....kyk.....', '....kkk.....', '............'],
  pick: ['............', '..kkkkkkk...', '.kggggggdk..', 'kgkkkbtkkgk.', 'kk..kbtk.kgk', '....kbtk..kk', '....kbtk....', '....kbtk....', '....kbtk....', '....kbtk....', '....kkkk....', '............'],
  furnace: ['....kkkk....', '....kddk....', '..kkkddkkk..', '.kggggggggk.', '.kgdgggdggk.', '.kgkkkkkkgk.', '.kgkryorkgk.', '.kgkyooykgk.', '.kgkoyyokgk.', '.kgkkkkkkgk.', '.kddddddddk.', '.kkkkkkkkkk.'],
  wiring: ['............', '.kkk....kkk.', '.kyk....kyk.', '.kok....kok.', '.kok....kok.', '.kbk....kbk.', '.kbk....kbk.', '..ko....ok..', '...ko..ok...', '....koook...', '.....kkk....', '............'],
  lab: ['.....kk.....', '....kwwk....', '....kwwk....', '...kwwwwk...', '..kwnnnnwk..', '..knnnnnnk..', '...kkkkkk...', 'kkkkkkkkkkkk', 'kttttttttttk', 'kkbkkkkkkbkk', '.kbk....kbk.', '.kkk....kkk.'],
  coat: ['............', '...kkkkkk...', '..kuwkkwuk..', '.kuuwwwwuuk.', 'kuukuwwukuuk', 'kuukuyuukuuk', 'kwkkuuuukkwk', '.k.kuyuuk.k.', '...kuuuuk...', '..kuuyuuuk..', '..kwwwwwwk..', '..kkkkkkkk..'],
  shield: ['............', '.kkkkkkkkkk.', '.kyrrrrrryk.', '.krrrryrrrk.', '.krrryyyrrk.', '.krryyyyyrk.', '.krrryyyrrk.', '..krrryrrk..', '..krrrrrrk..', '...kyrryk...', '....kkkk....', '............'],
  boots: ['............', '..kkkk......', '..ktbk......', '..kbbk......', '..kbbk.kkkk.', '..kbbk.ktbk.', '..kbbkkkbbk.', '..kbbbbkbbk.', '..kddddkbbbk', '..kkkkkkddk.', '.......kkkk.', '............'],
  diver: ['............', '.kk......kk.', '.kbk....kbk.', '..kbk..kbk..', '...kbkkbk...', '..kkkkkkkk..', '..kgggggdk..', '..kgyyyydk..', '..kggggddk..', '..kgdddddk..', '..kkkkkkkk..', '............'],
  sword: ['..........kk', '.........kwk', '........kwgk', '.......kwgk.', '......kwgk..', '.....kwgk...', '.kk.kwgk....', '.kykwgk.....', '..kyyk......', '..kbyk......', '.kbkkyk.....', 'kyk..kk.....'],
  spear: ['.........kkk', '........kwgk', '.......kwwgk', '.......kwgk.', '......krkk..', '.....ktk....', '....ktk.....', '...ktk......', '..ktk.......', '.ktk........', 'ktk.........', 'kk..........'],
  club: ['.......kkkk.', '......kttbbk', '.....ktgtbbk', '.....kttgtbk', '.....ktttbk.', '......kttk..', '.....ktkk...', '....ktk.....', '...ktk......', '..kbk.......', '.kyk........', '.kk.........'],
  wand: ['........kkk.', '.......kpwpk', '.......kpppk', '.......kkpk.', '......kyk...', '.....kbk....', '....kbk.....', '...kbk......', '..kbk.......', '.kbk........', '.kk.........', '............'],
};

const cache = new Map();

export function hue(text) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

// Returns a data URL; M/m take the material's own colour.
export function icon(name, tint = 40) {
  const key = `${name}/${tint}`;
  if (!cache.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 12;
    const c = canvas.getContext('2d');
    const colors = { ...BASE, M: `hsl(${tint} 60% 62%)`, m: `hsl(${tint} 55% 40%)` };
    (ICONS[name] ?? ICONS.unknown).forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '.') return;
      c.fillStyle = colors[ch];
      c.fillRect(x, y, 1, 1);
    }));
    cache.set(key, canvas.toDataURL());
  }
  return cache.get(key);
}

const HERO = ['....kkkk....', '...kbbbbk...', '..kbbbbbbk..', '..kbsssbbk..', '..kskssksk..', '...kssssk...', '..kkrrrrkk..', '.knnrrrrnnk.', '.knnnyynnnk.', '.kskbbbbksk.', '..kknnnnkk..', '...kuukuuk..', '...kuukuuk..', '...kbbkbbk..', '..kbbbkbbbk.', '..kkkkkkkkk.'];
const BOSS = ['...k..............k...', '..kok............kok..', '..kook..kkkkkk..kook..', '..koookkddddddkkoook..', '...kkkddddddddddkkk...', '.....kddyyddyyddk.....', '.....kdyrrddrryddk....', '....kddddddddddddk....', '..kkdddkwkwkwkdddkk...', '.kdddddddkkkkdddddddk.', 'kddkdddooooooodddkddk.', 'kdk.kddoyyyyyoddk.kdk.', 'kdk.kddoyywyyoddk.kdk.', 'kyk.kdddoooooddk..kyk.', '.k..kddddddddddk...k..', '....kdddk..kdddk......', '...kddddk..kddddk.....', '...kkkkkk..kkkkkk.....'];

const SCENES = {
  glade: { sky: ['#6fb7e8', '#a9d8ee', '#dcefe0'], far: '#6c9c86', ground: '#5c9c45', dirt: '#447a35', deco: 'tree', main: '#2f6e3b', light: '#52974a' },
  thicket: { sky: ['#355a55', '#4f7d63', '#7fa56f'], far: '#2c4d3c', ground: '#3c6b36', dirt: '#2b4e2a', deco: 'vine', main: '#1f4a2b', light: '#4f8a3c' },
  peaks: { sky: ['#4a4f9c', '#8a7cc0', '#e0b3c0'], far: '#66639a', ground: '#8d8aa6', dirt: '#67647f', deco: 'crystal', main: '#62c6d8', light: '#c5f4f6' },
  frost: { sky: ['#7d9cc4', '#b4c9e0', '#e8eef5'], far: '#94a8c6', ground: '#e8f0fa', dirt: '#b8c8e0', deco: 'pine', main: '#3f6272', light: '#eef6ff' },
  swamp: { sky: ['#4c4a2c', '#7b7a3a', '#b3ae55'], far: '#515a32', ground: '#66702f', dirt: '#8fc332', deco: 'dead', main: '#342c22', light: '#c8f04a' },
  ruins: { sky: ['#14274a', '#1f4a6e', '#2f7488'], far: '#1c3f58', ground: '#3f6a70', dirt: '#2b4b55', deco: 'pillar', main: '#8aa0a0', light: '#b9cfc8' },
  caldera: { sky: ['#1e0d18', '#561a22', '#b0442a'], far: '#38131c', ground: '#43302f', dirt: '#f07a24', deco: 'rock', main: '#2a1a1e', light: '#ffc23e' },
};

export function drawScene(canvas, regionId, boss) {
  const c = canvas.getContext('2d');
  const look = SCENES[regionId];
  const W = canvas.width;
  const H = canvas.height;
  let n = hue(regionId) + 7;
  const rand = (max) => (n = (n * 1103 + 12345) % 65536) % max;
  const box = (x, y, w, h, color) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
  look.sky.forEach((color, i) => box(0, i * 22, W, H, color));
  for (let i = 0; i < 24; i++) box(rand(W), rand(36), 1, 1, '#ffffff66');
  // Two ridges of distant hills.
  for (let x = 0; x < W; x += 2) {
    const y = 46 + Math.round(Math.sin(x / 23 + n % 5) * 9 + Math.sin(x / 9) * 3);
    box(x, y, 2, H - y, look.far);
  }
  box(0, 70, W, H - 70, look.ground);
  for (let i = 0; i < 140; i++) box(rand(W), 72 + rand(H - 72), 2 + rand(3), 1, look.dirt);
  const deco = {
    tree: (x, y) => { box(x + 5, y - 10, 4, 12, '#6b4527'); box(x, y - 24, 14, 14, look.main); box(x + 2, y - 28, 10, 6, look.main); box(x + 2, y - 24, 5, 5, look.light); },
    vine: (x, y) => { box(x + 4, 0, 2, y, look.main); for (let v = 4; v < y; v += 7) box(x + (v % 2 ? 1 : 6), v, 4, 3, look.light); box(x, y - 8, 12, 10, look.main); },
    pine: (x, y) => { for (let i = 0; i < 6; i++) box(x + 6 - i, y - 26 + i * 4, 2 + i * 2, 4, look.main); for (let i = 0; i < 6; i += 2) box(x + 6 - i, y - 26 + i * 4, 2 + i * 2, 1, look.light); box(x + 5, y - 2, 4, 4, '#4a3426'); },
    crystal: (x, y) => { [[0, 12], [5, 24], [11, 16]].forEach(([dx, h]) => { box(x + dx, y - h, 5, h, look.main); box(x + dx + 1, y - h - 3, 3, 3, look.main); box(x + dx + 1, y - h, 1, h, look.light); }); },
    dead: (x, y) => { box(x + 6, y - 22, 3, 24, look.main); box(x, y - 18, 7, 2, look.main); box(x, y - 23, 2, 6, look.main); box(x + 9, y - 14, 6, 2, look.main); box(x + 13, y - 20, 2, 7, look.main); box(x - 3, y + 4, 4, 2, look.light); },
    pillar: (x, y) => { const h = 14 + rand(16); box(x + 2, y - h, 8, h, look.main); box(x, y - h - 3, 12, 3, look.light); box(x, y, 12, 3, look.light); box(x + 4, y - h, 1, h, look.light); },
    rock: (x, y) => { box(x, y - 6, 16, 8, look.main); box(x + 3, y - 12, 9, 6, look.main); box(x + 6, y - 10, 1, 8, look.light); box(x + 4, y - 4, 3, 1, look.light); },
  }[look.deco];
  [6, 30, 62, 150, 184, 214].forEach((x, i) => deco(x + rand(8), 70 + (i % 3) * 3));
  const sprite = (rows, x, y, scale) => rows.forEach((row, ry) => [...row].forEach((ch, rx) => {
    if (ch !== '.') box(x + rx * scale, y + ry * scale, scale, scale, BASE[ch]);
  }));
  box(boss ? 62 : 108, 90, 24, 3, '#0005');
  sprite(HERO, boss ? 62 : 108, 60, 2);
  if (boss) { box(150, 90, 44, 3, '#0005'); sprite(BOSS, 150, 56, 2); }
}
