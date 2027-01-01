const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('yard/App', { nogl: true, width: 1280, height: 860 }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o })
  const T = () => p.locator('[data-float]').textContent()
  const drag = async (x, y, dx) => { await p.mouse.move(x, y); await p.mouse.down(); for (let i = 1; i <= 10; i++) { await p.mouse.move(x + dx * i / 10, y); await settle(p, 20) } await settle(p, 200); await pic(p, 'y1b'); await p.mouse.up(); await settle(p, 700) }
  await drag(640, 228, 31 * 2); console.log(await T()); await pic(p, 'y1c'); ok('a drag opens nothing', !(await p.getByRole('dialog').count()))
  if (await B('Undo').count()) { await B('Undo').click(); await settle(p, 900); console.log('undo', await T()) } 
  await drag(640, 228, 31 * 9); console.log('far', await T()); await pic(p, 'y1d'); if (await B('Undo').count()) { await B('Undo').click(); await settle(p, 900); console.log('undo', await T()) } 
  await p.mouse.click(540, 192); await settle(p, 700); await pic(p, 'y1e'); console.log('sheet', await p.getByRole('dialog').innerText().catch(() => 'none')); await B('It is done').click(); await settle(p, 900); await pic(p, 'y1f'); console.log('focus', await focus(p))
  await p.getByRole('slider', { name: /winter/ }).focus(); await p.keyboard.press('Home'); console.log(await p.getByRole('slider', { name: /winter/ }).getAttribute('aria-valuetext')); await p.keyboard.press('End'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('Space'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); await p.keyboard.press('Space'); await settle(p, 700); console.log('keys', await T(), await p.getByRole('slider', { name: /winter/ }).getAttribute('aria-valuetext')); await pic(p, 'y1g')
  await p.keyboard.press('Enter'); await settle(p, 500); console.log('enter', await p.getByRole('dialog').count())
  await p.getByRole('button', { name: 'Costs' }).click(); await settle(p, 500); await p.getByRole('button', { name: 'The winter' }).first().click(); await settle(p, 700); console.log('back', await T()); await pic(p, 'y1h')
  await p.done()
}
