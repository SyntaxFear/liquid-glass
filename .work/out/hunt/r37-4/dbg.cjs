module.exports = async ({ open, ok, settle }) => {
  for (const gl of [false, true]) { const p = await open('props/Three', { nogl: !gl, timeout: 40000, width: 900, height: 900 })
  const g = p.getByRole('slider', { name: 'Grad' }); await g.scrollIntoViewIfNeeded(); await settle(p, 2500)
  if (!gl) console.log(JSON.stringify(await g.locator('xpath=ancestor::*[.//svg][1]').locator('svg path').evaluateAll((a) => a.map((e) => [e.getAttribute('d')?.slice(0, 40), e.getAttribute('fill-opacity'), getComputedStyle(e).color, e.className.baseVal.slice(0, 50)]))))
  await p.screenshot({ path: `${__dirname}/dbg${+gl}.png` }); await p.mouse.click(700, 100); await settle(p, 1200); await p.screenshot({ path: `${__dirname}/dbg${+gl}b.png` }); await p.done() }
}
