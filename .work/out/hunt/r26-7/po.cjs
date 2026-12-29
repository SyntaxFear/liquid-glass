const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('po/Club', { height: 1500, nogl: true })
  const t = (i) => p.locator(i).innerText().then((x) => x.replace(/\n/g, ' '))
  await p.click('#fol'); await settle(p, 600); console.log('follow', await p.getAttribute('#fol', 'aria-pressed'), await p.evaluate(() => localStorage.f)); await p.screenshot({ path: O + 'a1.png' })
  await p.locator('#one label', { hasText: 'Ali and' }).click(); await settle(p, 600); console.log(await t('#one')); await p.locator('#one label', { hasText: 'Emma' }).click(); await settle(p, 600); console.log(await t('#one'))
  await p.locator('#many label', { hasText: 'Monday' }).click(); await p.locator('#many label', { hasText: 'Wedday' }).click(); await settle(p, 500); console.log(await t('#many')); await p.click('text=Send'); await settle(p, 500); console.log('sent', await t('#sent')); await p.screenshot({ path: O + 'a2.png' })
  await p.locator('#req label', { hasText: 'At home' }).click(); await p.click('text=Send'); await settle(p, 400); console.log('sent', await t('#sent'))
  await p.reload(); await settle(p, 1000); console.log('again', await t('#one'), '//', await t('#many'), await p.getAttribute('#fol', 'aria-pressed'))
  await p.click('text=Take my vote'); await settle(p, 400); console.log(await t('#one'))
  await p.locator('#one [data-poll-well]').first().focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await settle(p, 400); console.log('keys', await t('#one')); await p.getByRole('button', { name: 'End', exact: true }).click(); await settle(p, 500); await p.screenshot({ path: O + 'a3.png' }); console.log(await t('#one')); await p.done()
  p = await open('po/Club', { width: 390, height: 1500, touch: true, theme: 'dark' }); await p.locator('#one label', { hasText: 'Dune' }).tap(); await p.tap('#fol'); await settle(p, 1500); await p.screenshot({ path: O + 'a4.png', fullPage: true }); await p.done()
}
