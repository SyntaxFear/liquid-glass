process.env.EXTRA = __dirname + '/extra.tsx'; process.env.BARS = '1'
const { go } = require('./lab.cjs'); const T = process.argv[2]
go(T, async ({ fresh }) => {
  for (const id of ['x-fade', 'x-snap']) { const p = await fresh(id, { theme: 'light' }); await p.waitForTimeout(1500)
    const tones = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-host]')].map((h) => h.dataset.glassTone).join())
    const t0 = await tones(); await p.click('#turn'); await p.waitForTimeout(2500); const t1 = await tones(); await p.screenshot({ path: `${__dirname}/${T}-${id}-dark.png` })
    const t2 = await p.evaluate(async () => { window.dispatchEvent(new Event('resize')); await new Promise((r) => setTimeout(r, 1200)); return [...document.querySelectorAll('[data-glass-host]')].map((h) => h.dataset.glassTone).join() }); await p.screenshot({ path: `${__dirname}/${T}-${id}-asked.png` })
    console.log(id, 'light:', t0, '| turned dark:', t1, '| after a resize:', t2); await p.context().close() }
  { const p = await fresh('x-form', { nogl: true }); await p.waitForTimeout(600)
    const st = () => p.evaluate(() => JSON.stringify([...new FormData(document.getElementById('f'))]) + ' aria ' + [...document.querySelectorAll('[role=checkbox],[role=switch]')].map((e) => e.getAttribute('aria-checked')))
    for (const e of await p.locator('[role=checkbox],[role=switch]').all()) await e.click()
    const a = await st(); await p.click('button[type=reset]'); await p.waitForTimeout(400); console.log('form', a, '-> reset ->', await st()); await p.context().close() }
  { const p = await fresh('x-soft', { nogl: true }); await p.waitForTimeout(500); for (let i = 0; i < 7; i++) { await p.click('#n'); await p.waitForTimeout(80) } console.log('soft', (await p.locator('[data-stage]').innerText()).replace(/\n/g, ' | ')); await p.context().close() }
  { const p = await fresh('x-big', { nogl: true }); await p.waitForTimeout(800); const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable'); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 })
    const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
    for (let i = 0; i < 3; i++) { const a = await m(); const pin0 = await p.evaluate(() => document.getElementById('pin').getBoundingClientRect().left); await p.locator('text=Open it').first().click(); await p.waitForTimeout(700); const b = await m(); const pin1 = await p.evaluate(() => document.getElementById('pin').getBoundingClientRect().left)
      if (i === 2) { await p.locator('[role=dialog] >> text=Open it').click(); await p.waitForTimeout(500); await p.keyboard.press('Escape'); await p.waitForTimeout(500); console.log('inner shut, html:', await p.evaluate(() => document.documentElement.outerHTML.slice(0, 260).replace(/<head.*/s, ''))) }
      await p.keyboard.press('Escape'); await p.waitForTimeout(600); const c = await m()
      const f = (x, y) => ['ScriptDuration', 'LayoutDuration', 'RecalcStyleDuration', 'LayoutCount', 'RecalcStyleCount'].map((k) => `${k.replace('Duration', ' ms')} ${Math.round((y[k] - x[k]) * (k.includes('Count') ? 1 : 1000))}`).join(', '); console.log('big open:', f(a, b), '| close:', f(b, c), 'pin', pin0, pin1) }
    console.log('html after:', await p.evaluate(() => document.documentElement.outerHTML.slice(0, 260).replace(/<head.*/s, '')))
    await p.locator('text=Open it').first().click(); await p.waitForTimeout(500); await p.evaluate(() => unmount()); await p.waitForTimeout(600); console.log('unmounted while open, html:', await p.evaluate(() => document.documentElement.outerHTML.slice(0, 260).replace(/<head.*/s, '')))
  }
})
