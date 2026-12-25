import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from '../web/core.js';

const stock = (s) => {
  for (const r of g.REGIONS) if (s.regions.includes(r.id)) for (let i = 0; i < r.count; i++) g.gather(s, r.id);
};

// A player with perfect knowledge: tries every combination until the form works.
function make(s, formId) {
  stock(s);
  const form = g.FORMS.find((f) => f.id === formId);
  const owned = s.world.materials.filter((m) => s.inventory[m.id]);
  const fits = form.slots.map((sl) => owned.filter((m) => Object.entries(sl.needs).every(([p, v]) => m.props[p] >= v)));
  const wanted = { sword: 'shock', club: 'burn' }[formId];
  if (wanted) fits[0] = fits[0].filter((m) => g.damageTypes(s, m.id).includes(wanted));
  assert.ok(fits.every((l) => l.length), `seed ${s.world.seed}: no material for ${formId}`);
  // Deposits are limited: keep travelling until there is enough to fill every slot.
  const ids = fits.map((l) => l[0].id);
  const short = () => ids.some((id) => (s.inventory[id] ?? 0) < ids.filter((x) => x === id).length);
  for (let trip = 0; trip < 20 && short(); trip++) stock(s);
  const res = g.craft(s, formId, ids);
  assert.ok(res.ok, `seed ${s.world.seed}: ${formId}: ${res.error}`);
}

test('every world can be finished', () => {
  for (let seed = 0; seed < 500; seed++) {
    const s = g.newState(seed);
    for (const f of ['knife', 'rope', 'gauge', 'pick', 'furnace', 'wiring', 'lab', 'coat', 'boots', 'diver', 'shield', 'sword', 'club']) make(s, f);
    assert.equal(g.fightBoss(s), true, `seed ${seed}`);
  }
});

test('failure consumes materials and reveals the reason', () => {
  const s = g.newState('x');
  const weak = s.world.materials.find((m) => m.region === 'glade' && m.props.sharpness < 4);
  s.inventory[weak.id] = 2;
  assert.equal(g.craft(s, 'knife', [weak.id, weak.id]).ok, false);
  assert.equal(s.inventory[weak.id], 0);
  assert.equal(s.known[weak.id].props.sharpness, 'exact');
});

test('a weapon without a damage type still reveals something', () => {
  const s = g.newState('w');
  s.forms.push('sword');
  const dull = s.world.materials.find((m) => m.props.hardness >= 4 && !g.damageTypes(s, m.id).length);
  s.inventory[dull.id] = 2;
  s.known[dull.id] = { look: false, props: { sharpness: 'exact' } };
  assert.equal(g.craft(s, 'sword', [dull.id, dull.id]).ok, false);
  assert.equal(s.known[dull.id].props.conductivity, 'rough');
  assert.equal(s.known[dull.id].props.sharpness, 'exact');
  assert.equal(g.label(s, dull.id), dull.name);
});

test('same seed gives the same world', () => {
  assert.deepEqual(g.createWorld('abc'), g.createWorld('abc'));
  assert.notDeepEqual(g.createWorld('abc'), g.createWorld('abd'));
});

test('hand tests are rough, device tests are exact and cost a sample', () => {
  const s = g.newState('y');
  g.gather(s, 'glade');
  const id = Object.keys(s.inventory)[0];
  g.handTest(s, id, 'strike');
  assert.equal(s.known[id].props.hardness, 'rough');
  assert.equal(g.deviceTest(s, id, 'gauge'), false);
  s.devices.push('gauge');
  assert.equal(g.deviceTest(s, id, 'gauge'), true);
  assert.equal(s.known[id].props.hardness, 'exact');
  assert.equal(s.inventory[id], 0);
});

test('guaranteed materials do not sit at a fixed position', () => {
  let hits = 0;
  for (let seed = 0; seed < 1000; seed++) {
    const { props } = g.createWorld(seed).materials[0];
    if (props.sharpness >= 7 && props.hardness >= 7) hits++;
  }
  assert.ok(hits < 300, `first material was sharp and hard in ${hits} of 1000 worlds`);
});

test('deposits run out, grow back, and are smaller for strong materials', () => {
  const s = g.newState('z');
  const pool = s.world.materials.filter((m) => m.region === 'glade');
  const sizes = new Set(pool.map((m) => g.deposit(s, m.id).max));
  assert.ok(sizes.size > 1);
  for (let i = 0; i < 40; i++) g.gather(s, 'glade');
  for (const m of pool) assert.ok((s.inventory[m.id] ?? 0) < 40);
  const rare = pool.find((m) => g.deposit(s, m.id).max === 3);
  s.stock[rare.id] = { left: 0, since: s.day };
  s.day += 6;
  assert.equal(g.deposit(s, rare.id).left, 1);
});

test('a save from before deposits existed still works', () => {
  const s = g.newState('old');
  delete s.stock;
  delete s.day;
  g.gather(s, 'glade');
  assert.equal(s.day, 1);
});

test('a name is only learned by examining or testing', () => {
  const s = g.newState('n');
  g.gather(s, 'glade');
  const [id, other] = Object.keys(s.inventory);
  const { name } = g.material(s, id);
  assert.ok(!s.log.join().includes(name));
  assert.equal(g.label(s, id), 'Unbekannter Fund 1');
  g.handTest(s, id, 'look');
  assert.equal(g.label(s, id), name);
  assert.ok(s.log[0].includes(name));
  assert.equal(g.label(s, other), 'Unbekannter Fund 2');
});

test('names fit their category', () => {
  for (let seed = 0; seed < 300; seed++) {
    const { materials } = g.createWorld(seed);
    assert.equal(new Set(materials.map((m) => m.name)).size, materials.length);
    for (const m of materials) {
      assert.ok(g.FANTASY.includes(m.name) || g.ENDINGS[m.category].some((e) => m.name.endsWith(e)), `${m.name} is no ${m.category}`);
    }
  }
});
