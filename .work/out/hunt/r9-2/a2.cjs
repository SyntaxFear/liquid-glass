module.exports = async ({ open }) => {
  let p = await open('Two', { theme: 'dark', nogl: true }); const w = (n) => p.waitForTimeout(n)
  await p.locator('[name=nat]').selectOption('b'); await p.locator('select[name=kit]').selectOption('b'); await p.getByRole('textbox', { name: 'otp' }).click(); await p.keyboard.type('1234'); await p.getByLabel('inp').fill('xx')
  for (let i = 0; i < 4; i++) { console.log(await p.evaluate(() => JSON.stringify([...new FormData(document.querySelector('form'))]))); await p.getByRole('button', { name: 'Save' }).click(); await w(700) }
  await p.context().close()
  p = await open('Grid', { theme: 'dark' }); const at = () => p.evaluate(() => [...document.querySelectorAll('[data-slot=field]')].map((f) => { const l = f.querySelector('label').getBoundingClientRect(), i = f.querySelector('input').getBoundingClientRect(); return `label ${Math.round(l.top)}-${Math.round(l.bottom)} input ${Math.round(i.top)}` }).join(' | '))
  console.log(await at()); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(1500); console.log(await at()); await p.screenshot({ path: 'grid.png', clip: { x: 0, y: 0, width: 640, height: 260 } })
}
