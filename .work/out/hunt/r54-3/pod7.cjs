const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  let p = await open('podcast/App', { nogl: true, width: 1280, height: 900 })
  await p.getByRole('link', { name: 'Cover', exact: true }).click(); await p.getByRole('button', { name: /^Choose a gradient/ }).click(); await settle(p, 700); const d = p.getByRole('dialog')
  const a = d.getByLabel('Angle'); await a.fill('45'); await p.keyboard.press('Enter'); await settle(p, 300); console.log(await p.locator('button', { hasText: /Linear \d/ }).first().textContent(), 'open', await d.count()); await p.keyboard.press('Shift+ArrowUp'); await settle(p, 200); console.log(await a.inputValue())
  await d.getByRole('button', { name: /^Type/ }).click(); await settle(p, 500); await pic(p, 'p7a')
  await p.keyboard.press('Escape'); await settle(p, 500); console.log('escape', await focus(p), await d.count()); await p.keyboard.press('Escape'); await settle(p, 500)
  await p.getByRole('button', { name: 'Save', exact: true }).click(); await settle(p, 1000); await p.getByRole('button', { name: 'Save', exact: true }).click(); await settle(p, 1200); await p.getByRole('link', { name: 'Listeners' }).click(); await p.getByRole('link', { name: 'Cover', exact: true }).click(); await settle(p, 500); await pic(p, 'p7b')
  await p.done()
  p = await open('podcast/App', { width: 1280, height: 900, theme: 'dark', wait: 2500 })
  await p.getByRole('link', { name: 'Cover', exact: true }).click(); await settle(p, 1500); await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 7000); await pic(p, 'p7c'); await p.keyboard.press('Escape'); await settle(p, 1500); await p.getByRole('button', { name: /^Choose a gradient/ }).click(); await settle(p, 7000); await pic(p, 'p7d')
  await p.done()
}
