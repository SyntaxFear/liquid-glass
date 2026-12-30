// Row 3: taken away, turned off, window blurred in the middle of something
const P = require('./probe.cjs')
module.exports = async ({ open, ok }) => {
  const mid = (b) => [b.x + b.width / 2, b.y + b.height / 2]
  const down = (sel, dx = 0, dy = -30) => async (p) => { const b = await p.locator(sel).first().boundingBox(); const [x, y] = mid(b); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + dx / 2, y + dy / 2, { steps: 3 }); await p.mouse.move(x + dx, y + dy, { steps: 3 }) }
  const click = (sel, wait = 0) => async (p) => { await p.locator(sel).first().click({ timeout: 4000 }); if (wait) await p.waitForTimeout(wait) }
  const promise = (sel) => async (p) => { await p.evaluate(() => { window.answer = (n) => new Promise((y, no) => { window.yes = y; window.no = no }) }); await click(sel, 80)(p) }
  const slide = async (p) => { const b = await p.locator('[role=slider], [data-glass-slide=thumb]').first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); return b }
  const code = async (p) => { await p.evaluate(() => { window.answer = (n) => n === 'check' ? new Promise((y, no) => { window.yes = y; window.no = no }) : undefined }); await p.keyboard.press('Tab'); await p.locator('input[type=range],[role=slider]').first().focus(); await p.keyboard.press('End'); await p.waitForTimeout(1200); await p.keyboard.type('1234', { delay: 40 }); await p.waitForTimeout(80) }
  const L = [
    ['control-center', 'drag of the slider', down('[aria-label="Light"][class*=cursor-ns]'), 1],
    ['control-center', 'press on a toggle', down('button[aria-label="Wi-Fi"]', 0, 0), 1],
    ['follow-button', 'press held', down('[data-one] button', 0, 0), 1],
    ['follow-button', 'promise', promise('[data-one] button'), 1],
    ['onboarding-checklist', 'tick', click('[data-one] input[type=checkbox]', 60), 1],
    ['onboarding-checklist', 'folding', click('[data-one] h2 button', 60), 1],
    ['word-cloud', 'reading', down('[aria-label="Words"]', 20, 5), 0],
    ['sankey-chart', 'reading', down('[aria-label="Money"]', 20, 5), 0],
    ['lock-screen', 'opening', async (p) => p.waitForTimeout(1), 0],
    ['lock-screen', 'code checked', code, 0],
    ['lock-inline', 'code checked', code, 0],
    ['quick-look', 'opening', click('[data-one] button', 60), 0],
    ['quick-look', 'open', click('[data-one] button', 700), 0],
    ['quick-look', 'closing', async (p) => { await click('[data-one] button', 700)(p); await p.keyboard.press('Escape'); await p.waitForTimeout(40) }, 0],
    ['stopwatch', 'running, a lap', async (p) => { await p.getByText('Start').click(); await p.waitForTimeout(100); await p.getByText('Lap').first().click(); await p.waitForTimeout(40) }, 1],
    ['shopping-cart', 'removal asked', promise('[data-one] [data-glass-item-more]'), 0],
    ['shopping-cart', 'checkout asked', promise('[data-one] button:has-text("Check out")'), 0],
    ['world-clock', 'menu open', async (p) => { await click('[data-one] li button[aria-haspopup]', 90)(p) }, 0],
    ['playlist', 'playing', async (p) => { await p.evaluate(() => (window.au = document.querySelector('audio'))); await p.getByText('Song b').click(); await p.waitForTimeout(500) }, 0],
    ['playlist', 'menu open', async (p) => { await click('[data-one] li button[aria-haspopup]', 90)(p) }, 0],
  ]
  const only = process.env.ONLY
  let i = 0
  for (const how of (process.env.HOW || 'gone').split(',')) for (const [t, what, act, dis] of L) {
    if (only && !t.includes(only)) continue
    if (how === 'dis' && !dis) continue
    const p = await open('act/Kit', { nogl: true }), name = `${t}, ${what}, ${how}`; await P.put(p)
    await p.evaluate((t) => window.put({ t, on: true }), t); await p.waitForTimeout(what === 'opening' ? 60 : 700); await p.evaluate(() => { calls.length = 0 })
    try { await act(p) } catch (e) { ok(name + ': set up', false, e.message.slice(0, 200)); await p.done(); continue }
    const said = await p.evaluate(() => calls.slice()); console.log(name, 'said', JSON.stringify(said))
    if (how === 'gone') await p.evaluate(() => window.put({ on: false }))
    if (how === 'dis') await p.evaluate(() => window.put({ dis: true }))
    if (how === 'blur') await p.evaluate(() => { dispatchEvent(new Event('blur')) })
    await p.waitForTimeout(120)
    const at = await p.evaluate(() => { const k = calls.length; window.yes?.(true); return k }); await p.waitForTimeout(100)
    await p.mouse.move(700, 500, { steps: 3 }); const moved = await p.evaluate(() => calls.length); await p.mouse.up(); await p.waitForTimeout(1500)
    const l = await P.live(p), all = await p.evaluate(() => calls.slice())
    const pause = await p.evaluate(() => (window.au ? { paused: au.paused, there: au.isConnected } : null))
    if (how === 'gone') {
      ok(name + ': nothing left', !l.raf && !l.timeout && !l.interval && !l.inert && !/overflow|padding/.test(l.body + l.html) && !l.obs, JSON.stringify(l))
      ok(name + ': no call after', all.length === at, JSON.stringify(all.slice(at)))
      if (pause) ok(name + ': sound stopped', pause.paused, JSON.stringify(pause))
      await p.mouse.click(5, 5); await p.evaluate(() => scrollTo(0, 0)); await p.locator('#field').click({ timeout: 2000 }).catch(() => ok(name + ': page can be pressed', false)); await p.keyboard.type('a'); ok(name + ': typed', (await p.locator('#field').inputValue()) === 'a')
      await p.mouse.move(500, 400); await p.mouse.wheel(0, 300); await p.waitForTimeout(200); ok(name + ': scrolls', (await p.evaluate(() => scrollY)) > 100)
    } else console.log(name, JSON.stringify(said), '→', JSON.stringify(all), await p.evaluate(() => JSON.stringify({ held: !!document.querySelector('[data-held]'), y: scrollY })))
    await p.done()
  }
}
