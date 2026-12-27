import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const code = ['identities.js', 'moments.js', 'play.js', 'core.js']
  .map((p) => readFileSync(new URL(p, import.meta.url), 'utf8'))
  .join('\n');
function load(old = null, fetch) {
  const localStorage = {
    getItem: (k) => (k === 'alter2-sampler-20261227' ? old : null),
    setItem(k, v) {
      this[k] = v;
    },
  };
  const context = vm.createContext({
    window: {},
    localStorage,
    document: { getElementById: () => ({}) },
    setTimeout,
    clearTimeout,
    fetch,
    AbortController,
  });
  vm.runInContext(code, context);
  return (s) => vm.runInContext(s, context);
}
test('Every choice has a unique response and a playable experiment', () => {
  const run = load();
  const lines = new Set();
  for (const id of run('preferred')) {
    run('state.active=' + JSON.stringify(id));
    const scenes = new Set();
    for (let i = 0; i < 4; i++) {
      scenes.add(run('deal().question'));
      for (let j = 0; j < 3; j++) {
        run('deck().answer=' + j);
        lines.add(run('deal().chosen[1]'));
        assert.ok(run('deal().task.length>12'));
        run('deck().alternative=1');
        assert.equal(run('deal().off'), true);
        run('deck().alternative=0');
      }
      run('advance()');
    }
    assert.equal(scenes.size, 4);
  }
  assert.equal(lines.size, 72);
});
test('A change of date deals a different scene but preserves an accepted experiment', () => {
  const run = load();
  const first = run('deal().question');
  run('deck().day--;');
  assert.notEqual(run('deal().question'), first);
  const started = run('deal().question');
  run('playState.quest={id:current().id};deck().day--');
  assert.equal(run('deal().question'), started);
});
test('The old preview key, a saved thought and the custom identity still work', () => {
  const run = load(
    JSON.stringify({
      worlds: {},
      custom: [{ id: 'mine', name: 'Test', template: 'love' }],
      active: 'mine',
      archive: [{ identity: 'Test', body: 'My thought' }],
    }),
  );
  assert.equal(run('keyOf(current())'), 'love');
  assert.ok(run('keeps(current(),"My thought")'));
  assert.ok(run('deal().options.length===3'));
  assert.ok(run('intro(current()).length>0'));
});
test('Themes cover all six identities without switching the player', () => {
  const run = load();
  assert.equal(run('detect("I dread networking")'), 'room');
  assert.ok(run('base.every(w=>Object.keys(themes).every(t=>borrowed(w,t).length>15))'));
  assert.equal(run('current().id'), 'unbothered');
});
test('Session key stays out of storage and a mocked model response is readable', async () => {
  const run = load(null, async () => ({
    ok: true,
    json: async () => ({ candidates: [{ content: { parts: [{ text: 'Test answer' }] } }] }),
  }));
  assert.equal(await run("apiKey='mock-key';generate('test')"), 'Test answer');
  assert.ok(run("save();!localStorage[KEY].includes('mock-key')"));
});
