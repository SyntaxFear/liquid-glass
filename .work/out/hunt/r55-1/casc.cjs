module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'casc' + (process.env.PATCH ? 'P' : '')), { step } = L
  for (const [w, t, th] of [[1280, false, 'light'], [390, true, 'dark']]) {
  const p = await open('lib1/Library', { nogl: w === 1280, width: w, height: 800, touch: t, wait: 1200, theme: th })
  const cut = () => p.evaluate(() => [...document.querySelectorAll('[role=option] .truncate')].map(e => `${e.textContent}:${e.scrollWidth > e.clientWidth ? 'cut' : 'whole'}`).join(', '))
  const press = (q) => t ? q.tap() : q.click()
  await press(p.getByText('Find', { exact: true }).first()); await press(p.getByRole('button', { name: 'Shelf' })); await settle(p, 900); const s = await cut(); ok(`${w}: the one list shows its names whole`, !/cut/.test(s), s); await step(p, 'open')
  await press(p.getByRole('option', { name: 'Home and garden' })); await step(p, 'second', 250); await step(p, 'second', 900); console.log(await cut()); await p.keyboard.press('ArrowLeft'); await step(p, 'back'); await p.keyboard.press('Escape'); await p.done() }
  L.sheet(4, 480) }
