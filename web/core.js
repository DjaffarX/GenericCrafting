// Game rules and world generation. No DOM access, so it runs in Node tests too.

export const PROPS = {
  hardness: 'Härte', toughness: 'Zähigkeit', flexibility: 'Flexibilität', sharpness: 'Schärfbarkeit',
  density: 'Dichte', heatRes: 'Hitzefestigkeit', flammability: 'Brennbarkeit', insulation: 'Isolierung',
  conductivity: 'Leitfähigkeit', energy: 'Energiespeicher', corrosionRes: 'Korrosionsfestigkeit',
  reactivity: 'Reaktivität', fire: 'Feueraffinität', ice: 'Eisaffinität', arcane: 'Arkane Leitung',
};

// Rough tests by hand: always available, free, only give a range.
export const HAND_TESTS = [
  { id: 'look', name: 'Ansehen', props: [] },
  { id: 'strike', name: 'Anschlagen', props: ['hardness', 'density'] },
  { id: 'bend', name: 'Biegen', props: ['flexibility', 'toughness'] },
  { id: 'rub', name: 'Reiben & fühlen', props: ['sharpness', 'insulation', 'conductivity', 'energy'] },
  { id: 'spark', name: 'Anzünden', props: ['flammability', 'heatRes'] },
  { id: 'drip', name: 'Beträufeln', props: ['corrosionRes', 'reactivity'] },
  { id: 'sense', name: 'Erspüren', props: ['fire', 'ice', 'arcane'] },
];

// Exact tests: need a built or found device, cost one sample.
export const DEVICES = [
  { id: 'gauge', name: 'Prüfhammer', props: ['hardness', 'density', 'sharpness', 'toughness', 'flexibility'] },
  { id: 'furnace', name: 'Ofen', props: ['heatRes', 'flammability', 'insulation'] },
  { id: 'wiring', name: 'Messdraht', props: ['conductivity', 'energy'] },
  { id: 'lab', name: 'Labortisch', props: ['corrosionRes', 'reactivity'] },
  { id: 'altar', name: 'Infusionsaltar', props: ['fire', 'ice', 'arcane'] },
];

export const DAMAGE = [
  { id: 'cut', name: 'Schnitt', needs: { sharpness: 5, hardness: 5 } },
  { id: 'crush', name: 'Wucht', needs: { hardness: 5, density: 6 } },
  { id: 'pierce', name: 'Stich', needs: { sharpness: 5, toughness: 5 } },
  { id: 'shock', name: 'Schock', needs: { sharpness: 4, conductivity: 5 } },
  { id: 'burn', name: 'Brand', needs: { flammability: 5, fire: 5 } },
  { id: 'freeze', name: 'Frost', needs: { ice: 6 } },
  { id: 'magic', name: 'Arkan', needs: { arcane: 6 } },
  { id: 'corrode', name: 'Säure', needs: { reactivity: 6 } },
];

const slot = (name, needs = {}) => ({ name, needs });

export const FORMS = [
  { id: 'knife', name: 'Messer', start: true, slots: [slot('Klinge', { sharpness: 4 }), slot('Griff')] },
  { id: 'rope', name: 'Seil', start: true, slots: [slot('Faser', { flexibility: 5 }), slot('Faser', { flexibility: 5 })] },
  { id: 'gauge', name: 'Prüfhammer', start: true, device: 'gauge', slots: [slot('Kopf', { hardness: 5 }), slot('Stiel')] },
  { id: 'pick', name: 'Spitzhacke', slots: [slot('Kopf', { hardness: 5 }), slot('Stiel', { toughness: 4 })] },
  { id: 'furnace', name: 'Ofen', device: 'furnace', slots: [slot('Wandung', { heatRes: 5 }), slot('Gestell', { toughness: 4 }), slot('Brennstoff', { flammability: 5 })] },
  { id: 'wiring', name: 'Messdraht', device: 'wiring', slots: [slot('Draht', { conductivity: 4 }), slot('Halter')] },
  { id: 'lab', name: 'Labortisch', device: 'lab', slots: [slot('Platte', { corrosionRes: 4 }), slot('Gestell', { toughness: 4 })] },
  { id: 'coat', name: 'Wintermantel', slots: [slot('Futter', { insulation: 6 }), slot('Naht', { flexibility: 4 })] },
  { id: 'shield', name: 'Hitzeschutz', slots: [slot('Schicht', { heatRes: 6 }), slot('Riemen', { flexibility: 4 })] },
  { id: 'boots', name: 'Sumpfstiefel', slots: [slot('Sohle', { corrosionRes: 5 }), slot('Schaft', { flexibility: 4 })] },
  { id: 'diver', name: 'Tauchgurt', slots: [slot('Gewicht', { density: 6 }), slot('Riemen', { flexibility: 4 })] },
  { id: 'sword', name: 'Schwert', weapon: true, slots: [slot('Klinge', { hardness: 4 }), slot('Griff')] },
  { id: 'spear', name: 'Speer', weapon: true, slots: [slot('Spitze', { sharpness: 4 }), slot('Schaft', { toughness: 4 })] },
  { id: 'club', name: 'Keule', weapon: true, slots: [slot('Kopf'), slot('Stiel', { toughness: 4 })] },
  { id: 'wand', name: 'Stab', weapon: true, slots: [slot('Fokus'), slot('Schaft')] },
];

// Crafting a form for the first time can reveal further forms.
const INSPIRES = {
  knife: ['spear', 'sword'], rope: ['coat', 'boots'], gauge: ['pick', 'furnace'],
  pick: ['wiring', 'club'], furnace: ['shield', 'lab'], wiring: ['wand'], coat: ['diver'],
};

export const REGIONS = [
  { id: 'glade', name: 'Lichtung', needs: [], count: 7 },
  { id: 'thicket', name: 'Rankendickicht', needs: ['knife'], hint: 'Etwas zum Schneiden', count: 3 },
  { id: 'peaks', name: 'Kristallberge', needs: ['pick'], hint: 'Etwas, um Gestein zu brechen', count: 3 },
  { id: 'frost', name: 'Frostfeld', needs: ['coat'], hint: 'Schutz vor Kälte', count: 2 },
  { id: 'swamp', name: 'Säuresumpf', needs: ['boots'], hint: 'Schutz vor Säure', count: 2 },
  { id: 'ruins', name: 'Versunkene Ruinen', needs: ['diver', 'rope'], hint: 'Tief tauchen und klettern', count: 2 },
  { id: 'caldera', name: 'Glutkessel', needs: ['shield'], hint: 'Schutz vor Hitze', count: 2 },
];

export const BOSS = { name: 'Der Kesselwächter', region: 'caldera', weak: ['shock', 'burn'] };

// Properties that must exist by a given region so every world can be finished.
const GUARANTEES = {
  glade: [
    { sharpness: 7, hardness: 7 }, { flexibility: 7, insulation: 1 }, { toughness: 7, flammability: 7 },
    { hardness: 6, heatRes: 6 }, { conductivity: 6, sharpness: 6, hardness: 5 }, { corrosionRes: 5 },
  ],
  thicket: [{ insulation: 8 }],
  peaks: [{ corrosionRes: 7 }],
  frost: [{ density: 8 }],
  swamp: [{ fire: 8, flammability: 7 }],
  ruins: [{ heatRes: 8 }],
};

export function rng(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PRE = ['Vor', 'Dusk', 'Lum', 'Kael', 'Mir', 'Sol', 'Grim', 'Ael', 'Tor', 'Nyx', 'Bel', 'Asch', 'Orl', 'Fen', 'Cor', 'Ysa'];
// The ending fits the category. It says nothing about the hidden properties.
export const ENDINGS = {
  Metall: ['ium', 'erz', 'eisen', 'stahl', 'ar', 'on'],
  Pflanze: ['holz', 'moos', 'faser', 'ranke', 'farn', 'wurz'],
  Stein: ['stein', 'fels', 'schiefer', 'basalt', 'kiesel', 'granit'],
  Kristall: ['glas', 'quarz', 'spat', 'kristall', 'ith', 'opal'],
  Harz: ['harz', 'pech', 'wachs', 'lack', 'gummi', 'balsam'],
};
// Pure inventions, usable for any category.
export const FANTASY = ['Velun', 'Ombrin', 'Quessa', 'Tirazan', 'Ilvane', 'Dravok', 'Nerith', 'Karuma', 'Zefira', 'Mordane', 'Ulvar', 'Sybrin'];
const CATEGORIES = Object.keys(ENDINGS);
const pick = (r, list) => list[Math.floor(r() * list.length)];

export function createWorld(seed) {
  const r = rng(seed);
  const materials = [];
  const names = new Set();
  for (const region of REGIONS) {
    const forced = [...(GUARANTEES[region.id] ?? [])];
    for (let i = 0; i < region.count; i++) {
      const category = pick(r, CATEGORIES);
      let name, stem;
      do {
        stem = pick(r, PRE);
        if (r() < 0.2) name = stem = pick(r, FANTASY);
        else name = stem + pick(r, ENDINGS[category]);
      } while (names.has(name));
      names.add(name);
      const props = {};
      for (const key of Object.keys(PROPS)) {
        // Mostly modest values; magic is rare.
        const magic = key === 'fire' || key === 'ice' || key === 'arcane';
        props[key] = magic && r() < 0.6 ? 0 : Math.min(10, Math.floor(r() * r() * 12));
      }
      for (const [k, v] of Object.entries(forced[i] ?? {})) props[k] = Math.max(props[k], v);
      materials.push({ id: `m${materials.length}`, name, region: region.id, category, stem, props });
    }
    // Shuffle the region, so the position never tells which material got a guaranteed value.
    const start = materials.length - region.count;
    for (let i = region.count - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [materials[start + i], materials[start + j]] = [materials[start + j], materials[start + i]];
    }
  }
  return { seed: String(seed), materials };
}

export function newState(seed) {
  return {
    world: createWorld(seed),
    inventory: {}, known: {}, items: [], recipes: [],
    forms: FORMS.filter((f) => f.start).map((f) => f.id),
    day: 0, stock: {},
    devices: [], regions: ['glade'], explored: {}, won: false, log: [],
  };
}

export const material = (s, id) => s.world.materials.find((m) => m.id === id);
const form = (id) => FORMS.find((f) => f.id === id);
const knowledgeOf = (s, id) => (s.known[id] ??= { look: false, props: {}, nr: Object.keys(s.known).length + 1 });
const say = (s, text) => { s.log.unshift(text); s.log.length = Math.min(s.log.length, 30); };

// A name is only learned by examining or testing the material.
export function isNamed(s, id) {
  const k = s.known[id];
  return Boolean(k && (k.look || Object.keys(k.props).length));
}

export function label(s, id) {
  if (isNamed(s, id)) return material(s, id).name;
  // Saves from before this rule have no number; their order of discovery gives it.
  return `Unbekannter Fund ${s.known[id]?.nr ?? Object.keys(s.known).indexOf(id) + 1}`;
}

// Items keep the material, so their name follows what the player knows about it.
export function itemName(s, item) {
  const name = FORMS.find((f) => f.id === item.form).name;
  if (!item.material) return item.label;
  return isNamed(s, item.material) ? `${label(s, item.material)}-${name}` : `${name} (${label(s, item.material)})`;
}

export function knowledge(s, id) {
  const k = s.known[id];
  if (!k) return 0;
  const score = (k.look ? 1 : 0) + Object.values(k.props).reduce((a, v) => a + (v === 'exact' ? 1 : 0.5), 0);
  return Math.round((score / (Object.keys(PROPS).length + 1)) * 100);
}

export const range = (v) => (v <= 3 ? 'niedrig (0–3)' : v <= 6 ? 'mittel (4–6)' : 'hoch (7–10)');

// Mastered materials give +1 in later crafts.
export const effective = (s, id, prop) =>
  Math.min(10, material(s, id).props[prop] + (knowledge(s, id) === 100 ? 1 : 0));

// Runs a discovery step and announces the name if this was the first one.
function discover(s, id, step) {
  const before = label(s, id);
  const named = isNamed(s, id);
  step(knowledgeOf(s, id));
  if (!named && isNamed(s, id)) say(s, `${before} ist ${material(s, id).name}.`);
}

function reveal(s, id, props, level) {
  if (!props.length) return;
  const k = knowledgeOf(s, id);
  for (const p of props) if (k.props[p] !== 'exact') k.props[p] = level;
}

// Strong materials are scarce and grow back slowly, plain ones are plentiful.
export function deposit(s, id) {
  const strong = Object.values(material(s, id).props).filter((v) => v >= 7).length;
  const { max, every } = strong >= 3 ? { max: 3, every: 6 } : strong >= 1 ? { max: 6, every: 3 } : { max: 9, every: 1 };
  s.day ??= 0; // Saves from before deposits existed have neither field.
  s.stock ??= {};
  const d = (s.stock[id] ??= { left: max, since: s.day });
  const grown = Math.floor((s.day - d.since) / every);
  if (d.left + grown >= max) Object.assign(d, { left: max, since: s.day });
  else Object.assign(d, { left: d.left + grown, since: d.since + grown * every });
  return { left: d.left, max, every };
}

// One trip takes one day and brings up to three finds.
export function gather(s, regionId) {
  if (!s.regions.includes(regionId)) return;
  const pool = s.world.materials.filter((m) => m.region === regionId);
  s.day = (s.day ?? 0) + 1;
  const n = (s.explored[regionId] = (s.explored[regionId] ?? 0) + 1);
  // Walks through the pool in turn so nothing can stay undiscovered.
  const found = pool.map((_, i) => pool[((n - 1) * 3 + i) % pool.length])
    .filter((m) => deposit(s, m.id).left > 0).slice(0, 3);
  for (const m of found) {
    s.stock[m.id].left--;
    s.inventory[m.id] = (s.inventory[m.id] ?? 0) + 1;
    knowledgeOf(s, m.id);
  }
  say(s, found.length ? `Tag ${s.day}: ${found.map((m) => label(s, m.id)).join(', ')} gesammelt.`
    : `Tag ${s.day}: Hier ist alles abgeerntet. Es muss erst nachwachsen.`);
  const empty = found.filter((m) => !s.stock[m.id].left);
  if (empty.length) say(s, `Vorkommen erschöpft: ${empty.map((m) => label(s, m.id)).join(', ')}.`);
  if (regionId === 'ruins' && !s.devices.includes('altar')) {
    s.devices.push('altar');
    say(s, 'In den Ruinen steht ein uralter Infusionsaltar. Du kannst ihn benutzen.');
  }
}

export function handTest(s, id, testId) {
  const test = HAND_TESTS.find((t) => t.id === testId);
  discover(s, id, (k) => {
    if (test.id === 'look') k.look = true;
    else reveal(s, id, test.props, 'rough');
  });
}

export function deviceTest(s, id, deviceId) {
  if (!s.devices.includes(deviceId) || !s.inventory[id]) return false;
  s.inventory[id]--;
  discover(s, id, () => reveal(s, id, DEVICES.find((d) => d.id === deviceId).props, 'exact'));
  say(s, `${label(s, id)} genau geprüft (1 Probe verbraucht).`);
  return true;
}

export function damageTypes(s, id) {
  return DAMAGE.filter((d) => Object.entries(d.needs).every(([p, v]) => effective(s, id, p) >= v)).map((d) => d.id);
}

function unlockRegions(s) {
  const owned = new Set(s.items.map((i) => i.form));
  for (const region of REGIONS) {
    if (!s.regions.includes(region.id) && region.needs.every((f) => owned.has(f))) {
      s.regions.push(region.id);
      say(s, `Neue Region erreichbar: ${region.name}!`);
    }
  }
}

export function craft(s, formId, ids) {
  const f = form(formId);
  if (!f || !s.forms.includes(formId) || ids.length !== f.slots.length) return { ok: false, error: 'Ungültig' };
  const need = {};
  for (const id of ids) need[id] = (need[id] ?? 0) + 1;
  if (Object.entries(need).some(([id, n]) => !id || (s.inventory[id] ?? 0) < n)) {
    return { ok: false, error: 'Nicht genug Material.' };
  }
  const failures = [];
  f.slots.forEach((sl, i) => {
    for (const [p, min] of Object.entries(sl.needs)) {
      if (effective(s, ids[i], p) < min) failures.push({ slot: sl.name, id: ids[i], prop: p, min });
    }
  });
  const types = f.weapon ? damageTypes(s, ids[0]) : [];
  if (f.weapon && !failures.length && !types.length) failures.push({ slot: f.slots[0].name, id: ids[0] });
  for (const id of ids) s.inventory[id]--;

  if (failures.length) {
    // A weapon without any damage type still shows roughly what a weapon would have needed.
    for (const x of failures) {
      discover(s, x.id, () => (x.prop
        ? reveal(s, x.id, [x.prop], 'exact')
        : reveal(s, x.id, [...new Set(DAMAGE.flatMap((d) => Object.keys(d.needs)))], 'rough')));
    }
    const why = failures.map((x) => x.prop
      ? `${x.slot}: ${label(s, x.id)} hat zu wenig ${PROPS[x.prop]} (nötig: ${x.min})`
      : `${x.slot}: ${label(s, x.id)} richtet als Waffe keinen Schaden an`).join('; ');
    say(s, `${f.name} misslungen. ${why}.`);
    return { ok: false, error: why };
  }

  // A success confirms every property the recipe relied on.
  f.slots.forEach((sl, i) => discover(s, ids[i], () => reveal(s, ids[i], Object.keys(sl.needs), 'exact')));
  for (const t of types) discover(s, ids[0], () => reveal(s, ids[0], Object.keys(DAMAGE.find((d) => d.id === t).needs), 'exact'));

  const item = { form: formId, material: ids[0], types };
  s.items.push(item);
  if (!s.recipes.some((x) => x.form === formId && x.ids.join() === ids.join())) s.recipes.push({ form: formId, ids: [...ids] });
  if (f.device && !s.devices.includes(f.device)) s.devices.push(f.device);
  say(s, `Hergestellt: ${itemName(s, item)}${types.length ? ` (${types.map((t) => DAMAGE.find((d) => d.id === t).name).join(', ')})` : ''}.`);
  for (const next of INSPIRES[formId] ?? []) {
    if (!s.forms.includes(next)) {
      s.forms.push(next);
      say(s, `Neue Form entdeckt: ${form(next).name}.`);
    }
  }
  unlockRegions(s);
  return { ok: true };
}

// Melts two materials into a new one with averaged (rounded up) properties.
export function alloy(s, a, b) {
  if (!s.devices.includes('furnace') || a === b || !s.inventory[a] || !s.inventory[b]) return null;
  s.inventory[a]--;
  s.inventory[b]--;
  const id = `a_${[a, b].sort().join('_')}`;
  let m = material(s, id);
  if (!m) {
    const [x, y] = [material(s, a), material(s, b)];
    const props = Object.fromEntries(Object.keys(PROPS).map((p) => [p, Math.ceil((x.props[p] + y.props[p]) / 2)]));
    m = { id, name: `${x.stem ?? x.name}-${y.stem ?? y.name}-Legierung`, region: null, category: 'Legierung', props };
    s.world.materials.push(m);
  }
  s.inventory[id] = (s.inventory[id] ?? 0) + 1;
  knowledgeOf(s, id);
  say(s, `Legiert: ${label(s, id)}.`);
  return id;
}

export function fightBoss(s) {
  if (!s.regions.includes(BOSS.region)) return false;
  const have = new Set(s.items.flatMap((i) => i.types));
  const missing = BOSS.weak.filter((t) => !have.has(t));
  if (missing.length) {
    say(s, `${BOSS.name} wehrt dich ab. Er ist gleichzeitig anfällig für ${BOSS.weak.map((t) => DAMAGE.find((d) => d.id === t).name).join(' und ')}; dir fehlt noch etwas.`);
    return false;
  }
  s.won = true;
  say(s, `${BOSS.name} ist besiegt. Du hast die Gesetze dieser Welt gemeistert!`);
  return true;
}
