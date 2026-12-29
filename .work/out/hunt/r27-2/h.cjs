// The slide itself, by key and by finger, both ways of writing, light and dark: where each person stands while it moves and after.
const D = __dirname, T = process.env.PATCH ? 'new' : 'old'
module.exports = async ({ open, ok, settle }) => {
  const at = (p) => p.evaluate(() => [...document.querySelectorAll('[role=dialog] [inert], [role=dialog] .overflow-clip')].filter((e) => e.className.includes?.('30rem')).map((e) => Math.round(e.getBoundingClientRect().left)).join())
  for (const [n, theme, rtl] of [['light', 'light', false], ['dark', 'dark', false], ['rtl', 'light', true]]) {
    const p = await open('h/Story', { width: 390, height: 780, touch: true, theme })
    if (rtl) await p.evaluate(() => { document.documentElement.dir = 'rtl' })
    const cdp = await p.context().newCDPSession(p), t = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] })
    await p.getByRole('button', { name: /Ana/ }).tap(); await settle(p, 900); await p.getByRole('button', { name: 'Pause' }).tap(); await settle(p, 300)
    console.log(n, 'Ana', await at(p))
    await p.keyboard.press('PageDown'); await settle(p, 90); console.log(n, 'moving', await at(p)); await settle(p, 1500); console.log(n, 'Ben', await at(p)); await p.screenshot({ path: `${D}/h-${T}-${n}.png` })
    const [a, b] = rtl ? [80, 320] : [320, 80]
    await t('touchStart', a, 400); for (let i = 1; i < 6; i++) { await t('touchMove', a + (b - a) * i / 6, 400); await settle(p, 16) } console.log(n, 'held', await at(p)); await t('touchEnd'); await settle(p, 60); console.log(n, 'let go', await at(p)); await settle(p, 1200); console.log(n, 'Cy', await at(p), await p.evaluate(() => [...document.querySelectorAll('[role=dialog] [role=status]')].map((e) => e.textContent).join('|')))
    await p.done()
  }
}
