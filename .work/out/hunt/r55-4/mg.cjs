// real glass, dark, right to left: day, cost, news of the moving firm
const L = require('./lib.cjs')
module.exports = async ({ open }) => { const p = await open('move/App', { theme: 'dark', dir: 'rtl', lang: 'ar', width: 1100, height: 900, wait: 1500 })
  const tab = async (n) => { await p.getByRole('tab', { name: n }).click(); await p.mouse.move(5, 5); await p.waitForTimeout(3000) }
  await tab('Day'); await p.getByRole('option').nth(1).click(); await p.waitForTimeout(1200); await L.shot(p, 'mg1')
  await tab('Cost'); await p.getByRole('slider', { name: 'Diesel' }).focus(); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(1500); await L.shot(p, 'mg2')
  await p.mouse.wheel(0, 500); await p.waitForTimeout(700); await p.getByRole('slider', { name: 'Where the money goes' }).focus(); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(1500); await L.shot(p, 'mg3')
  await tab('News'); await p.getByRole('button', { name: 'With a key' }).click(); await p.waitForTimeout(2500); await L.shot(p, 'mg4'); await p.done() }
