module.exports = async (x) => {
  for (const o of [{ width: 600, nogl: true }, { width: 600, dir: 'rtl', lang: 'ar', nogl: true }, { width: 1100, nogl: false }]) {
    const n = `w3${o.width}${o.dir ?? ''}`, { p, step, b, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'board/App', n, { height: 860, touch: false, ...o })
    await x.settle(p, o.nogl ? 500 : 2500); await p.evaluate(() => window.stop()); await pic('a')
    await step('fewer', () => b('Fewer').click(), o.nogl ? 600 : 2000, 'b')
    await step('sun', () => p.getByRole('tab', { name: 'Sun' }).or(p.getByRole('radio', { name: 'Sun' })).first().click(), 1000)
    await step('roofs', async () => { const r = await p.getByRole('slider', { name: 'Now', exact: true }).boundingBox(); await p.mouse.move(r.x + r.width * 0.3, r.y + 60, { steps: 3 }) }, o.nogl ? 600 : 2000, 'c')
    await p.done()
  }
}
