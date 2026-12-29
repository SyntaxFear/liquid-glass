const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('pg/Reader', { width: 390, height: 760, touch: true, theme: 'dark', wait: 5000 }); await p.getByRole('button', { name: 'Next page' }).first().tap(); await settle(p, 3000); console.log(await p.textContent('#now')); await p.screenshot({ path: O + 'f1.png' }); await p.done()
  p = await open('pg/Demos', { width: 1000, height: 1750, nogl: true, wait: 3000 }); await p.screenshot({ path: O + 'f2.png' })
  await p.getByRole('option', { name: /Boats/ }).click(); await settle(p, 1200); const at = () => p.evaluate(() => [document.querySelector('[role=option][aria-selected=true]').textContent, [...document.querySelectorAll('[role=region]')].at(-1).scrollTop].join()); console.log(await at()); await p.getByRole('button', { name: 'Previous page' }).last().click(); await settle(p, 900); console.log(await at()); await p.getByRole('option', { name: /Cover/ }).click(); await settle(p, 900); console.log(await at())
  for (const o of [/harbour/, /Where to eat/, /old streets/]) { await p.getByRole('option', { name: o }).click(); await settle(p, 60) } await settle(p, 1200); console.log('quick', await at()); await p.done()
}
