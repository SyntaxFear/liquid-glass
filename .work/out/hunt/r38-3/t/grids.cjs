const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); let p; const O = process.env.ONLY
  if (O !== 'b') { p = await open('s/Masonry', { nogl: false, height: 1000 })
  await S(p, 'masonry rest', { keep: true })
  await put(p, { list: [8, 7, 0, 1] }); await settle(p, 100); await put(p, { list: [] }); await settle(p, 60); await put(p, { list: [3, 1, 4, 5, 9, 2, 6, 8, 7, 10, 11] }); await S(p, 'masonry emptied, filled, other order')
  await put(p, { more: 1 }); await S(p, 'masonry one grows')
  await put(p, { g: { columns: 2, className: 'gap-6' } }); await html(p, { dir: 'rtl', theme: 'dark' }); await S(p, 'masonry two columns rtl dark', { keep: true })
  await page(p, { hide: true }); await settle(p, 200); await put(p, { g: {}, list: [0, 1, 2, 3, 4, 5] }); await page(p, { hide: false, width: 460, above: 40 }); await S(p, 'masonry hidden, narrower'); await p.done() }
  if (O !== 'm') { p = await open('s/Bento', { nogl: false, height: 1000 })
  await put(p, { g: { columns: 2 } }); await S(p, 'bento two')
  await put(p, { g: { columns: 3, variant: 'glass' }, media: 1 }); await S(p, 'bento three glass, a picture', { keep: true })
  await put(p, { list: [[1, 1], [3, 1], [1, 3], [1, 1]] }); await page(p, { width: 440 }); await html(p, { theme: 'dark', dir: 'rtl' }); await S(p, 'bento narrow dark rtl', { keep: true })
  await put(p, { list: [[2, 1], [1, 1], [1, 1], [1, 2]], g: { columns: 4, className: 'gap-6' } }); await page(p, { width: 760 }); await S(p, 'bento four again, glass to plain'); await p.done() }
}
