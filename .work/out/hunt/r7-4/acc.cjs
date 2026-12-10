module.exports = async ({ open, tree, dir }) => { for (const lose of [false, true]) {
  const p = await open(process.env.D ?? 'glass-accordion-basic', { viewport: { width: 640, height: 560 } }); await p.waitForTimeout(1500)
  if (lose) await p.evaluate(() => gls.map((g) => g.deref()).filter(Boolean).forEach((g) => g.getExtension('WEBGL_lose_context')?.loseContext())); await p.waitForTimeout(400)
  const bs = p.locator('[data-stage] button:visible'); const all = await bs.evaluateAll((b) => b.map((x) => x.textContent + '|' + x.getAttribute('aria-expanded')))
  const r = await bs.nth(+(process.env.NTH ?? 0)).boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await p.waitForTimeout(3500)
  console.log(tree, lose, JSON.stringify(r), all.slice(0, 5).join(' '), '->', (await p.evaluate(() => [...document.querySelectorAll('[data-stage] button')].slice(0, 5).map((b) => b.getAttribute('aria-expanded') + ' ' + Math.round(b.getBoundingClientRect().height)).join())), await p.evaluate(() => document.querySelector('[data-stage] [data-glass-host]').getBoundingClientRect().height)); await p.screenshot({ path: `${dir}/acc-${tree}-${lose}.png` }); await p.context().close() } }
