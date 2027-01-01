const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('radio/App', { nogl: true, width: 1280, height: 860 }); const B = (n, o = {}) => p.getByRole('button', { name: n, exact: true, ...o }); const tab = (n) => p.getByRole('tab', { name: n }).click()
  await settle(p, 300); await pic(p, 'q1a'); const rows = async () => (await p.getByRole('list', { name: 'Who was heard' }).innerText()).replace(/\s+/g, ' ')
  console.log(await rows())
  await p.getByRole('switch', { name: 'Another time' }).click(); await settle(p, 900); await p.getByRole('slider', { name: 'Hours on' }).focus(); for (let i = 0; i < 16; i++) await p.keyboard.press('ArrowRight'); await settle(p, 900); await pic(p, 'q1b'); console.log(await rows())
  await p.getByRole('button', { name: /^More/ }).nth(1).click({ force: true }); await settle(p, 400); await pic(p, 'q1c'); await p.getByRole('menuitem', { name: 'Remove' }).click(); await settle(p, 800); console.log('removed', await rows(), await focus(p)); await pic(p, 'q1d'); await B('Undo').click(); await settle(p, 800); console.log('undone', await rows())
  await B('Write one down').click(); await settle(p, 1200); await pic(p, 'q1e'); await B('Write it down').click(); await settle(p, 400); console.log('early', await focus(p)); await p.keyboard.type('ja1xyz'); await p.keyboard.press('Enter'); await settle(p, 1000); await pic(p, 'q1f'); console.log('taken', await focus(p))
  await p.getByLabel('Call sign').fill('5Z4MM'); const w = p.getByRole('listbox'); await w.nth(1).focus(); await p.keyboard.press('End'); await settle(p, 900); console.log(await p.locator('[data-mhz]').textContent()); await w.nth(0).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 1000); console.log(await p.locator('[data-mhz]').textContent()); await pic(p, 'q1g'); await p.keyboard.press('ArrowUp'); await settle(p, 900)
  await B('Write it down').click(); await settle(p, 1400); await pic(p, 'q1h'); console.log(await rows(), await focus(p))
  await p.getByRole('switch', { name: 'Another time' }).click(); await settle(p, 1100); await pic(p, 'q1i')
  await p.done()
}
