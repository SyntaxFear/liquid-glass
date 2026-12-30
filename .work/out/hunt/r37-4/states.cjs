module.exports = async ({ open, ok, settle }) => {
  const wd = +(process.env.W || 1000), th = process.env.TH || 'light', t = wd < 500
  const p = await open('school/App', { theme: th, width: wd, height: 844, touch: t, timeout: 30000 }), B = (n, e) => p.getByRole('button', { name: n, exact: e }), hit = async (l) => { await l.first().scrollIntoViewIfNeeded(); await settle(p, 300); const b = await l.first().boundingBox(); t ? await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) : await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await settle(p, 1500) }
  const go = async (x) => { await p.evaluate((x) => { location.hash = x }, x); await settle(p, 1800) }, shot = (n) => p.screenshot({ path: `${__dirname}/s-${n}-${th}-${wd}.png` })
  const parts = (process.env.ONLY || 'a,b,c,d,e').split(',')
  if (parts.includes('a')) { await hit(p.getByText('Swing', { exact: true })); await shot('voted'); await hit(B(/Vera/)); await shot('story'); await p.keyboard.press('Escape'); await settle(p, 500) }
  if (parts.includes('b')) { await go('gallery'); await hit(B('Add to the wall')); await shot('radial'); await p.keyboard.press('Escape'); await settle(p, 500) }
  if (parts.includes('c')) { await go('studio'); await hit(B('Hall', true)); await shot('spot'); await p.keyboard.press('Escape'); await settle(p, 500); await hit(p.getByRole('combobox', { name: 'Font' })); await shot('font'); await p.keyboard.press('Escape'); await settle(p, 500) }
  if (parts.includes('d')) { await go('teach'); await hit(B('Work out')); await shot('calc'); await p.keyboard.press('Escape'); await settle(p, 500); const g = p.getByRole('slider', { name: 'People in the house' }); await hit(g); await shot('heat') ; await hit(p.getByRole('slider', { name: 'Minutes of practice' })); await shot('days') }
  if (parts.includes('e')) { await go('join'); await hit(B(/^Save/).last()); await shot('red'); await hit(p.getByRole('combobox', { name: /Country/ })); await shot('country') }
  ok('done', true); await p.done()
}
