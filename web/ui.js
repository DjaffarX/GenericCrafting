import * as g from './core.js';
import { drawScene, hue, icon } from './art.js';

const KEY = 'generic-crafting-v1';
const $ = (id) => document.getElementById(id);
const randomSeed = () => Math.random().toString(36).slice(2, 8);
const fresh = () => ({ selected: null, formId: 'knife', slots: [], active: 0, error: '', place: 'glade' });

let state = load();
let view = fresh();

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

const button = (content, onclick, props = {}) => {
  const node = el('button', { type: 'button', onclick: () => { view.error = ''; onclick(); save(); render(); }, ...props });
  node.append(...[content].flat());
  return node;
};

const count = (id) => state.inventory[id] ?? 0;

const WORK_MS = 1200;

// Shows a short progress bar, then does the work. The page takes no input meanwhile.
function work(text, action) {
  const box = $('progress');
  if (!box.hidden) return;
  const blocked = document.querySelectorAll('header, nav, main');
  box.querySelector('span').textContent = text;
  box.style.setProperty('--work', `${WORK_MS}ms`);
  box.hidden = false;
  blocked.forEach((node) => { node.inert = true; });
  setTimeout(() => {
    box.hidden = true;
    blocked.forEach((node) => { node.inert = false; });
    action();
    save();
    render();
  }, WORK_MS);
}

function forge(formId, ids) {
  work('Schmieden …', () => {
    const res = g.craft(state, formId, ids);
    view.error = res.ok ? '' : res.error;
  });
}
const byId = (list, id) => list.find((x) => x.id === id);
const damageName = (id) => byId(g.DAMAGE, id).name;

// The category, and with it the shape of the icon, stays secret until the material was looked at.
const materialIcon = (id) => {
  const m = g.material(state, id);
  return el('img', { src: icon(state.known[id]?.look ? m.category : 'unknown', hue(m.name)), alt: '' });
};
const formIcon = (id) => el('img', { src: icon(id), alt: '' });

function renderStage() {
  const region = byId(g.REGIONS, view.place);
  const atBoss = view.place === g.BOSS.region && !state.won;
  drawScene($('scene'), view.place, atBoss);
  $('place').textContent = atBoss ? `${region.name} · ${g.BOSS.name}` : region.name;
  $('actions').replaceChildren(button('Sammeln', () => {
    const { place } = view;
    work('Sammeln …', () => g.gather(state, place));
  }, { className: 'primary' }));
  if (atBoss) $('actions').append(button('Kämpfen', () => g.fightBoss(state), { className: 'primary' }));
  $('map').replaceChildren(...g.REGIONS.map((r) => (state.regions.includes(r.id)
    ? button(r.name, () => { view.place = r.id; }, { className: r.id === view.place ? 'here' : '' })
    : button(r.name, () => { view.error = ''; state.log.unshift(`${r.name} ist noch versperrt. Du brauchst: ${r.hint}.`); },
      { className: 'locked', title: `Versperrt: ${r.hint}` }))));
  const lines = state.log.length ? state.log : ['Du erwachst auf einer fremden Lichtung, mit leeren Händen. Sieh dich um!'];
  $('log').replaceChildren(...lines.map((t) => el('li', { textContent: t })));
  $('log').scrollTop = 0;
}

function pickMaterial(id) {
  view.selected = id;
  const form = byId(g.FORMS, view.formId);
  if (view.active === null || !count(id)) return;
  view.slots[view.active] = id;
  const next = form.slots.findIndex((_, i) => !view.slots[i]);
  view.active = next < 0 ? null : next;
}

function renderBag() {
  const found = state.world.materials.filter((m) => state.known[m.id]);
  const cells = found.map((m) => button([materialIcon(m.id), el('i', { textContent: count(m.id) })], () => pickMaterial(m.id), {
    className: `slot${view.selected === m.id ? ' selected' : ''}`,
    title: `${g.label(state, m.id)} · Wissen ${g.knowledge(state, m.id)} %`,
    ariaLabel: `${g.label(state, m.id)}, ${count(m.id)} Stück`,
  }));
  while (cells.length < 12) cells.push(el('button', { className: 'slot empty', disabled: true, ariaLabel: 'Leeres Fach' }));
  $('bag').replaceChildren(el('div', { className: 'slots' }, ...cells));
}

function statRow(m, prop, level) {
  const value = m.props[prop];
  const [low, high] = value <= 3 ? [0, 3] : value <= 6 ? [4, 6] : [7, 10];
  const pips = el('span', { className: 'pips' }, ...Array.from({ length: 10 }, (_, i) => el('span', {
    className: level === 'exact' ? (i < value ? 'on' : '') : level === 'rough' ? (i < low ? 'on' : i < high ? 'maybe' : '') : '',
  })));
  const text = level === 'exact' ? String(value) : level === 'rough' ? '~' : '?';
  const label = level === 'rough' ? g.range(value) : text;
  return el('div', { className: `stat${level ? '' : ' dim'}`, title: `${g.PROPS[prop]}: ${label}` },
    el('span', { textContent: g.PROPS[prop] }), pips, el('b', { textContent: text }));
}

// Alloys have no deposit in the world.
function depositLine(m) {
  if (!m.region) return [];
  const d = g.deposit(state, m.id);
  return [el('p', {
    className: 'dim small',
    textContent: `Vorkommen: ${d.left} von ${d.max} · Nachschub ${d.every === 1 ? 'täglich' : `alle ${d.every} Tage`}`,
  })];
}

function renderDetail() {
  if (!view.selected) {
    return $('detail').replaceChildren(el('p', { className: 'dim center', textContent: 'Wähle ein Fundstück, um es zu untersuchen.' }));
  }
  const m = g.material(state, view.selected);
  const k = state.known[m.id];
  const parts = [
    el('div', { className: 'title' }, materialIcon(m.id), el('div', {}, el('h3', { textContent: g.label(state, m.id) }),
      el('div', { className: 'dim small', textContent: `${k.look ? m.category : 'Unbekannte Art'} · Wissen ${g.knowledge(state, m.id)} %` }))),
    ...depositLine(m),
    el('div', { className: 'tests' }, ...g.HAND_TESTS.map((t) => button(t.name, () => work(`${t.name} …`, () => g.handTest(state, m.id, t.id))))),
  ];
  const devices = g.DEVICES.filter((d) => state.devices.includes(d.id));
  if (devices.length) {
    parts.push(el('p', { className: 'small', textContent: 'Genau prüfen (kostet 1 Probe):' }), el('div', { className: 'tests' },
      ...devices.map((d) => button(d.name, () => work(`${d.name} …`, () => g.deviceTest(state, m.id, d.id)), { disabled: !count(m.id) }))));
  }
  const types = g.damageTypes(state, m.id).filter((t) => Object.keys(byId(g.DAMAGE, t).needs).every((p) => k.props[p] === 'exact'));
  if (types.length) parts.push(el('p', { textContent: `Als Waffe: ${types.map(damageName).join(', ')}` }));
  parts.push(...Object.keys(g.PROPS).map((p) => statRow(m, p, k.props[p])));
  $('detail').replaceChildren(...parts);
}

const needsText = (needs) => Object.entries(needs).map(([p, v]) => `${g.PROPS[p]} ${v}+`).join(', ') || 'beliebig';

function chooseForm(id) {
  view.formId = id;
  view.slots = [];
  view.active = 0;
}

function renderBench() {
  const form = byId(g.FORMS, view.formId);
  const parts = [el('div', { className: 'slots forms' }, ...g.FORMS.filter((f) => state.forms.includes(f.id)).map((f) => button(formIcon(f.id),
    () => chooseForm(f.id), { className: `slot${f.id === view.formId ? ' selected' : ''}`, title: f.name, ariaLabel: f.name })))];
  parts.push(el('h3', { className: 'center', textContent: form.name }));
  form.slots.forEach((slot, i) => {
    const id = view.slots[i] && count(view.slots[i]) ? view.slots[i] : null;
    const box = button(id ? materialIcon(id) : [], () => {
      view.slots[i] = null;
      view.active = i;
    }, { className: `slot${view.active === i ? ' selected' : ''}`, ariaLabel: `Fach ${slot.name}` });
    parts.push(el('div', { className: 'recipe' }, box, el('div', {},
      el('div', { textContent: id ? `${slot.name}: ${g.label(state, id)}` : slot.name }),
      el('div', { className: 'dim small', textContent: needsText(slot.needs) }))));
  });
  parts.push(el('p', { className: 'dim small', textContent: 'Erst ein Fach wählen, dann ein Material in der Tasche.' }));
  if (form.weapon) parts.push(el('p', { className: 'dim small', textContent: `Die Schadensart kommt vom Material im Fach „${form.slots[0].name}“.` }));
  parts.push(el('div', { className: 'center' }, button('Schmieden', () => {
    const ids = form.slots.map((_, i) => view.slots[i] ?? '');
    if (ids.every((id) => id && count(id))) forge(view.formId, ids);
    else view.error = 'Fülle zuerst alle Fächer.';
  }, { className: 'primary' })));
  if (view.error) parts.push(el('p', { className: 'error', textContent: view.error }));
  if (state.devices.includes('furnace')) {
    const pair = view.slots.filter(Boolean);
    parts.push(el('div', { className: 'center' }, button('Fächer 1 und 2 legieren', () => {
      const [a, b] = view.slots;
      work('Legieren …', () => {
        if (!g.alloy(state, a, b)) view.error = 'Lege zwei verschiedene Materialien in die ersten beiden Fächer.';
      });
    }, { disabled: pair.length < 2 })));
  }
  $('bench').replaceChildren(...parts);
}

function renderOwned() {
  const items = state.items.map((item) => el('div', {
    className: 'slot', title: item.types.length ? `${g.itemName(state, item)} (${item.types.map(damageName).join(', ')})` : g.itemName(state, item),
  }, formIcon(item.form)));
  const recipes = state.recipes.map((r) => {
    const name = g.itemName(state, { form: r.form, material: r.ids[0] });
    return button(`↻ ${name}`, () => forge(r.form, r.ids), { title: r.ids.map((id) => g.label(state, id)).join(' + ') });
  });
  $('owned').replaceChildren(
    items.length ? el('div', { className: 'slots' }, ...items) : el('p', { className: 'dim center', textContent: 'Noch nichts geschmiedet.' }),
    ...(recipes.length ? [el('h3', { textContent: 'Rezepte' }), el('div', { className: 'tests' }, ...recipes)] : []));
}

function render() {
  $('seed').textContent = `${state.won ? '🏆 Welt gemeistert' : `Welt ${state.world.seed}`} · Tag ${state.day ?? 0}`;
  renderStage();
  renderBag();
  renderDetail();
  renderBench();
  renderOwned();
}

$('new-world').onclick = () => {
  if (!confirm('Aktuellen Spielstand verwerfen und eine neue Welt beginnen?')) return;
  state = g.newState(randomSeed());
  view = fresh();
  save();
  render();
};

render();
