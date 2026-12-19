module.exports = async ({ open }) => {
  const N = { nogl: true, width: 1100, height: 900 }
  let p = await open('Names', N); console.log((await p.locator('body').ariaSnapshot()).replace(/\n\s+- spinbutton[^\n]*/g, m => /First|Last|Month/.test(m) ? m : '').slice(0, 5500)); await p.close()
  p = await open('Forms', N); await p.getByRole('button', { name: 'Send' }).click(); console.log('FORM', await p.evaluate(() => window.sent)); await p.close()
  p = await open('Reels', N); await p.waitForTimeout(1500); await p.getByRole('button', { name: 'Send' }).click(); console.log('REEL', await p.evaluate(() => [window.sent, window.log]))
  await p.screenshot({ path: __dirname + '/reels.png' })
  await p.getByRole('button', { name: 'Set' }).click(); await p.waitForTimeout(2500); await p.getByRole('button', { name: 'Send' }).click(); console.log('SET', await p.evaluate(() => [window.sent, window.log]))
  await p.getByRole('group', { name: 'Nulled' }).getByRole('spinbutton').first().press('ArrowUp'); await p.waitForTimeout(600); console.log('null first key', await p.evaluate(() => window.log), await p.getByRole('group', { name: 'Nulled' }).ariaSnapshot()); await p.close()
}
