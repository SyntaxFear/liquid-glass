const { rest, snap } = require('./rig.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('rec/R', { width: 340, height: 160, timeout: 45000 }); let n = 0; const shot = () => p.screenshot({ path: `${__dirname}/pic/r${n++}.png` }), b = p.locator('[data-glass-recorder]')
  await b.click(); await p.keyboard.down('Control'); await p.keyboard.down('Shift'); await p.waitForTimeout(700); await shot()
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; document.documentElement.dir = 'rtl'; set({ size: 'lg', labels: { press: 'اضغط' } }) }); await rest(p, 4000); await shot()
  await p.keyboard.up('Shift'); await p.keyboard.press('s'); await p.waitForTimeout(500); await shot(); await p.keyboard.press('j'); await p.keyboard.up('Control'); await p.waitForTimeout(200); ok('taken', await p.evaluate(() => v) === 'mod+j', await p.evaluate(() => JSON.stringify(told)))
  await rest(p, 4000); await shot(); await p.evaluate(() => sv('')); await rest(p, 3000); await shot(); await p.evaluate(() => sv('mod+shift+p')); await p.waitForTimeout(100); await p.evaluate(() => sv('')); await p.waitForTimeout(100); await p.evaluate(() => sv('mod+shift+p')); await rest(p, 3000); await shot()
  await b.click(); await p.evaluate(() => sv('alt+x')); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await rest(p, 3000); await shot(); await b.click(); await p.evaluate(() => set({ disabled: true })); await p.waitForTimeout(300); await p.keyboard.press('Control+l'); ok('off: hears nothing', await p.evaluate(() => v) === 'alt+x'); await p.evaluate(() => set({})); await rest(p, 3000); await shot(); await p.done()
}
