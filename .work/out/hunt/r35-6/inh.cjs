module.exports = async ({ open, ok, settle }) => {
  const T = { XCascader: 'main button', XMonth: 'main button', XIsland: 'main button', XNews: 'button[aria-label^="Notifications"]', XApps: 'main button', XAddress: '[role=combobox]' }
  for (const n in T) { const p = await open('inh/' + n, { nogl: true, width: 480, height: 640 }); await p.locator(T[n]).first().click(); await settle(p, 1000); await p.screenshot({ path: `${__dirname}/i-${n}.png` }); await p.done() }
  const p = await open('inh/Cols', { nogl: true, width: 760, height: 640 }); ok('not wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: `${__dirname}/i-Cols.png`, fullPage: true })
  // the tilt card: along its border no flicker
  const c = await p.locator('[data-tilt-card]').boundingBox(); await p.evaluate(() => { window.n = 0; const e = document.querySelector('[data-tilt-card]'); let was = 0; new MutationObserver(() => { const on = e.style.transform ? 1 : 0; if (on !== was) { was = on; window.n++ } }).observe(e, { attributeFilter: ['style'] }) })
  for (let i = 0; i < 20; i++) { await p.mouse.move(c.x + 2 + i * 3, c.y + 1); await settle(p, 40) } await settle(p, 300); const mid = await p.evaluate(() => window.n); await p.mouse.move(c.x + 40, c.y - 30); await settle(p, 900); ok('one lean, one rest', mid === 1 && (await p.evaluate(() => window.n)) === 2, [mid, await p.evaluate(() => window.n)].join())
  await p.done()
}
