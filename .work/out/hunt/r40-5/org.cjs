module.exports = async ({ open, ok }) => {
  for (const width of [320, 390, 480, 600, 700, 768, 820, 900, 1024, 1280]) { const p = await open('org/Pad', { nogl: true, width, height: 800, wait: 400 }); for (const c of ['', 'p-4', 'p-6', 'p-8', 'px-4 py-6']) { await p.evaluate((c) => window.cls(c), c); await p.waitForTimeout(350)
    const r = await p.evaluate(() => { const b = document.querySelector('[data-box]>*'), q = b.getBoundingClientRect(), s = getComputedStyle(b); const cards = [...b.querySelectorAll('[data-card]')].map((e) => e.getBoundingClientRect()); return { page: document.documentElement.scrollWidth, right: Math.round(q.right - parseFloat(s.paddingRight) - Math.max(...cards.map((c) => c.right))), left: Math.round(Math.min(...cards.map((c) => c.left)) - q.left - parseFloat(s.paddingLeft)) } })
    ok(`${width} [${c}]`, r.page <= width && r.right >= -1 && r.left >= -1, JSON.stringify(r)) } await p.done() }
  const p = await open('org/Ends', { nogl: true, width: 900 })
  const at = () => p.evaluate(() => [document.activeElement.getAttribute('data-value') ?? document.activeElement.textContent.slice(0, 14), document.querySelector('output').textContent, document.querySelectorAll('[role=treeitem]').length])
  await p.click('text=before'); await p.keyboard.press('Tab'); console.log('tab', await at()); for (const k of ['End', 'ArrowDown', 'Enter', 'Home', 'ArrowUp', 'Enter', 'End', 'Enter']) { await p.keyboard.press(k); await p.waitForTimeout(80); console.log(k, await at()) }
  await p.evaluate(() => window.items('last')); await p.waitForTimeout(500); console.log('last away', await at()); await p.keyboard.press('End'); console.log('End', await at())
  await p.evaluate(() => window.items('one')); await p.waitForTimeout(500); console.log('one', await at()); await p.keyboard.press('Tab'); console.log(await at())
  await p.click('[data-card=ada]'); console.log('press', await at()); await p.evaluate(() => window.items('none')); await p.waitForTimeout(400); console.log('none', await at()); await p.evaluate(() => window.items('all')); await p.waitForTimeout(700); console.log('all', await at(), await p.evaluate(() => document.querySelectorAll('svg[data-lines] path[d]').length))
  await p.click('[data-card=gus]'); await p.waitForTimeout(400); console.log('gus', await at()); await p.done()
}
