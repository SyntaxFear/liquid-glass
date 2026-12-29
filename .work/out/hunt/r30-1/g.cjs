// PART=… FRAMES=Page,Popover THEMES=light,dark : each step pictured in real glass and without
const part = process.env.PART ?? 'radial', fs = require('fs'), D = __dirname
const frames = (process.env.FRAMES ?? 'Page,Popover').split(','), themes = (process.env.THEMES ?? 'light').split(','), gls = (process.env.GL ?? '1,0').split(',')
module.exports = async ({ open, ok, settle }) => {
  const b = (p, n) => p.getByRole('button', { name: n, exact: true })
  const mid = async (l) => { const r = await l.boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r] }
  const jobs = {
    radial: [async (p) => b(p, 'Add').click(), async (p) => p.getByRole('menuitem', { name: 'Photo' }).hover(), async (p) => p.getByRole('menuitem', { name: 'Photo' }).click()],
    clock: [async (p) => b(p, /More.*Lisbon|Lisbon/).first().click(), async (p) => p.getByRole('menuitem').first().click()],
    confetti: [async (p) => { await b(p, 'Throw').click(); await settle(p, 100) }, async (p) => b(p, 'Win').click()],
    transfer: [async (p) => { await p.getByRole('option', { name: 'Tea' }).click(); await p.getByRole('option', { name: 'Camera' }).click() }, async (p) => b(p, 'Add').or(p.getByRole('button', { name: /^Add/ })).first().click(), async (p) => { const f = p.getByRole('textbox').first(); await f.click(); await p.keyboard.type('zz') }],
    poll: [async (p) => p.locator('[data-poll-answer]').first().click(), async (p) => p.locator('[data-poll-answer]').nth(1).click()],
    masonry: [async (p) => p.getByRole('button', { name: /Like/ }).nth(2).click(), async (p) => b(p, 'More').click()],
    tabs: [async (p) => p.getByRole('tab', { name: 'Budget' }).click(), async (p) => b(p, 'New tab').click(), async (p) => { await p.getByRole('tab', { name: 'New' }).focus(); await p.keyboard.press('Delete') }],
    card: [async (p) => { await p.getByLabel('Card number').click(); await p.keyboard.type('42424242424242421234', { delay: 20 }) }, async (p) => { await p.keyboard.press('Tab'); await p.keyboard.press('Tab') }],
    radar: [async (p) => { const [x, y, r] = await mid(p.getByRole('slider')); await p.mouse.move(x + 70, y, { steps: 3 }) }, async (p) => p.mouse.move(2, 2)],
    candles: [async (p) => { const [x, y] = await mid(p.getByRole('slider')); await p.mouse.move(x + 60, y, { steps: 3 }) }, async (p) => p.mouse.move(2, 2)],
    battery: [async (p) => b(p, 'Plug').click()],
    drawing: [async (p) => { const [x, y] = await mid(p.getByRole('application')); await p.mouse.move(x - 80, y); await p.mouse.down(); await p.mouse.move(x, y - 50, { steps: 8 }); await p.mouse.move(x + 80, y + 40, { steps: 8 }) }, async (p) => p.mouse.up(), async (p) => b(p, /Color/).first().click(), async (p) => p.getByRole('menuitemradio', { name: 'Blue' }).click()],
    like: [async (p) => p.getByRole('button', { name: /Like/ }).first().click(), async (p) => p.getByRole('button', { name: /Like/ }).nth(1).click()],
    gantt: [async (p) => { const [x, y, r] = await mid(p.getByRole('slider')); await p.mouse.move(x, r.y + 26 + 18, { steps: 3 }) }, async (p) => { const e = await p.locator('[data-mark=bar]').first().boundingBox(); await p.mouse.move(e.x + 20, e.y + 9); await p.mouse.down(); await p.mouse.move(e.x + 90, e.y + 9, { steps: 6 }) }, async (p) => p.mouse.up()],
  }[part]
  for (const frame of frames) for (const theme of themes) for (const gl of gls) {
    const p = await open('g/Scene', { in: `Page&part=${part}&frame=${frame}`, theme, nogl: gl === '0', width: +process.env.W || 760, height: +process.env.H || 640, timeout: 45000 }), k = `${part} ${frame} ${theme} ${gl === '1' ? 'gl' : 'no'}`
    const rest = gl === '1' ? 1600 : 700, pics = []
    const pic = async (n) => { const f = `${D}/${part}-${frame}-${theme}-${gl}-${n}.png`; await p.screenshot({ path: f }); pics.push(f) }
    try {
      if (frame !== 'Page') { await b(p, 'Open').click(); await settle(p, rest + 600) }
      await pic(0); let n = 1
      for (const j of jobs) { await j(p); if (process.env.MID) { await settle(p, 120); await pic(n + 'm') } await settle(p, rest); await pic(n++) }
      console.log(k, JSON.stringify(await p.evaluate(() => window.log)).slice(0, 300))
      if (frame !== 'Page') { await p.keyboard.press('Escape'); await settle(p, 500); if (await p.getByText('Title', { exact: true }).count()) { await p.keyboard.press('Escape'); await settle(p, 700) } await settle(p, 400); await pic(9); ok(k + ' shut', !(await p.getByText('Title', { exact: true }).count()) && (await p.evaluate(() => document.activeElement.textContent)).startsWith('Open'), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100))) }
    } catch (e) { ok(k + ' ran', false, e.message.slice(0, 400)); await pic('x') }
    await p.done()
  }
}
