const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('rm/Board', { height: 640 }); const t = () => p.evaluate(() => [document.querySelector('#log').textContent, document.activeElement.getAttribute('aria-label') ?? document.activeElement.tagName, [...document.querySelectorAll('[role=menu]')].length].join(' | '))
  const b = (n) => p.getByRole('button', { name: n, exact: true })
  await b('Note Call the printer').click(); await settle(p, 1500); await p.screenshot({ path: O + 'c1.png' }); await p.getByRole('menuitem', { name: 'Edit' }).click(); await settle(p, 1200); await p.screenshot({ path: O + 'c2.png' })
  await p.fill('[role=dialog] input', 'Call Luka'); await b('Done').click(); await settle(p, 900); console.log('edited', await t(), await p.locator('text=Call Luka').count())
  await b('New').click(); await settle(p, 1500); await p.getByRole('menuitem', { name: 'Voice' }).hover(); await settle(p, 900); await p.screenshot({ path: O + 'c3.png' }); await p.getByRole('menuitem', { name: 'Voice' }).click(); await settle(p, 900); console.log(await t())
  await p.done()
  p = await open('rm/Board', { height: 640, nogl: true }); await b('Note Order paper').focus(); await p.keyboard.press('Enter'); await settle(p, 500); console.log(await t()); await p.keyboard.press('ArrowRight'); console.log(await t()); await p.keyboard.press('Enter'); await settle(p, 500); console.log('copy', await t())
  await p.keyboard.press('ArrowUp'); await settle(p, 400); console.log(await t()); await p.keyboard.press('Enter'); await settle(p, 500); console.log('deleted', await t()); await p.done()
  p = await open('rm/Board', { width: 390, height: 700, touch: true, theme: 'dark' }); await b('New').tap(); await settle(p, 1800); await p.screenshot({ path: O + 'c4.png' }); await p.getByRole('menuitem', { name: 'Photo' }).tap(); await settle(p, 900); console.log(await t()); await b('Note Order paper').tap(); await settle(p, 1500); await p.screenshot({ path: O + 'c5.png' }); await p.done()
  p = await open('rm/Demos', { width: 390, height: 900, touch: true, nogl: true }); await p.screenshot({ path: O + 'c6.png' }); await p.done()
}
