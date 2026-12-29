module.exports = async ({ open, ok, settle }) => {
  let p = await open('m2/Add', { nogl: true }); const n = () => p.getByText('Like AB-123-CD.').evaluateAll((l) => l.map((e) => [e.className.slice(0, 30), e.isConnected, getComputedStyle(e).opacity]))
  await p.getByRole('button', { name: 'Add a car' }).click(); await settle(p, 500); await p.locator('input[type=text]').first().click(); await p.keyboard.type('ab1'); await p.keyboard.press('Enter'); await settle(p, 300); await p.keyboard.press('Control+a'); await p.keyboard.type('ab123cd'); await settle(p, 1000); console.log(await n()); await p.screenshot({ path: __dirname + '/m2.png' }); await p.done()
  p = await open('m2/Add', { theme: 'dark', width: 390, height: 700, touch: true }); await p.getByRole('button', { name: 'Add a car' }).tap(); await settle(p, 900); await p.locator('input[type=text]').first().tap(); await p.keyboard.type('ab12'); await settle(p, 500); await p.screenshot({ path: __dirname + '/m1.png' }); await p.done()
}
