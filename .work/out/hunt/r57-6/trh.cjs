const D = '/home/user/liquid-glass/.work/out/hunt/r57-6'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('tram/App', { width: 700, height: 560, theme: 'light', timeout: 50000, quiet: true, nogl: !!process.env.NOGL })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, 'th')
  const pill = () => p.evaluate(() => { const e = [...document.querySelectorAll('button')].find((e) => /Call with/.test(e.getAttribute('aria-label') || '') || /Call with/.test(e.textContent)); if (!e) return 'none'; const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.width), getComputedStyle(e).opacity, [...e.querySelectorAll('*')].map((c) => getComputedStyle(c).opacity + '/' + getComputedStyle(c).visibility[0]).join(' '), e.textContent].join(' ') })
  await step('call', () => p.evaluate(() => { late(4); ring() }), 2500); await step('answer', () => b('Answer').click(), 100)
  for (let i = 0; i < 6; i++) { console.log(await pill()); await pic('p' + i); await settle(p, 1000) }
  await step('lock', () => p.evaluate(() => lock()), 2500); await step('end', async () => { await p.getByRole('slider').locator('visible=true').last().focus(); await p.keyboard.press('End') }, 1500)
  const v = () => p.evaluate(() => document.activeElement.value)
  await p.keyboard.type('77', { delay: 60 }); console.log('v', await v()); await settle(p, 300); await pic('c0'); await settle(p, 1500); console.log('v', await v()); await pic('c1')
  await p.done()
}
