module.exports = async ({ open, ok, settle }) => {
  const y = (p) => p.evaluate(() => Math.round(document.querySelector('[data-slot=scroll-area-viewport]').scrollTop))
  for (const s of ['Same', 'Mixed']) for (const [how, far] of [['the wheel', async (p) => { await p.mouse.move(200, 200); for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 300); await settle(p, 90) } }], ['End', async (p) => { await p.locator('[data-slot=scroll-area-viewport]').focus().catch(() => {}); await p.keyboard.press('End') }], ['the controller', async (p) => p.getByRole('button', { name: 'To 2500' }).click()], ['the bar', async (p) => { await p.evaluate(() => { document.querySelector('[data-slot=scroll-area-viewport]').scrollTop = 60000 }) }]]) {
    const p = await open('up/' + s, { nogl: true }); await far(p); await settle(p, 900); const from = await y(p); const B = p.getByRole('button', { name: 'Back to top' }); const way = []
    for (let n = 0; n < 2; n++) { if (!(await B.count())) break; await B.click(); for (let i = 0; i < 6; i++) { await settle(p, 300); way.push(await y(p)) } way.push('|') }
    ok(`${s}, by ${how}: one press takes it to the top`, from > 400 && way[5] === 0, `from ${from}: ${way.join()}`); await p.done()
  }
}
