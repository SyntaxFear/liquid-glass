module.exports = async ({ open }) => {
  for (const [f, x] of [['sheet', { phone: true }], ['side', { width: 900, height: 800 }]]) {
  const p = await open('forms&on&f=' + f, { nogl: true, ...x }); p.setDefaultTimeout(6000)
  const st = () => p.evaluate(() => { const b = document.querySelector('[data-h=tel] button'), r = b.getBoundingClientRect(), e = document.elementFromPoint(r.x + 5, r.y + 5); return JSON.stringify({ tel: [r.x, r.y].map(Math.round), top: e && (e.dataset.slot + ' ' + e.tagName + ' ' + !!e.closest('[data-h=tel]')), vh: innerHeight, pop: [...document.querySelectorAll('[role=dialog]')].map((d) => d.dataset.slot + (d.hasAttribute('data-open') ? '+' : '-') + Math.round(d.getBoundingClientRect().y)), focus: document.activeElement.getAttribute('aria-label') ?? document.activeElement.tagName }) })
  const tel = p.locator('[data-h=tel] button').first(), stay = p.locator('[data-h=stay] button').last()
  await tel.scrollIntoViewIfNeeded(); await p.waitForTimeout(300); console.log(f, 'before', await st())
  await stay.click(); await p.waitForTimeout(900); console.log('open', await st()); await p.screenshot({ path: __dirname + `/s-${f}-stay.png` })
  await p.keyboard.press('Escape'); await p.waitForTimeout(1200); console.log('shut', await st()); await p.screenshot({ path: __dirname + `/s-${f}-shut.png` })
  await tel.click().then(() => 0, (e) => console.log('CLICK', e.message.slice(0, 1500))); await p.waitForTimeout(700); console.log('tel', await st()); await p.screenshot({ path: __dirname + `/s-${f}-tel.png` })
  await p.keyboard.press('Escape'); await p.waitForTimeout(400)
  await p.locator('button[type=submit]').click(); await p.waitForTimeout(700); await p.screenshot({ path: __dirname + `/s-${f}-bad.png` }); console.log('bad', await st())
  await p.close() }
}
