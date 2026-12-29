const L = require('../../../tools/lib.cjs'), fs = require('fs'), path = require('path')
const only = (process.env.ONLY ?? 'joystick').split(','), frames = (process.env.FRAMES ?? 'Page,Popover,Dialog,Sheet').split(','), themes = (process.env.THEME ?? 'light').split(',')
const W = +process.env.WIDTH || 620, H = +process.env.HEIGHT || 700
const steps = require('./steps.cjs')
module.exports = async ({ open, ok, settle, browser }) => {
  const t0 = Date.now()
  for (const part of only) for (const theme of themes) {
    const pics = []
    for (const frame of frames) for (const gl of (process.env.GL ? [process.env.GL === '1'] : [true, false])) {
      const k = `${part} ${frame} ${theme} ${gl ? 'gl' : 'plain'}`
      const p = await open(`g/${frame}/${part}`, { nogl: !gl, theme, width: W, height: H, wait: gl ? 1200 : 700, timeout: +process.env.PT || 9000, dir: process.env.RTL ? 'rtl' : 'ltr', touch: !!process.env.TOUCH })
      let n = 0
      const rest = async (ms = gl ? 500 : 250) => { let last = ''; for (let i = 0; i < (+process.env.LOOPS || 5); i++) { await settle(p, ms); const s = (await p.screenshot()).toString('base64'); if (s === last) return i; last = s } return 5 }
      const pic = async (name, still = true) => { if (still) await rest(); const f = path.join(__dirname, `.p-${process.pid}-${pics.length}.png`); await p.screenshot({ path: f }); pics.push([`${k} ${++n} ${name}`, f]) }
      try {
        if (frame !== 'Page') { await p.getByRole('button', { name: 'Open' }).click(); await settle(p, gl ? 1500 : 600) }
        await steps[part]({ p, pic, rest, ok: (m, b, x) => ok(`${k}: ${m}`, b, x), settle: (ms) => settle(p, ms), frame, gl, calls: () => p.evaluate(() => window.calls.splice(0)), focus: () => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 40) }) })
        if (frame !== 'Page') { await p.evaluate(() => window.close()); await settle(p, gl ? 1800 : 700); await pic('closed') ; const left = await p.evaluate(() => document.querySelectorAll('[data-part]').length); ok(`${k}: gone`, left === 0, String(left)) }
      } catch (e) { ok(`${k} ran`, false, e.message.slice(0, 300)); await pic('failed', false) }
      await p.done()
    }
    // (Glass above, the same without below.)
    const cols = +process.env.COLS || Math.max(...frames.map((f) => pics.filter(([n]) => n.includes(` ${f} `) && n.includes(' gl ')).length)) || pics.length
    await L.montage(browser, path.join(__dirname, `${process.env.NAME ?? part}-${theme}.png`), cols, +process.env.CELL || 420, pics)
    for (const [, f] of pics) fs.rmSync(f)
  }
  console.log('seconds', Math.round((Date.now() - t0) / 1000))
}
