const { look } = require('./h.cjs'); const K = process.env.K, LG = (process.env.LG ?? 'de,ka,ar').split(','), pics = process.env.PICS
module.exports = async ({ open: o0, ok }) => {
  const open = o0
  for (const lang of LG) for (const width of [1280, 390]) {
    const p = await open('p/Places', { nogl: !process.env.GL, theme: lang === 'ka' ? 'dark' : 'light', lang: lang + '&kinds=' + K, dir: lang === 'ar' ? 'rtl' : 'ltr', width, height: 900, touch: width === 390})
    const f = await look(p); console.log(`${lang} ${width}:`, f.length ? '\n   ' + f.join('\n   ') : 'nothing')
    if (pics) await p.screenshot({ path: `${__dirname}/${lang}-${width}.png`, fullPage: true }); await p.done()
  }
}
