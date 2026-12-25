module.exports = async ({ open, ok }) => {
  for (const at of (process.env.AT || 'page,dialog').split(',')) for (const touch of [false, true]) {
    const p = await open('Car', { nogl: true, at, touch, width: touch ? 390 : 1000, height: 800, wait: 1000 })
    if (at !== 'page') { await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(1500) }
    const b = await p.locator('[data-at]').boundingBox(), y = b.y + 80, x = b.x + b.width / 2
    if (touch) { const c = await p.context().newCDPSession(p); for (let n = 0; n < 2; n++) { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x + 60, y }] }); for (let k = 1; k <= 12; k++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + 60 - k * 13, y }] }); await p.waitForTimeout(16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(1300) } }
    else { await p.mouse.move(x, y); for (let k = 0; k < 12; k++) { await p.mouse.wheel(30, 0); await p.waitForTimeout(16) } await p.waitForTimeout(1500) }
    const v = await p.evaluate(() => { const r = document.querySelector('[data-at]'), s = [...r.querySelectorAll('*')].find((e) => e.scrollLeft > 5); const mid = r.getBoundingClientRect(); const m = mid.left + mid.width / 2; const seen = [...r.querySelectorAll('[class*=bg-blue]')].map((e, i) => [i, Math.abs(e.getBoundingClientRect().left + e.getBoundingClientRect().width / 2 - m)]).sort((a, b) => a[1] - b[1])[0][0]; return { told: +r.dataset.at, seen, scrolled: Math.round(s?.scrollLeft ?? 0) } })
    ok(`${at} ${touch ? 'finger' : 'wheel'}: the carousel knows the slide it shows`, v.told === v.seen + 1 && v.seen > 0, JSON.stringify(v))
    const dots = await p.evaluate(() => [...document.querySelectorAll('[data-at] [data-glass-item]')].map((e) => +(e.matches('[data-selected],[aria-current=true]') || !!e.querySelector('[data-selected]'))).join('')); console.log('   dots', dots); if (process.env.PIC && at === 'dialog') await p.screenshot({ path: `${__dirname}/caro-${touch}${process.env.PATCH ? '-fix' : ''}.png` })
    if (at === 'dialog') { await p.getByRole('button', { name: /next/i }).last().click({ timeout: 4000 }).catch((e) => console.log(e.message.slice(0, 80))); await p.waitForTimeout(1500); const n = await p.evaluate(() => { const r = document.querySelector('[data-at]'), q = r.getBoundingClientRect(), m = q.left + q.width / 2; return [...r.querySelectorAll('[class*=bg-blue]')].map((e, i) => [i, Math.abs(e.getBoundingClientRect().left + e.getBoundingClientRect().width / 2 - m)]).sort((a, b) => a[1] - b[1])[0][0] }); ok(`${at} ${touch ? 'finger' : 'wheel'}: Next goes one on`, n === v.seen + 1, `${v.seen} > ${n}`) }
    await p.context().close()
  }
}
