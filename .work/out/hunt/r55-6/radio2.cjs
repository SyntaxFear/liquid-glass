const D = '/home/user/liquid-glass/.work/out/hunt/r55-6'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !!process.env.TOUCH
  const p = await open('radio/App', { nogl: true, width: T ? 390 : 1280, height: T ? 844 : 900, touch: T, wait: 1200 })
  const { pic, step, b } = require(D + '/lib.cjs')(x, p, T ? 'rt' : 'r'), go = (l) => T ? l.tap() : l.click()
  const f = (n) => p.getByRole('textbox', { name: n, exact: true }), count = () => p.getByText(/^\d+ contacts$/).allTextContents()
  const tab = (n) => p.getByRole('tab', { name: n }), cross = async (n) => go(tab(n).locator('xpath=ancestor::*[@data-sortable-row]').locator('svg').last().locator('xpath=..'))
  const tabs = async () => (await p.getByRole('tab').allTextContents()).join(' / ')
  await step('heat', async () => { const g = p.getByRole('slider', { name: /Contacts by band/ }); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); const X = r.x + r.width * .6, Y = r.y + r.height * .5; await (T ? p.touchscreen.tap(X, Y) : p.mouse.click(X, Y)) }); await pic(20); console.log(await count())
  await step('delete one', async () => { await go(p.getByRole('button', { name: /^Delete / }).first()) }, 700); console.log(await count()); await pic(21)
  await step('undo', () => go(b('Undo')), 700); console.log(await count())
  await step('delete by key', async () => { await p.getByRole('button', { name: /^Delete / }).nth(1).focus(); await p.keyboard.press('Enter') }, 700)
  await step('all', () => go(p.getByRole('button', { name: /show all/ })), 600); console.log(await count())
  await step('close unsaved', () => cross(/Home/), 900); await pic(22)
  await step('keep', () => go(b('Keep it')), 700)
  await step('close 2', () => cross(/Home/), 900); await step('do', () => go(b('Close it')), 900); await pic(23); console.log(await tabs(), await count())
  await step('close last', () => cross(/Field/), 900); await pic(24); console.log(await tabs())
  await step('add to none', () => go(p.getByRole('button', { name: /New tab/ })), 800); await pic(25); console.log(await tabs(), await count())
  await step('new two', async () => { await go(p.getByRole('button', { name: /New tab/ })); await go(p.getByRole('button', { name: /New tab/ })) }, 800); console.log(await tabs()); await pic(26)
  await step('joy', async () => { const j = p.getByRole('slider', { name: 'Turn the antenna' }); await j.scrollIntoViewIfNeeded(); const r = await j.boundingBox(); if (!T) { await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width + 40, r.y + 20, { steps: 5 }); await settle(p, 700); await pic(27); console.log(await p.locator('[data-angle]').textContent()); await p.mouse.up() } else { await j.focus(); await p.keyboard.down('ArrowRight'); await settle(p, 600); await p.keyboard.up('ArrowRight') } }, 600); await pic(28); const a = await p.locator('[data-angle]').textContent(); await settle(p, 300); console.log(a, await p.locator('[data-angle]').textContent(), await p.getByText('Stands still').count())
  if (!T) {
    await step('ctrl k', () => p.keyboard.press('Control+k'), 900); await step('close', () => p.keyboard.press('Escape'), 700)
    await step('keys', () => go(b('Keys')), 800)
    await step('rec', async () => { await go(b(/^New contact/).last()) ; await p.keyboard.press('Control+j') }, 500); await pic(29)
    await step('rec next: taken', async () => { await go(b(/^Next log/)); await p.keyboard.press('Alt+n') }, 500); await pic(30)
    await step('rec next', async () => { await p.keyboard.press('Alt+t') }, 500); await pic(31)
    await step('esc', () => p.keyboard.press('Escape'), 700)
    await step('old', () => p.keyboard.press('Control+k'), 700); await step('esc', () => p.keyboard.press('Escape'), 600); await step('use j', () => p.keyboard.press('Control+j'), 900); await step('esc', () => p.keyboard.press('Escape'), 700); await step('next', () => p.keyboard.press('Alt+t')); await step('north', () => p.keyboard.press('Alt+n')); await pic(32)
  }
  await step('scroll', () => p.evaluate(() => scrollTo(0, 99999)), 700); await pic(33); await step('top', () => go(b('Back to top')), 1500); await pic(34); console.log(await p.evaluate(() => scrollY))
  await p.done()
}
