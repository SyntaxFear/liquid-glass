module.exports = async ({ open, ok, settle }) => {
  for (const [n, key] of [['Read', 'PageUp'], ['Read', 'ArrowUp'], ['Song', 'PageUp']]) {
    const p = await open('words/' + n, { nogl: true }); await settle(p, 600); const top = () => p.evaluate(() => Math.round(document.querySelector('[data-sung]').closest('[data-slot=scroll-area-viewport]').scrollTop))
    await p.keyboard.press('Tab'); await p.keyboard.press(key); await settle(p, 700); const a = await top(); await p.evaluate(() => window.time(52)); await settle(p, 1500); const b = await top()
    ok(`${n}, ${key}: it stays where it was scrolled to as the next line comes`, a === b, `${a} ${b}`); await settle(p, 3200); ok('and goes on after four seconds', (await top()) !== b, await top()); await p.done()
  }
  const p = await open('words/Langs', { nogl: true, height: 1200 }); const q = await p.evaluate(() => Object.fromEntries('ka is mk be hy sq de'.split(' ').map((l) => { const e = [...document.getElementById(l).querySelectorAll('*')].find((x) => /open-quote/.test(getComputedStyle(x, '::before').content)); return [l, getComputedStyle(e).quotes] })))
  for (const l of ['ka', 'is', 'mk']) ok(l + ' has its own marks', /„/.test(q[l]), q[l]); for (const l of ['be', 'hy', 'sq']) ok(l + ' has its own marks', /«/.test(q[l]), q[l]); ok('de: those of the browser', q.de === 'auto', q.de); await p.done()
}
