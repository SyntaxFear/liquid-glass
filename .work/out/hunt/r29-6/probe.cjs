// opens every part in every frame: errors, sizes, focus on
module.exports = async ({ open, ok }) => {
  const parts = 'icon iconpanel equalizer drawing cascader recorder font like keys magnifier dock testimonial product spotlight'.split(' ')
  for (const f of (process.env.F || 'Form').split(',')) for (const s of parts) {
    const p = await open(`frames/${f}/${s}`, { nogl: true, wait: 700, width: +(process.env.W || 1000), height: 760 })
    const wide = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.querySelectorAll('input[aria-label=After],input[name=after]').length])
    ok(`${f} ${s}: stands`, wide[0] <= 0 && wide[1] > 0, JSON.stringify(wide)); await p.done()
  }
}
