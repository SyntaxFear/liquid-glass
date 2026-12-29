// Each part in each frame, with and without glass, in use: a contact sheet of PART-THEME.png. Env PART, THEME, FRAMES, GL (both|gl)
const fs = require('fs'), path = require('path'), L = require('../../../tools/lib.cjs')
const part = process.env.PART, theme = process.env.THEME ?? 'light', frames = (process.env.FRAMES ?? 'Page,Popover,Dialog,Sheet').split(','), W = +(process.env.WIDTH ?? 560), H = +(process.env.HEIGHT ?? 720)
const rest = async (p, ms = 700) => { await p.waitForTimeout(ms); await p.evaluate(() => new Promise((r) => { let n = 0; const f = () => (++n > 3 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f) })) }
const over = (l, x, y) => async (p) => { const b = await p.locator(l).first().boundingBox(); await p.mouse.move(b.x + b.width * x - 20, b.y + b.height * y); await p.mouse.move(b.x + b.width * x, b.y + b.height * y, { steps: 3 }) }
const click = (role, name) => async (p) => { await p.getByRole(role, { name }).first().click() }
const key = (k) => async (p) => { await p.keyboard.press(k) }
const STEPS = {
  scatter: [['read', over('[data-part] [aria-label=Houses]', 0.5, 0.5)], ['keys', async (p) => { await p.locator('[data-part] [aria-label=Houses][tabindex]').first().focus(); await p.keyboard.press('End') }], ['away', async (p) => { await p.keyboard.press('Escape').catch(() => {}); }]],
  sankey: [['read', over('[data-part] [aria-label=Money]', 0.02, 0.4)], ['band', over('[data-part] [aria-label=Money]', 0.7, 0.3)], ['away', async (p) => { await p.mouse.move(3, 3) }]],
  share: [['open', click('button', 'Share')], ['busy', async (p) => { await p.getByRole('button', { name: /Kwame/ }).click(); await p.waitForTimeout(350) }], ['after', async (p) => p.waitForTimeout(3000)]],
  user: [['open', click('button', /Account/)], ['chosen', click('menuitemradio', /Tide/)]],
  language: [['open', click('button', /Language/)], ['chosen', click('menuitemradio', /Deutsch/)]],
  workspace: [['open', click('button', /Workspace/)], ['chosen', click('menuitemradio', /North/)], ['after', async (p) => p.waitForTimeout(1500)]],
  duration: [['keys', async (p) => { await p.locator('[data-part] [data-wheel]').first().focus(); await p.keyboard.press('ArrowDown') }], ['wheel', async (p) => { await p.locator('[data-part] [data-wheel]').last().hover(); await p.mouse.wheel(0, 120) }]],
  stack: [['next', click('button', 'Next card')], ['drag', async (p) => { const b = await p.getByRole('group', { name: /2 of 4/ }).first().boundingBox(); await p.mouse.move(b.x + 150, b.y + 15); await p.mouse.down(); await p.mouse.move(b.x + 100, b.y + 18, { steps: 4 }); await p.mouse.move(b.x + 40, b.y + 18, { steps: 4 }) }], ['gone', async (p) => p.mouse.up()]],
  talk: [['reply', async (p) => { await p.getByRole('button', { name: /Reply/ }).first().click(); await p.keyboard.type('By the lake') }], ['menu', async (p) => { await p.keyboard.press('Escape'); await p.getByRole('button', { name: /More Kwame/ }).click() }], ['edit', click('menuitem', 'Edit')]],
  icon: [['open', click('button', /Choose an icon/)], ['typed', async (p) => { await p.keyboard.type('fl') }], ['chosen', key('Enter')]],
  iconpanel: [['typed', async (p) => { await p.locator('[data-part] input').first().click(); await p.keyboard.type('te') }], ['chosen', key('Enter')]],
  testimonial: [['more', click('button', 'Read more')], ['less', click('button', 'Show less')]],
  spotlight: [['over', over('[data-spotlight-card]', 0.5, 0.4)], ['pressed', click('button', 'Try')], ['away', async (p) => p.mouse.move(2, 2)]],
  recorder: [['hears', async (p) => p.locator('[data-glass-recorder]').click()], ['held', async (p) => { await p.keyboard.down('Control'); await p.keyboard.down('Shift') }], ['taken', async (p) => { await p.keyboard.press('KeyP'); await p.keyboard.up('Shift'); await p.keyboard.up('Control') }]],
  look: [['open', click('button', /The bay/)], ['text', key('ArrowRight')], ['none', key('ArrowRight')], ['shut', key('Escape')]],
  zone: [['open', async (p) => p.locator('[data-part] input').first().click()], ['typed', async (p) => { await p.keyboard.type('berl') }], ['chosen', key('Enter')]],
}
module.exports = async ({ open, ok, browser }) => {
  for (const frame of frames) {
    const pics = []
    for (const nogl of process.env.GL === 'gl' ? [false] : process.env.GL === 'no' ? [true] : [false, true]) {
      const p = await open('g/Scene', { theme, nogl, width: W, height: H, dir: process.env.RTL ? 'rtl' : 'ltr', lang: `en&part=${part}&frame=${frame}`, timeout: 20000 })
      const shot = async (n) => { await rest(p, nogl ? 700 : 1500); const f = path.join(__dirname, `.p-${part}-${theme}-${frame}-${pics.length}.png`); await p.screenshot({ path: f, timeout: 60000 }); pics.push([`${frame} ${nogl ? 'plain' : 'GLASS'} ${n}`, f]) }
      try {
        if (frame !== 'Page') { await p.getByRole('button', { name: 'Frame' }).click(); await rest(p, 1200) }
        await shot('before')
        for (const [n, f] of STEPS[part]) { await f(p); await shot(n) }
        if (frame !== 'Page') { for (let i = 0; i < 4 && (await p.locator('[data-part]').count()); i++) { await p.keyboard.press('Escape'); await rest(p, 900) } await shot('shut'); ok(`${part} ${frame}: shut`, !(await p.locator('[data-part]').count())) }
        console.log('LOG', part, frame, nogl ? 'plain' : 'glass', JSON.stringify(await p.evaluate(() => window.log)))
      } catch (e) { ok(`${part} ${frame} ${nogl}`, false, e.message.slice(0, 400)); await shot('FAILED') }
      await p.done()
    }
    await L.montage(browser, path.join(__dirname, `${part}-${theme}-${frame}.png`), process.env.GL ? pics.length : pics.length / 2, 330, pics); pics.forEach(([, f]) => fs.rmSync(f, { force: true }))
  }
}
