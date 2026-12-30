const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Clock', { nogl: false })
  await S(p, 'clock rest', { keep: true })
  await put(p, { at: '2026-10-16T10:00:00Z' }); await settle(p, 120); await put(p, { at: '2026-10-16T23:14:07Z' }); await settle(p, 100); await put(p, { at: '2026-10-16T08:01:09Z' }); await S(p, 'clock turned thrice')
  await put(p, { size: 'lg', hour12: false, seconds: false }); await S(p, 'clock lg 24')
  await put(p, { at: '2026-10-16T18:22:33Z' }); await settle(p, 100); await html(p, { dir: 'rtl', lang: 'ar-EG', theme: 'dark' }); await put(p, { hour12: '__none', seconds: true }); await S(p, 'clock arabic dark mid fall', { keep: true })
  await put(p, { at: '2026-10-16T19:23:34Z' }); await settle(p, 150); await page(p, { hide: true }); await settle(p, 400); await put(p, { at: '2026-10-16T05:05:05Z', size: 'sm' }); await page(p, { hide: false, width: 330 }); await html(p, { lang: 'ko', dir: 'ltr' }); await S(p, 'clock hidden mid fall, korean narrow', { keep: true })
  await put(p, { at: 'nonsense' }); await settle(p, 200); await put(p, { at: '__none', timeZone: 'Asia/Tokyo' }); await calm(p, 500); console.log(await p.evaluate(() => [...document.querySelectorAll('time')].map((t) => t.textContent + t.dateTime)))
  await p.done()
}
