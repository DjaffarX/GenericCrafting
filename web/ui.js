import * as g from './core.js';

const KEY = 'generic-crafting-v1';
const $ = (id) => document.getElementById(id);
const randomSeed = () => Math.random().toString(36).slice(2, 8);

let state = load();
let selected = null;
let formId = 'knife';
let slots = [];
let error = '';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.world) return saved;
  } catch { /* a broken or blocked save starts a new world */ }
  return g.newState(randomSeed());
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* play on without saving */ }
}

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const button = (text, onclick, props = {}) =>
  el('button', { textContent: text, onclick: () => { error = ''; onclick(); save(); render(); }, ...props });

const count = (id) => state.inventory[id] ?? 0;

function renderRegions() {
  $('regions').replaceChildren(...g.REGIONS.map((r) => {
    const open = state.regions.includes(r.id);
    return el('div', {}, open
      ? button(`${r.name}: sammeln`, () => g.gather(state, r.id))
      : el('span', { className: 'dim', textContent: `🔒 ${r.name} – ${r.hint}` }));
  }));
  const boss = state.regions.includes(g.BOSS.region);
  if (boss && !state.won) $('regions').append(button(`${g.BOSS.name} herausfordern`, () => g.fightBoss(state), { className: 'primary' }));
}

function renderMaterials() {
  const found = state.world.materials.filter((m) => state.known[m.id]);
  $('materials').replaceChildren(...(found.length
    ? found.map((m) => button(`${m.name} ×${count(m.id)} · ${g.knowledge(state, m.id)} %`, () => { selected = m.id; },
      { className: selected === m.id ? 'selected' : '' }))
    : [el('p', { className: 'dim', textContent: 'Noch nichts gefunden. Geh sammeln!' })]));
}

function renderDetail() {
  if (!selected) return $('detail').replaceChildren();
  const m = g.material(state, selected);
  const k = state.known[m.id];
  const rows = Object.entries(g.PROPS).map(([p, name]) => {
    const level = k.props[p];
    const value = level === 'exact' ? String(m.props[p]) : level === 'rough' ? g.range(m.props[p]) : '?';
    return el('tr', {}, el('td', { textContent: name }), el('td', { textContent: value, className: level ? '' : 'dim' }));
  });
  const parts = [
    el('h3', { textContent: m.name }),
    el('p', { className: 'dim', textContent: `Art: ${k.look ? m.category : 'unbekannt'} · Wissen: ${g.knowledge(state, m.id)} %` }),
    el('div', {}, el('strong', { textContent: 'Von Hand: ' }), ...g.HAND_TESTS.map((t) => button(t.name, () => g.handTest(state, m.id, t.id)))),
  ];
  const devices = g.DEVICES.filter((d) => state.devices.includes(d.id));
  if (devices.length) {
    parts.push(el('div', {}, el('strong', { textContent: 'Genau (1 Probe): ' }),
      ...devices.map((d) => button(d.name, () => g.deviceTest(state, m.id, d.id), { disabled: !count(m.id) }))));
  }
  if (Object.values(k.props).includes('exact')) {
    const types = g.DAMAGE.filter((d) => Object.keys(d.needs).every((p) => k.props[p] === 'exact') && g.damageTypes(state, m.id).includes(d.id));
    if (types.length) parts.push(el('p', { textContent: `Als Waffe: ${types.map((t) => t.name).join(', ')}` }));
  }
  parts.push(el('table', {}, ...rows));
  $('detail').replaceChildren(...parts);
}

function choice(value, onChange) {
  const select = el('select', {}, el('option', { value: '', textContent: '– Material –' }),
    ...state.world.materials.filter((m) => count(m.id)).map((m) => el('option', { value: m.id, textContent: `${m.name} (${count(m.id)})` })));
  select.value = count(value) ? value : '';
  select.onchange = () => { onChange(select.value); render(); };
  return select;
}

function needsText(needs) {
  const list = Object.entries(needs).map(([p, v]) => `${g.PROPS[p]} ≥ ${v}`);
  return list.length ? list.join(', ') : 'beliebig';
}

let mix = ['', ''];

function renderBench() {
  const forms = g.FORMS.filter((f) => state.forms.includes(f.id));
  const form = g.FORMS.find((f) => f.id === formId);
  const parts = [el('div', {}, ...forms.map((f) => button(f.name, () => { formId = f.id; slots = []; },
    { className: f.id === formId ? 'selected' : '' })))];
  form.slots.forEach((s, i) => parts.push(el('label', {}, el('span', { textContent: s.name }),
    choice(slots[i], (v) => { slots[i] = v; }), el('div', { className: 'dim', textContent: needsText(s.needs) }))));
  if (form.weapon) parts.push(el('p', { className: 'dim', textContent: `Die Schadensart kommt vom Material im Slot „${form.slots[0].name}“.` }));
  parts.push(button('Herstellen', () => {
    const res = g.craft(state, formId, form.slots.map((_, i) => slots[i] ?? ''));
    error = res.ok ? '' : res.error;
  }, { className: 'primary' }));
  if (error) parts.push(el('p', { className: 'error', textContent: error }));
  if (state.devices.includes('furnace')) {
    parts.push(el('h3', { textContent: 'Legieren (Ofen)' }),
      choice(mix[0], (v) => { mix[0] = v; }), choice(mix[1], (v) => { mix[1] = v; }),
      button('Legieren', () => { if (!g.alloy(state, ...mix)) error = 'Wähle zwei verschiedene Materialien.'; }));
  }
  $('bench').replaceChildren(...parts);
}

function renderOwned() {
  const items = state.items.map((i) => el('div', {
    textContent: i.types.length ? `${i.label} (${i.types.map((t) => g.DAMAGE.find((d) => d.id === t).name).join(', ')})` : i.label,
  }));
  const recipes = state.recipes.map((r) => button(
    `↻ ${g.material(state, r.ids[0]).name}-${g.FORMS.find((f) => f.id === r.form).name}`,
    () => { const res = g.craft(state, r.form, r.ids); error = res.ok ? '' : res.error; },
    { title: r.ids.map((id) => g.material(state, id).name).join(' + ') }));
  $('owned').replaceChildren(...items, ...(recipes.length ? [el('h3', { textContent: 'Rezepte' }), ...recipes] : []));
}

function render() {
  $('seed').textContent = `Welt: ${state.world.seed}`;
  $('goal').textContent = state.won
    ? '🏆 Geschafft! Starte eine neue Welt mit neuen Naturgesetzen.'
    : `Ziel: Erschließe alle Regionen und besiege den Kesselwächter. Finde heraus, was die Materialien dieser Welt können.`;
  renderRegions();
  renderMaterials();
  renderDetail();
  renderBench();
  renderOwned();
  $('log').replaceChildren(...state.log.map((t) => el('li', { textContent: t })));
}

$('new-world').onclick = () => {
  if (!confirm('Aktuellen Spielstand verwerfen und eine neue Welt beginnen?')) return;
  state = g.newState(randomSeed());
  selected = null;
  formId = 'knife';
  slots = [];
  mix = ['', ''];
  error = '';
  save();
  render();
};

render();
