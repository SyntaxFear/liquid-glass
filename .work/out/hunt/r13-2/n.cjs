// The Tab Bar's lens in the hand, over a card, with and without the patch
module.exports = async ({ open }) => { const h = await open('app', { gl: true, touch: true, theme: 'dark', notch: true, pg: 'home' }), { p } = h; await h.wait(1500)
  const y0 = await p.evaluate(() => document.querySelector('#rate').getBoundingClientRect().top + scrollY)
  await p.evaluate((y) => scrollTo(0, y), y0 - 740); await h.wait(1500)
  const c = await p.context().newCDPSession(p); const t = (type, x) => c.send('Input.dispatchTouchEvent', { type, touchPoints: x === null ? [] : [{ x, y: 781 }] })
  const b = await p.evaluate(() => { const r = [...document.querySelectorAll('[role=tab]')].filter((e) => e.getBoundingClientRect().top > 700)[0].getBoundingClientRect(); return r.left + r.width / 2 })
  await t('touchStart', b); await h.wait(500); for (let i = 1; i <= 10; i++) { await t('touchMove', b + i * 9); await h.wait(40) } await h.wait(1200)
  await p.screenshot({ path: `/tmp/r13keep/n${process.env.PATCH ? 1 : 0}.png`, timeout: 40000 }); await t('touchEnd', null); await h.wait(300) }
