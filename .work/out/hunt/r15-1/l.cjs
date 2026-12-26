module.exports = async ({ open }) => {
  for (const at of ['ltr', 'rtl']) { const p = await open('Lens', { at, width: 340, height: 230, shape: 2, wait: 2500 }); const n = `${__dirname}/lens-${at}${process.env.PATCH ? '-fix' : ''}`
    await p.screenshot({ path: n + '-0.png' }); const r = p.getByRole('radio').nth(1), b = await r.boundingBox()
    const first = await p.getByRole('radio').nth(0).boundingBox(); await p.mouse.move(first.x + first.width / 2, first.y + 12); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2, b.y + 12, { steps: 6 }); await p.waitForTimeout(1500); await p.screenshot({ path: n + '-1.png' }); await p.mouse.up(); await p.context().close() }
}
