const { pg, type, L } = require('./util.cjs')
const only = process.env.S ? process.env.S.split(',') : null
module.exports = async ({ browser, url }) => {
  const step = async (n, f) => { if (only && !only.includes(n)) return; L('==', n); try { await f() } catch (e) { L('!!', n, e.message.slice(0, 600)) } }
  await step('tint', async () => {
    for (const [name, o] of Object.entries({ light: { gl: 1 }, dark: { gl: 1, theme: 'dark' }, nogl: {}, nogldark: { theme: 'dark' }, reduced: { gl: 1, reduced: 1 } })) {
      const p = await pg(browser, url, 'host', { ...o, width: 700, height: 640 }); await p.setViewportSize({ width: 640, height: 600 }); await p.go('tint'); const shot = (n) => p.screenshot({ path: __dirname + `/tint-${name}-${n}.png` })
      await shot('1rest'); const f = p.locator('[data-stage] input').first(); await f.click(); await p.waitForTimeout(o.gl ? 3500 : 1200); await shot('2layers'); await f.pressSequentially('n', { delay: 30 }); await p.waitForTimeout(o.gl ? 2500 : 1000); await shot('3open')
      await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300); await shot('4row'); await p.keyboard.press('Control+a'); await p.keyboard.type('zzz'); await p.waitForTimeout(o.gl ? 2000 : 800); await shot('5none'); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await p.waitForTimeout(300); await shot('6shutting'); await p.waitForTimeout(o.gl ? 3000 : 1000); await shot('7shut'); L(name, p.errs); await p.done() } })
  await step('liquid', async () => {
    for (const theme of ['light', 'dark']) { const p = await pg(browser, url, 'host', { gl: 1, theme }); for (const s of ['liquid', 'hybrid']) { await p.go(`liquid&surface=${s}`, 6000); await p.screenshot({ path: __dirname + `/liquid-${theme}-${s}.png`, fullPage: true }) }
      await p.go('liquid&only=combobox,multi,date,phone,input,select', 2500)
      for (const k of ['combobox', 'multi', 'date', 'phone', 'select']) { const h = p.locator(`[data-h=${k}]`); await (/combobox|multi/.test(k) ? h.locator('input[role=combobox]') : k === 'date' ? h.locator('button').last() : h.locator('button').first()).click(); await p.waitForTimeout(1800); await p.screenshot({ path: __dirname + `/liquidopen-${theme}-${k}.png` }); await p.keyboard.press('Escape'); await p.waitForTimeout(1500) }
      await p.screenshot({ path: __dirname + `/liquidopen-${theme}-shut.png` }); L(theme, p.errs); await p.done() } })
}
