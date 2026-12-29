const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('pd/Reader', { height: 760, nogl: true, wait: 2500 }); const n = () => p.textContent('#now'); const b = (x) => p.getByRole('button', { name: x, exact: true }).first()
  console.log(await n()); await p.screenshot({ path: O + 'e1.png' })
  await b('Next page').click().catch(async () => console.log(await p.locator('button').evaluateAll((a) => a.map((e) => e.getAttribute('aria-label') ?? e.textContent).join()))); await settle(p, 900); console.log('next', await n())
  await b('Prices').click(); await settle(p, 1200); console.log('prices', await n()); await p.screenshot({ path: O + 'e2.png' })
  await p.getByText('Copy', { exact: true }).click(); await settle(p, 1500); console.log('copy', await n()); await p.mouse.move(500, 450); for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 300); await settle(p, 80) } await settle(p, 900); console.log('wheeled', await n())
  await p.getByText('Guide', { exact: true }).click(); await settle(p, 1500); console.log('guide', await n())
  await b('Hide').click(); await settle(p, 300); await b('Hide').click(); await settle(p, 1500); console.log('shown again', await n()); await p.screenshot({ path: O + 'e3.png' })
  await p.reload(); await settle(p, 2500); console.log('reload', await n(), await p.evaluate(() => document.querySelector('[role=region]').scrollTop))
  await p.focus('[role=region]'); await p.keyboard.press('Control+f'); await settle(p, 300); await p.keyboard.type('boat'); await settle(p, 900); await p.screenshot({ path: O + 'e4.png' }); for (let i = 0; i < 3; i++) { await p.keyboard.press('Enter'); await settle(p, 700); console.log('match', await p.locator('[role=status]').allInnerTexts(), await n()) } await p.keyboard.press('Escape'); await settle(p, 300); await p.keyboard.press('+'); await settle(p, 800); console.log('zoom', await n(), await p.evaluate(() => document.activeElement.getAttribute('role'))); await p.screenshot({ path: O + 'e5.png' }); await p.keyboard.press('0'); await settle(p, 600); console.log(await n())
  await b('Big').click(); await settle(p, 2500); await p.screenshot({ path: O + 'e6.png' }); await p.keyboard.press('Escape'); await p.done()
}
