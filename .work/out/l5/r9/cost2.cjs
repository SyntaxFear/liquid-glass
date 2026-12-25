const { go } = require('./lab.cjs')
go(process.argv[2], async ({ fresh }) => {
  const mk = async (p) => { const cdp = await p.context().newCDPSession(p); await cdp.send('Performance.enable')
    const snap = async () => { const { metrics } = await cdp.send('Performance.getMetrics'); const m = Object.fromEntries(metrics.map((x) => [x.name, x.value])); return { ...(await p.evaluate(() => __counts())), script: m.ScriptDuration * 1000, layout: m.LayoutDuration * 1000, style: m.RecalcStyleDuration * 1000, layouts: m.LayoutCount, styles_: m.RecalcStyleCount } }
    return async (name, f, wait = 1500) => { const a = await snap(); await f(); await p.waitForTimeout(wait); const b = await snap(); console.log(name.padEnd(24), ['drawDom', 'gl', 'raf', 'moCb', 'roCb', 'script', 'layout', 'style', 'layouts', 'styles_'].map((k) => `${k}=${Math.round(b[k] - a[k])}`).join(' ')) } }
  const kinds = (process.env.K ?? 'sort,tree,table,item,chip,att').split(',').filter(Boolean)
  for (const k of kinds) { const p = await fresh('none'); const step = await mk(p); await p.evaluate((k) => { window.kind = k; return mount(['z-del']) }, k); await p.waitForTimeout(3500)
    const ten = async (gap) => { for (let i = 0; i < 10; i++) { await p.evaluate((i) => rows((w) => w.filter((r) => r.id !== 'v' + i)), i); if (gap) await p.waitForTimeout(gap) } }
    await step(k + ' ten at once', () => ten(0), 2500); await p.evaluate(() => rows(all)); await p.waitForTimeout(2500)
    await step(k + ' ten, 100 ms', () => ten(100), 2500); await step(k + ' rest', async () => {}, 1500); await p.context().close() }
  if (process.env.CHAT !== '0') { const p = await fresh('none'); const step = await mk(p); await step('chat 200 load', () => p.evaluate(() => mount(['z-chat'])), 4000); await step('chat rest', async () => {}, 1500)
    await p.locator('textarea').last().click(); await step('chat type 20', () => p.keyboard.type('hello there my friend', { delay: 20 })); await p.mouse.move(400, 300)
    await step('chat scroll up 3000', async () => { for (let i = 0; i < 30; i++) { await p.mouse.wheel(0, -100); await p.waitForTimeout(16) } })
    await step('chat 50 older', () => p.evaluate(() => chat((w) => [...Array.from({ length: 50 }, (_, i) => mk(i + 500)), ...w])))
    await step('chat 20 new', () => p.evaluate(async () => { for (let i = 0; i < 20; i++) { chat((w) => [...w, mk(i + 3000)]); await new Promise((r) => setTimeout(r, 50)) } }))
    await step('chat words x40', () => p.evaluate(async () => { chat((w) => [...w, { id: 's', me: false, text: 'a' }]); for (let i = 0; i < 40; i++) { chat((w) => w.map((m) => (m.id === 's' ? { ...m, text: m.text + ' word' } : m))); await new Promise((r) => setTimeout(r, 30)) } }))
    await step('chat rest', async () => {}, 1500); await p.context().close() }
})
