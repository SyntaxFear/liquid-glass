// Leaving with something open, a camera that is not there, another width in the middle, back and forth quickly.
const { focus, pic, wide } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('rental/App', { nogl: true, width: 1280, height: 860 })
  await p.getByText('Camper for two').click(); await settle(p, 900); await p.getByRole('button', { name: 'See when it is free' }).click(); await settle(p, 1300)
  await p.getByRole('option').first().click(); await p.getByLabel('Name on the licence').fill('I'); await p.getByRole('button', { name: 'Book', exact: true }).click(); await settle(p, 300)
  // pressed twice while it is sent; a narrower window
  await p.setViewportSize({ width: 390, height: 844 }); await settle(p, 1500); await pic(p, 'x1'); await p.getByRole('option').nth(1).click(); await p.getByRole('button', { name: 'Book', exact: true }).dblclick(); await settle(p, 2800); await pic(p, 'x2'); await p.setViewportSize({ width: 1280, height: 860 }); await settle(p, 500); await p.getByRole('button', { name: 'To my trips' }).click(); await settle(p, 500); ok('one trip', (await p.getByRole('button', { name: 'Get the key' }).count()) === 1)
  await p.getByRole('button', { name: 'Get the key' }).click(); await settle(p, 800); await p.getByRole('button', { name: 'Start the camera' }).click(); await settle(p, 1500); await pic(p, 'x3'); console.log(await focus(p), '|', (await p.getByRole('dialog').innerText()).replace(/\n/g, ' / ')); await p.getByRole('button', { name: 'Not now' }).click(); await settle(p, 700); console.log(await focus(p))
  await p.getByRole('button', { name: 'Get the key' }).click(); await settle(p, 800); await pic(p, 'x4'); await p.getByRole('dialog').getByRole('textbox').fill('box-1'); await p.keyboard.press('Enter'); await settle(p, 100); await p.keyboard.press('Escape'); await settle(p, 1500); await p.getByRole('button', { name: 'Get the key' }).click(); await settle(p, 800); await pic(p, 'x5'); await p.keyboard.press('Escape')
  await settle(p, 600); await p.getByRole('button', { name: 'Cancel trip' }).click(); await settle(p, 300); await p.getByRole('button', { name: /^Notifications/ }).click(); await settle(p, 900); await p.getByRole('dialog').getByRole('button', { name: 'More' }).first().click(); await settle(p, 500); await p.getByRole('menuitem', { name: 'Clear' }).click(); await settle(p, 700); await pic(p, 'x6'); console.log('cleared', await focus(p), 'toast', await p.getByRole('button', { name: 'Undo' }).count())
  await p.done()
}
