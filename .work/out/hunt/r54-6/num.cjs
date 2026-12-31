const L = require('./lib.cjs')
module.exports = async ({ open }) => { for (const s of ['Plain', 'Kit']) for (const way of ['keys', 'screen']) for (const named of [0, 1]) for (const at of ['Strength', 'Name']) {
  const p = await open('num/' + s, { nogl: true }); const box = (n) => p.getByRole('textbox', { name: n })
  if (named) { await box('Name').click(); await p.keyboard.type('Li') }
  await box(at).click(); if (at === 'Strength') await p.keyboard.type('19'); 
  if (way === 'keys') await p.keyboard.press('Enter'); else await p.getByRole('button', { name: 'join' }).click(); await p.waitForTimeout(700)
  console.log(s, way, named ? 'named' : 'no name', 'in ' + at, '|', await L.said(p), '|', await L.foc(p), '|', (await p.locator('form').innerText()).split('\n').slice(0, 3).join('/')); await p.done() } }
