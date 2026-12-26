module.exports = async ({ open, ok }) => {
  const L = (...a) => console.log(...a), w = (p, ms = 400) => p.waitForTimeout(ms)
  let p = await open('glass-floating-action-button-extended', { nogl: true })
  const st = () => p.evaluate(() => [document.querySelector('ul').scrollTop, document.querySelector('button').offsetWidth, scrollY])
  L(await p.locator('ul').boundingBox()); await p.locator('ul').hover(); await p.mouse.wheel(0, 200); await w(p, 900); L(await st()); await p.mouse.wheel(0, 100); await w(p, 900); L(await st()); await p.mouse.wheel(0, -60); await w(p, 900); L(await st()); await p.close()
  p = await open('glass-copy-button-places', { nogl: true, permissions: ['clipboard-read', 'clipboard-write'] })
  await p.locator('button', { hasText: 'Copy invite' }).click(); for (const t of [100, 300, 900, 600]) { await w(p, t); L(t, await p.$$eval('[role=status]', (e) => e.map((x) => x.textContent).join('|')), await p.locator('button', { hasText: 'invite' }).count(), await p.$$eval('button', (e) => e.at(-1).dataset.state + e.at(-1).offsetWidth)) } await p.close()
}
