const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const theme = process.env.TH ?? 'light', touch = !!process.env.TOUCH, nogl = !process.env.GL, tag = `st-${theme}${touch ? '-t' : ''}${nogl ? '' : '-gl'}`
  const o = { theme, touch, nogl, width: touch ? 390 : 1280, height: touch ? 1700 : 1200, wait: 1500, timeout: 30000 }
  const p = await open('studio/Sound', o), T = (l) => (touch ? l.tap() : l.click()), B = (n) => p.getByRole('button', { name: n, exact: true }), t = (s) => p.locator(s).innerText()
  const rest = async (n) => { if (!nogl) { await p.mouse.move(2, 2); await L.quiet(p, 8000); await L.rest(p, ok, n) } }
  await L.shot(p, tag + '-0')
  const tab = (n) => T(p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first())
  await tab('Rock'); await settle(p, 1200); ok('rock', (await t('[data-eq]')).startsWith('5,3,-1,-3,1,4'), await t('[data-eq]'))
  const s = p.getByRole('slider'); console.log('sliders', await s.count()); const eq = await p.locator('[data-eq]').boundingBox(), cv = await p.locator('h2', { hasText: 'Sound' }).locator('..').locator('canvas').last().boundingBox(); console.log(JSON.stringify(cv))
  await s.nth(2).focus(); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); await settle(p, 900); ok('keys', (await t('[data-eq]')) === '5,3,1,-4,1,4 / 5,3,1,-4,1,4', await t('[data-eq]'))
  const drag = async (x, y, X, Y) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 8; i++) { await p.mouse.move(x + ((X - x) * i) / 8, y + ((Y - y) * i) / 8); await settle(p, 20) } }
  const r = await s.nth(0).evaluate((e) => { let a = e; while (a && a.getBoundingClientRect().height < 80) a = a.parentElement; const b = a.getBoundingClientRect(); return [b.x, b.y, b.width, b.height] }); console.log('band', r)
  await tab('Voice'); await settle(p, 1000); ok('voice', (await t('[data-eq]')).startsWith('-6,-2,3,5,2,-1'), await t('[data-eq]')); await L.shot(p, tag + '-1'); await rest('sound')
  const j = await p.getByLabel('Steer').first().boundingBox(); console.log('joy', JSON.stringify(j)); const [cx, cy] = [j.x + j.width / 2, j.y + j.height / 2]
  await drag(cx, cy, cx + 60, cy - 10); await settle(p, 600); console.log('held', await t('[data-steer]')); await L.shot(p, tag + '-2'); await p.mouse.up(); await settle(p, 900); ok('let go', (await t('[data-steer]')) === '0.0 0.0', await t('[data-steer]'))
  const d = await p.locator('h2', { hasText: 'Cover' }).locator('..').boundingBox(); await p.locator('[data-draw]').scrollIntoViewIfNeeded(); const sh = await p.getByLabel('Sheet').first().boundingBox().catch(() => null) ?? d
  for (const [a, b] of [[60, 90], [120, 120], [80, 160]]) { await drag(sh.x + a, sh.y + b - 40, sh.x + a + 160, sh.y + b); await p.mouse.up(); await settle(p, 300) }
  console.log(await t('[data-draw]')); ok('3 lines', (await t('[data-draw]')) === '3 lines'); await T(B('Undo')); await settle(p, 400); ok('2 lines', (await t('[data-draw]')) === '2 lines'); await T(B('Redo')); await settle(p, 300); await T(B(/clear/i)).catch(async () => console.log(await p.getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label') ?? b.textContent)))); await settle(p, 500); ok('0', (await t('[data-draw]')) === '0 lines', await t('[data-draw]')); await T(B('Undo')); await settle(p, 400); ok('3 back', (await t('[data-draw]')) === '3 lines', await t('[data-draw]'))
  await T(B('Power')); await settle(p, 500); await L.shot(p, tag + '-3'); await T(B('Power')); await T(B('Ground')); await T(B('Note')); await settle(p, 1500); await L.shot(p, tag + '-4'); await rest('sound end'); ok('not wider', (await L.wide(p)) <= 0)
}
