// ONLY=slug [FRAMES=…] [THEMES=light,dark] : each step with glass and without, on one contact sheet per theme
const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs'), D = __dirname
const part = process.env.ONLY, frames = (process.env.FRAMES || 'Page,Popover,Dialog,Sheet').split(','), themes = (process.env.THEMES || 'light,dark').split(',')
const steps = require('./steps.cjs')
module.exports = async ({ open, ok, settle, browser }) => {
  for (const theme of themes) {
    const files = []
    for (const nogl of (process.env.GL ? [process.env.GL === '0'] : [false, true])) for (const frame of frames) {
      const p = await open(`fr/${frame}/${part}`, { theme, nogl, width: +process.env.W || 560, height: 800, wait: 700, timeout: 28000 })
      const k = `${part} ${frame} ${theme} ${nogl ? 'plain' : 'glass'}: `
      const rest = () => settle(p, nogl ? 500 : +process.env.REST || 1300)
      const shot = async (n) => { const f = `${D}/tmp-${part}-${theme}-${frame}-${nogl}-${n}.png`; await p.screenshot({ path: f, timeout: 40000 }); files.push([`${frame} ${nogl ? 'plain' : 'glass'} ${n}`, f]) }
      try {
        if (frame !== 'Page') { await p.getByRole('button', { name: 'Open' }).first().click(); await rest() }
        await steps[part]({ p, rest, shot, ok: (n, v, x) => ok(k + n, v, x), frame, nogl, settle: (ms) => settle(p, ms) })
        console.log('  ', k, JSON.stringify(await p.evaluate(() => window.calls)).slice(0, 300))
        if (frame !== 'Page') { await p.keyboard.press('Escape'); await rest(); const left = await p.locator('[role=dialog],[data-glass-popup]').count(); ok(k + 'closed', left === 0, String(left)); const a = await p.evaluate(() => document.activeElement?.textContent?.slice(0, 20)); ok(k + 'focus back', String(a).startsWith('Open'), a); if (process.env.AFTER) await shot('after') }
      } catch (e) { ok(k + 'ran', false, e.message.slice(0, 300)); await shot('err').catch(() => {}) }
      await p.done()
      if (files.length) await lib.montage(browser, `${D}/sheet-${part}-${theme}${process.env.GL ?? ''}${process.env.TAG ?? ''}.png`, +process.env.COLS || 5, +process.env.CELL || 300, files)
    }
    for (const [, f] of files) fs.unlinkSync(f)
  }
}
