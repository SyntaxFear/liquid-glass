module.exports = async ({ open, ok, settle }) => {
  const run = async (scene, at, keys, want) => { const p = await open('mask/' + scene, { nogl: true, wait: 400 }), f = p.getByLabel('Plate'); await f.click(); await p.evaluate((n) => document.activeElement.setSelectionRange(n, n), at); for (const k of keys) await p.keyboard.press(k); const v = await f.inputValue(); ok(`${scene} at ${at}: ${keys.join(' ')} is ${want}`, v === want, v); await p.done() }
  await run('Plate', 0, ['Delete', 'x'], 'XB-123-CD')
  await run('Plate', 4, ['Delete', '9'], 'AB-193-CD')
  await run('Plate', 3, ['Delete', 'Delete', 'Delete', '7', '8', '9'], 'AB-789-CD')
  await run('Plate', 0, ['Delete', 'Delete', 'x', 'y'], 'XY-123-CD')
  await run('Plate', 7, ['Delete', 'Delete', 'e', 'f'], 'AB-123-EF')
  await run('Plate', 1, ['Backspace', 'x'], 'XB-123-CD')
  await run('Plate', 0, ['Delete', 'Delete', '9'], '__-923-CD')
  await run('Tax', 4, ['Delete', '0'], '12-3056789')
}
const first = module.exports
module.exports = async (x) => { await first(x); const p = await x.open('mask/Plate', { nogl: true, wait: 400 }), f = p.getByLabel('Plate'); await f.click(); await p.evaluate(() => document.activeElement.setSelectionRange(3, 6)); await p.keyboard.press('Delete'); await p.keyboard.type('789'); const v = await f.inputValue(); x.ok('the three digits marked, Delete, 789 is AB-789-CD', v === 'AB-789-CD', v); await p.done() }
