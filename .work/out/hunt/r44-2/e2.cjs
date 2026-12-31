const { slow } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('e2/Lazy', { wait: 1500 }); await p.locator('textarea').click(); await p.keyboard.press('Control+Home'); await p.keyboard.press('ArrowRight'); await settle(p, 1200); ok('the two brackets, past an emoji', (await p.evaluate(() => [...document.querySelectorAll('[data-line] span span')].filter((e) => e.className.includes('outline-1')).map((e) => e.textContent).join(''))) === '()'); await p.screenshot({ path: __dirname + '/ed.png', clip: { x: 0, y: 0, width: 600, height: 190 } }); await p.done()
  const t = await open('e2/TransferOwn', { theme: 'dark', width: 390, height: 760, touch: true }); for (const n of ['Coffee', 'Microphone']) await t.locator('[role=option]', { hasText: n }).tap(); await t.getByRole('button', { name: 'Add' }).tap(); await settle(t, 1500); await t.screenshot({ path: __dirname + '/tr.png' }); await t.done()
}
