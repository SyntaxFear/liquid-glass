const O = __dirname
module.exports = async ({ open, ok, settle }) => {
  const wide = async (p, n) => { const r = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok('no wider: ' + n, r[0] <= r[1], r.join('/')) }
  const P = process.env.PART
  if (P === 'demos') for (const [n, theme, width] of [['DemosA', 'light', 900], ['DemosB', 'dark', 900], ['DemosA', 'dark', 390], ['DemosB', 'light', 390]]) { const p = await open('a/' + n, { theme, width, height: 1900, wait: 3000 }); await wide(p, n + width); await p.screenshot({ path: `${O}/${n}-${width}.png` }); await p.done() }
  if (P === 'sign') {
    let p = await open('a/Login', { nogl: true, width: 390, touch: true }); const B = (n) => p.getByRole('button', { name: n })
    await B(/passkey/).tap(); await settle(p, 150); await B(/email/).tap({ force: true }); await p.screenshot({ path: O + '/s1.png' }); await settle(p, 700)
    ok('told once', (await p.evaluate(() => window.told.join())) === 'passkey'); ok('said', (await p.getByRole('alert').innerText()).includes('did not work')); await p.screenshot({ path: O + '/s2.png' })
    await B(/passkey/).focus(); await p.keyboard.press('Enter'); await settle(p, 200); ok('gone meanwhile', (await p.getByRole('alert').innerText()) === ''); await settle(p, 600); ok('said again', (await p.getByRole('alert').innerText()).includes('did not'))
    ok('focus kept', await B(/passkey/).evaluate((e) => e === document.activeElement)); await p.keyboard.press('Enter'); await settle(p, 800); ok('in', await p.locator('#in').count() === 1)
    await B('Sign out').tap(); await settle(p, 500); ok('last kept', (await B(/passkey/).innerText()).includes('Last used'), await B(/passkey/).innerText()); ok('form not sent', !(await p.evaluate(() => window.sent)))
    await p.reload(); await settle(p, 900); ok('second visit', (await B(/passkey/).innerText()).includes('Last used')); await wide(p, 'login'); await p.done()
    p = await open('a/LoginDialog', { theme: 'dark' }); await p.getByRole('button', { name: 'Sign in' }).click(); await settle(p, 800); await p.getByRole('button', { name: /Passkey/ }).click(); await settle(p, 800); await p.screenshot({ path: O + '/s3.png' })
    await p.getByRole('button', { name: 'Email' }).click(); await settle(p, 1300); ok('closed', await p.getByRole('dialog').count() === 0); ok('focus back', await p.evaluate(() => document.activeElement.textContent.includes('Sign in'))); await p.done()
  }
  if (P === 'clock') for (const [theme, width] of [['dark', 900], ['light', 390]]) {
    const p = await open('a/Clocks', { theme, width, touch: width < 400, wait: 2500 }); await p.screenshot({ path: `${O}/c-${width}.png` }); await wide(p, 'clocks')
    await p.getByRole('combobox').click(); await settle(p, 600); await p.getByRole('option', { name: 'Asia/Kolkata' }).click(); await settle(p, 1200); await p.screenshot({ path: `${O}/c2-${width}.png` }); console.log(await p.locator('time').allInnerTexts()); await p.done() }
  if (P === 'candle') {
    let p = await open('a/Live', { nogl: true }); await p.screenshot({ path: O + '/k0.png' }); await p.evaluate(() => load(30)); await settle(p, 1500)
    const s = p.getByRole('slider'); await s.focus(); await p.keyboard.press('End'); await settle(p, 300); const t = () => s.getAttribute('aria-valuetext'); console.log(await t())
    await p.evaluate(() => tick(140)); await settle(p, 900); console.log(await t()); ok('live', (await t()).includes('$140.00')); await p.screenshot({ path: O + '/k1.png' }); await p.evaluate(() => add()); await settle(p, 900); console.log(await t(), await p.locator('#a').innerText()); await p.evaluate(() => load(5)); await settle(p, 900); console.log(await t(), await p.locator('#a').innerText()); await p.screenshot({ path: O + '/k2.png' }); await p.evaluate(() => load(0)); await settle(p, 500); await p.evaluate(() => load(1)); await settle(p, 900); await p.screenshot({ path: O + '/k3.png' }); await p.done()
    p = await open('a/Live', { width: 390, touch: true, theme: 'dark' }); await p.evaluate(() => load(60)); await settle(p, 1800); const b = await p.getByRole('slider').boundingBox(); await p.touchscreen.tap(b.x + b.width * 0.7, b.y + 90); await settle(p, 900); await p.screenshot({ path: O + '/k4.png' }); await wide(p, 'candle'); await p.done()
  }
  if (P === 'weather') for (const [theme, width] of [['light', 390], ['dark', 900]]) {
    const p = await open('a/Weather', { theme, width, touch: width < 400, wait: 300 }); await p.screenshot({ path: `${O}/w0-${width}.png` }); await settle(p, 1500); await p.screenshot({ path: `${O}/w1-${width}.png` }); await p.getByText('°F').first().click(); await settle(p, 1000); await p.getByText('Yakutsk').first().click(); await settle(p, 1800); await p.screenshot({ path: `${O}/w2-${width}.png` }); await wide(p, 'weather'); console.log((await p.locator('#w').innerText()).replace(/\n/g, ' ').slice(0, 300)); await p.done() }
}
