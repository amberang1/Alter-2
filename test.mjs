import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = ['identities.js', 'moments.js', 'core.js']
  .map((file) => readFileSync(new URL(file, import.meta.url), 'utf8'))
  .join('\n');
function context() {
  const ctx = vm.createContext({
    window: {},
    document: { getElementById: () => ({}) },
    localStorage: {
      getItem() {
        return null;
      },
      setItem() {},
    },
  });
  vm.runInContext(source, ctx);
  return (code) => vm.runInContext(code, ctx);
}
test('Five periods and fifteen different moments per built-in life', () => {
  const run = context();
  assert.equal(run('new Set(base.flatMap(w=>phases.flatMap((_,i)=>scenesFor(w,i)))).size'), 90);
  assert.equal(run('[4,5,10,12,18,22].map(h=>phase(new Date(2026,0,1,h))).join()'), '4,0,1,2,3,4');
});
test('One linked event per day and no more after the fifth day', () => {
  const run = context();
  for (let i = 0; i < 6; i++) {
    run('base.forEach(w=>record(w).started=dayNumber()-' + i + ')');
    assert.equal(
      run('base.every(w=>calendar(w).length===w.calendar.length+' + (i < 5 ? 1 : 0) + ')'),
      true,
    );
    if (i < 5)
      assert.equal(
        run(
          'base.every(w=>inbox(w)[0].event===calendar(w)[0][1] && inbox(w)[0].reply && inbox(w)[0].photo ? true:false)',
        ),
        true,
      );
  }
});
test('Another moment stays independent across periods and identities', () => {
  const run = context();
  run('const before=base.map(w=>phases.map((_,i)=>scene(w,i))); nextScene(base[0],0)');
  assert.equal(
    run(
      'scene(base[0],0)!==before[0][0]&&scene(base[0],1)===before[0][1]&&scene(base[1],0)===before[1][0]',
    ),
    true,
  );
});
