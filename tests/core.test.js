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
  const res = g.craft(s, formId, fits.map((l) => l[0].id));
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
