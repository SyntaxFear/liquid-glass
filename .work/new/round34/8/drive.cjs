const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const out = (p) => p.locator('output').textContent(), log = (p) => p.evaluate(() => { const l = window.log || []; window.log = []; return l })
  for (const nogl of [true, false]) for (const touch of [false, true]) { const hit = async (p, x, y) => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y))
    let p = await open('drive/Slid', { nogl, touch }); let b = await p.evaluate(() => { const r = document.querySelector('[data-slot=slider-track]')?.getBoundingClientRect() ?? document.querySelector('[data-r] [data-drawer-no-drag]').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height } })
    const n = `${nogl ? '' : 'gl '}${touch ? 'finger' : 'mouse'}`
    for (const [f, want] of [[0.9, 10], [0.5, 6], [0.2, 2]]) { await hit(p, b.x + b.w * f, b.y + b.h / 2); await settle(p, 900); const v = await out(p); ok(`${n}: a press on the Range Slider at ${f}`, Math.abs(+v - want) <= 1 && v !== 'null', `${v} ${J(await log(p))}`) }
    const c = await p.getByRole('slider', { name: 'Nights' }).boundingBox(); await hit(p, c.x + c.width * 0.4, c.y + 90); await settle(p, 400); console.log('  chart', await out(p)); if (!touch) await p.mouse.move(2, 2); await log(p)
    await hit(p, b.x + b.w * 0.9, b.y + b.h / 2); await settle(p, 400); ok(`${n}: and after the chart was read`, +(await out(p)) >= 9, `${await out(p)} ${J(await log(p))}`)
    await p.done()
    if (!nogl) continue
    p = await open('drive/Drive', { nogl, touch }); for (const [r, m] of [['tab', 'M7'], ['radio', 'M1'], ['button', 'B4']]) { const l = p.locator('main').getByText(m, { exact: true }).nth(r === 'radio' ? 1 : 0); const q = await l.boundingBox().catch(() => null); if (!q) { console.log('no', r); continue } await hit(p, q.x + q.width / 2, q.y + q.height / 2); await settle(p, 400); ok(`${n}: ${r} ${m}`, (await out(p)) === m.slice(1), `${await out(p)} ${J(await log(p))}`) } await p.done()
  }
}
