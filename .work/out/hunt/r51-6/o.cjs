const { said, foc } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('o/App', { width: 1280, height: 900, wait: 2000, quiet: true, nogl: true })
  await p.getByRole('button', { name: 'Lamps Go On', exact: true }).focus()
  for (let i = 0; i < 4; i++) { await p.getByRole('button', { name: /^More/ }).last().focus(); await p.keyboard.press('Enter'); await settle(p, 400); await p.keyboard.press('Enter'); await settle(p, 1200); console.log(i, await foc(p)) }
  await p.keyboard.press('F6'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 900); console.log('undo', await foc(p), await p.locator('ul[aria-label] li, [role=list] li').allInnerTexts())
  await p.getByRole('button', { name: /^Notifications/ }).first().focus(); await p.keyboard.press('Enter'); await settle(p, 600); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await settle(p, 900); console.log('cleared', await foc(p)); await p.keyboard.press('Escape'); await settle(p, 600); console.log(await foc(p)); await p.done()
}
