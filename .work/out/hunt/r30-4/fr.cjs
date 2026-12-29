// PARTS=.. FRAMES=.. THEMES=..: a picture of each step with glass and without, side by side
const fs = require('fs'), O = __dirname + '/pics/'; fs.mkdirSync(O, { recursive: true })
const P = (process.env.PARTS ?? 'onb').split(','), F = (process.env.FRAMES ?? 'Page,Popover,Dialog,Sheet').split(','), T = (process.env.THEMES ?? 'light').split(',')
const B = (p, n) => p.getByRole('button', { name: n, exact: true }).first()
const down = async (p, l) => { const b = await l.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down() }
const steps = {
  onb: [async (p) => B(p, 'Choose').click(), async (p) => p.getByRole('button', { name: /Get ready/ }).click()],
  story: [async (p) => p.locator('[data-part] button').first().click()],
  ticket: [async (p) => B(p, 'Show the way').hover()],
  json: [async (p) => p.locator('[data-json-path="/customer"]').click(), async (p) => p.getByRole('textbox', { name: 'Search' }).fill('tb')],
  hold: [async (p) => { await down(p, B(p, 'Hold to leave')); await p.waitForTimeout(500) }, async (p) => { await p.waitForTimeout(500); await p.mouse.up(); await down(p, B(p, 'Hold in glass')); await p.waitForTimeout(2300); await p.mouse.up() }],
  result: [async (p) => B(p, 'Another card').click()],
  gauge: [async (p) => B(p, 'Heat').click()],
  call: [async (p) => B(p, 'Mute').click(), async (p) => B(p, 'Leave').hover()],
  feed: [async (p) => B(p, '2 others').click(), async (p) => p.locator('[data-part] time').first().hover()],
  code: [async (p) => { await p.locator('[data-part] textarea').click(); await p.keyboard.type('x(') }, async (p) => p.getByRole('button', { name: /never used/ }).click()],
  casc: [async (p) => p.locator('[data-cascader-field] button').first().click(), async (p) => p.getByRole('option', { name: 'Europe' }).click(), async (p) => p.locator('[data-cascader-search]').fill('po'), async (p) => p.keyboard.press('Enter')],
  head: [async (p) => { await p.mouse.move(300, 300); await p.mouse.wheel(0, 200) }],
  map: [async (p) => p.getByRole('button', { name: /Dry Bridge/ }).first().click()],
  sign: [async (p) => B(p, 'Continue with a passkey').click(), async (p) => p.waitForTimeout(900)],
}
module.exports = async ({ open, ok, browser }) => {
  for (const theme of T) for (const part of P) for (const frame of F) {
    const shots = { gl: [], no: [] }
    for (const nogl of [true, false]) {
      const p = await open('fr/Scene', { in: `Page&part=${part}&frame=${frame}`, nogl, theme, width: +process.env.W2 || 700, height: 720, wait: 1200, timeout: 25000 })
      const shot = async (n) => { await p.waitForTimeout(nogl ? 700 : 2000); const f = `${O}t-${part}-${frame}-${nogl}-${n}.png`; await p.screenshot({ path: f }); shots[nogl ? 'no' : 'gl'].push([`${part} ${frame} ${nogl ? 'nogl' : 'GL'} ${n}`, f]) }
      try {
        if (frame !== 'Page') await B(p, 'Open').click()
        await shot(0); let n = 1
        for (const s of steps[part]) { await s(p); await shot(n++) }
        if (frame !== 'Page') { for (let i = 0; i < (part === 'story' || part === 'casc' || part==='map' ? 3 : 2); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(700) } await shot('end') }
        ok(`${part} ${frame} ${nogl}: ran`, true)
      } catch (e) { ok(`${part} ${frame} ${nogl}: ran`, false, e.message.slice(0, 250)); await shot('err') }
      await p.done()
    }
    const lib = require('/home/user/liquid-glass/.work/tools/lib.cjs'), n = Math.max(shots.no.length, shots.gl.length)
    await lib.montage(browser, `${O}${part}-${frame}-${theme}.png`, n, +process.env.MW || 420, [...shots.no, ...shots.gl])
    for (const [, f] of [...shots.no, ...shots.gl]) fs.unlinkSync(f)
  }
}
