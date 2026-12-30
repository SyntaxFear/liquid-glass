const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); let p
  const T = `window.P.data`
  if (!process.env.ONLY || process.env.ONLY === '1') {
  p = await open('s/Tree', { nogl: false })
  await put(p, `{data: ${T}.map((d) => ({...d, tone: d.label === 'Food' ? 'orange' : undefined}))}`); await S(p, 'tree one tile gets a tone', { keep: true })
  await put(p, `{data: ${T}.map(({tone, ...d}) => d)}`); await S(p, 'tree tone taken away')
  await put(p, `{data: [...${T}].reverse()}`); await S(p, 'tree reversed')
  await put(p, `{data: [{label:'Home', children:${T}.slice(0,3)},{label:'Out', children:${T}.slice(3)}]}`); await S(p, 'tree grouped')
  await put(p, `{data: [...${T}].reverse(), active: 2}`); await S(p, 'tree groups reversed, active')
  await p.done() }
  if (!process.env.ONLY || process.env.ONLY === '2') {
  p = await open('s/Tree', { nogl: false })
  await put(p, `{data: []}`); await settle(p, 200); await put(p, `{data: Array.from({length:14}, (_, i) => ({label:'Part '+i, children:[{label:'a', value:i*7%11+1},{label:'b long name of it', value:i*5%7+1}]}))}`); await S(p, 'tree emptied, 14 groups', { keep: true })
  await html(p, { dir: 'rtl', theme: 'dark', lang: 'ar-EG' }); await put(p, { active: 6, height: 420, format: { style: 'currency', currency: 'EGP' } }); await S(p, 'tree dark arabic active', { keep: true })
  await page(p, { hide: true }); await settle(p, 200); await put(p, { active: null, tone: 'purple' }); await page(p, { hide: false, width: 330 }); await S(p, 'tree hidden, narrow')
  await p.done() }
}
