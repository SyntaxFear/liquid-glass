const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const [i, o] of [{ theme: 'dark' }, { phone: true }].entries()) {
    const p = await open('glass-masonry-grid-pictures', o)
    for (let k = 0; k < 2; k++) { for (const n of ['Show more', 'Show fewer']) { const b = p.getByRole('button', { name: n }); await (o.phone ? b.tap() : b.click()); await p.waitForTimeout(500); if (!k) await p.screenshot({ path: `${D}/m${i}${n.length}.png` }) } }
    const q = await open('glass-masonry-grid-basic', o); await q.screenshot({ path: `${D}/m${i}b.png`, fullPage: true })
  }
}
