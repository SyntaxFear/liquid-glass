const { pg, L } = require('../hunt/r5-3/util.cjs')
const T = process.argv[2], B = T === 'main' ? 'before' : 'after', S = process.env.S?.split(',')
module.exports = async ({ browser, url }) => { const step = async (n, d, o, f) => { if (S && !S.includes(n)) return; const p = await pg(browser, url, d, { gl: 1, theme: 'dark', ...o }); try { const clip = await f(p); await p.screenshot({ path: `${__dirname}/${n}-${B}.png`, ...(clip ? { clip } : {}) }); L(n, p.errs) } catch (e) { L('!!', n, e.message.slice(0, 300)) } await p.context().close() }
  const slow = async (p, r) => { const c = await p.context().newCDPSession(p); await c.send('Animation.enable'); await c.send('Animation.setPlaybackRate', { playbackRate: r }) }
  const vp = (width, height) => ({ viewport: { width, height } })
  await step('R5-3.2', 'row&only=input,native,combobox,tags,password,number,color,select', vp(520, 520), async (p) => { await p.waitForTimeout(1200) })
  await step('R5-3.3', 'narrow', vp(700, 420), async (p) => { await p.waitForTimeout(1200) })
  await step('R5-1.2', 'fit', vp(700, 620), async (p) => { await p.waitForTimeout(1500) })
  await step('R5-3.5', 'row&c=max-w-full&only=password,sign', vp(520, 420), async (p) => { await p.waitForTimeout(1000) })
  await step('R5-4.2', 'empty', vp(900, 760), async (p) => { await p.waitForTimeout(1500) })
  await step('R5-3.6', 'host', vp(900, 420), async (p) => { await p.go('chips&c=w-full&box=820px', 1200); await slow(p, 0.01); await p.evaluate(() => document.getElementById('rm').click()); await p.waitForTimeout(500) })
  await step('R5-4.4', 'pic', { ...vp(900, 800), theme: 'dark' }, async (p) => { const b = await p.locator('[data-event-value=x]').first().boundingBox(), x = b.x + 40, y = b.y + 5; await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y + 6); await p.mouse.move(x, y + 80, { steps: 8 }); await p.waitForTimeout(700); await p.mouse.up(); await p.waitForTimeout(500)
    const m = await p.evaluate(() => { const s = document.querySelector('[data-event-scroll]'), h = s.querySelector('[data-event-top]').getBoundingClientRect(), q = document.querySelector('[data-event-room]') ?? document.querySelector('[data-event-value=x]'); const r = q.getBoundingClientRect(); s.scrollTop += r.top - h.bottom + 18; return [!!document.querySelector('[data-event-room]')] }); await p.waitForTimeout(120); L('landing', m, await p.evaluate(() => [...document.querySelectorAll(':popover-open')].map((e) => e.style.clipPath + ' ' + e.style.translate))); const c = await p.locator('[data-event-scroll]').boundingBox(); return { x: c.x, y: c.y, width: c.width, height: 220 } })
}
