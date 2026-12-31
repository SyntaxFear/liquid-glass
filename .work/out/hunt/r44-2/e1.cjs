const { slow, mode, frames } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const want = 'const a = 1\nfunction add(x, y) {\n  return [x + y]\n}'
  for (const m of ['raf', 'transition', 'deferred', 'late']) {
    const p = await open('e1/Editor', { nogl: true }); await mode(p, m); await slow(p, 4); const t = p.locator('textarea')
    await t.click(); await p.keyboard.press('Control+End'); await p.keyboard.type('function add(x, y) {\nreturn [x + y]', { delay: 12 }); await settle(p, 600)
    const v = () => p.evaluate(() => [window.value, document.querySelector('textarea').value, [...document.querySelectorAll('[data-line]')].map((e) => e.textContent.replace(/\n$/, '')).join('\n')])
    let a = await v(); ok(`editor ${m}: typed quickly`, a.every((x) => x === want), JSON.stringify(a))
    await p.keyboard.press('Control+Home'); await p.keyboard.type('let b = 2;', { delay: 8 }); await p.keyboard.press('Enter'); await p.keyboard.press('Tab'); await p.keyboard.type('c()', { delay: 8 }); await settle(p, 600); a = await v(); ok(`editor ${m}: and in the middle`, a.every((x) => x === 'let b = 2;\n  c()' + want), JSON.stringify(a))
    for (let i = 0; i < 12; i++) await p.keyboard.press('Backspace'); await settle(p, 600); a = await v(); console.log(m, JSON.stringify(a[0]), a[0] === a[1] && a[1] === a[2])
    if (m === 'raf') { for (let i = 0; i < 60; i++) await p.keyboard.press('Control+z'); await settle(p, 500); a = await v(); console.log('undone', JSON.stringify(a[0]), a[0] === a[1] && a[1] === a[2]); ok('editor rests', (await frames(p)) === '0 0', await frames(p)) }
    await p.done()
  }
  const p = await open('e1/Long', { nogl: true }); await slow(p, 4); await p.locator('textarea').click(); await p.keyboard.press('Control+End'); await settle(p, 500); const t0 = Date.now(); await p.keyboard.type('\nconst end = [1, (2)]', { delay: 30 }); console.log('ms', Date.now() - t0); await settle(p, 1200)
  ok('long: typed at the end', await p.evaluate(() => window.value.endsWith('0 }\nconst end = [1, (2)]') || window.value.slice(-40)) === true, await p.evaluate(() => window.value.slice(-40)))
  ok('long: the caret is in sight', await p.evaluate(() => { const r = [...document.querySelectorAll('[data-line]')].at(-1).getBoundingClientRect(), b = document.querySelector('.font-mono').getBoundingClientRect(); return r.bottom <= b.bottom + 1 && r.top >= b.top }))
  for (let i = 0; i < 6; i++) await p.keyboard.press('PageUp'); await settle(p, 500); ok('long: six pages up, in sight', await p.evaluate(() => { const r = document.querySelector('[data-now]').getBoundingClientRect(), b = document.querySelector('.font-mono').getBoundingClientRect(); return r.bottom <= b.bottom + 1 && r.top >= b.top - 1 })); await p.done()
}
