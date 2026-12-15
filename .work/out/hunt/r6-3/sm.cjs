module.exports = async ({ open }) => {
  const S = __dirname + '/', T = process.argv[2]
  const box = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => { const r = e.getBoundingClientRect(); return `${e.getAttribute('aria-label') || e.innerText.slice(0, 12)} ${Math.round(r.width)}x${Math.round(r.height)}` }), sel)
  let p = await open('row', { width: 700, height: 200 }); console.log('row', await box(p, 'button')); await p.screenshot({ path: `${S}row-${T}.png` }); await p.context().close()
  p = await open('column', { width: 700, height: 520, theme: 'dark' }); await p.waitForTimeout(1500); console.log('column', await p.evaluate(() => [...document.querySelector('#root > div > div').children].map((e) => e.getAttribute('aria-label') + ' ' + Math.round(e.getBoundingClientRect().width)))); await p.screenshot({ path: `${S}column-${T}.png` }); await p.context().close()
  for (const [name, touch] of [['Menu', 0], ['Dropdown', 1]]) {
    p = await open('asks', { width: touch ? 360 : 900, height: 600, touch: !!touch }); const hit = (l) => (touch ? l.tap() : l.click())
    await hit(p.getByRole('button', { name })); await p.waitForTimeout(2500); await hit(p.getByText('Delete the board')); await p.waitForTimeout(4000)
    console.log(name, 'dialog open; menu still there:', await p.evaluate(() => [...document.querySelectorAll('[role=menu]')].map((m) => [m.hasAttribute('data-open'), m.getBoundingClientRect().height, m.querySelector('[aria-busy]')?.innerText])))
    await p.screenshot({ path: `${S}asks-${name}-${T}.png` }); await hit(p.getByRole('button', { name: 'Cancel' })); await p.waitForTimeout(3000)
    console.log('  after Cancel', await p.evaluate(() => [document.querySelectorAll('[role=menu]').length, document.activeElement?.innerText || document.activeElement?.tagName, document.querySelector('output').innerText])); await p.context().close()
  }
}
