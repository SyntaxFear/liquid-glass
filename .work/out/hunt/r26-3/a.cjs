const { look } = require('/home/user/liquid-glass/.work/out/hunt/r26-3/h.cjs')
const D2='/home/user/liquid-glass/.work/out/hunt/r26-3/'
module.exports = async ({ open, ok, settle }) => {
  const st = (p) => p.locator('#state').innerText(), log = (p) => p.locator('#log').innerText()
  const chart = (p) => p.locator('[aria-label="The boat"]').first()
  for (const o of [{ width: 1100, height: 900 }, { width: 390, height: 800, touch: true, theme: 'dark' }]) {
    const p = await open('a/Plan', { ...o }); await settle(p, 800)
    await chart(p).focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press(' '); for (let i = 0; i < 3; i++) await p.keyboard.press('ArrowRight'); await settle(p, 500); await p.screenshot({ path: D2 + `planlift${o.width}.png` }); await p.keyboard.press(' '); await settle(p, 500)
    console.log(await st(p), '|', await log(p)); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 500); console.log('undo', await st(p))
    // by hand: hull end pulled 5 days
    const m = await p.evaluate(() => [...document.querySelectorAll('[data-mark=bar]')].map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] })); console.log(JSON.stringify(m))
    const [x, y, w, h] = m[0]
    if (!o.touch) { await p.mouse.move(x + w - 4, y + h / 2); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(x + w - 4 + i * 16, y + h / 2); await settle(p, 400); await p.screenshot({ path: D2 + 'pull.png' }); await p.mouse.up() }
    else { const c = await p.context().newCDPSession(p); const t = (type, px, py) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: px, y: py }] }); await t('touchStart', x + w / 2, y + h / 2); await settle(p, 700); for (let i = 1; i <= 10; i++) { await t('touchMove', x + w / 2 + i * 5, y + h / 2); await settle(p, 20) } await settle(p, 400); await p.screenshot({ path: D2 + 'pullt.png' }); await t('touchEnd') }
    await settle(p, 600); console.log('hand', await st(p), '|', await log(p)); await p.screenshot({ path: D2 + `planafter${o.width}.png` })
    await p.getByLabel('Task').fill('Party'); await p.keyboard.press('Enter'); await settle(p, 700)
    await p.reload(); await settle(p, 1200); console.log('reload', await st(p)); await p.screenshot({ path: D2 + `planback${o.width}.png` }); await p.done()
  }
}
