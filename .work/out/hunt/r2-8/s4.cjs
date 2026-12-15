const { log, said, rec } = require('./lib2.cjs'), D = __dirname + '/'
module.exports = async ({ open }) => {
  const step = async (n, f) => { try { await f() } catch (e) { console.log('!!', n, e.message.slice(0, 200)) } }
  await step('err', async () => {
    const p = await open('err', { theme: 'dark', nogl: true, width: 560, height: 420 })
    console.log('open', await rec(p, [['#al', 'height'], ['#pa', 'top']], 500, () => p.click('#err')))
    await p.screenshot({ path: D + 'err-open.png' })
    console.log('close', await rec(p, [['#al', 'height'], ['#pa', 'top']], 500, () => p.click('#err')))
    // frozen first frames of the way out
    await p.click('#err'); await p.waitForTimeout(500)
    await p.evaluate(() => { const go = (ms) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms }); document.querySelector('#err').click(); return new Promise((r) => setTimeout(() => { go(30); r() }, 0)) })
    await p.screenshot({ path: D + 'err-closing.png' })
  })
  if (process.argv[2] !== 'main') return
  await step('mix', async () => {
    const p = await open('mix', { theme: 'dark', nogl: true, height: 1000 }); p.setDefaultTimeout(5000)
    const S = [['#cb', 'height'], ['#end', 'top']]
    console.log('code tab', await rec(p, S, 500, () => p.locator('#cb').getByText('b.ts', { exact: true }).first().click()))
    const more = p.locator('#cb button[aria-expanded]')
    console.log('code more', await rec(p, S, 600, () => more.click()))
    console.log('code fast', await rec(p, S, 700, async () => { await more.click(); await p.waitForTimeout(70); await more.click() }))
    await p.screenshot({ path: D + 'mix2.png', fullPage: true })
    console.log('code tab back', await rec(p, S, 500, () => p.locator('#cb').getByText('a.ts', { exact: true }).first().click()))
    console.log('code tab again', await rec(p, S, 500, () => p.locator('#cb').getByText('b.ts', { exact: true }).first().click()))
  })
  const go = async (id, acts, o = {}) => step(id, async () => { console.log('==', id); const p = await open(id, { theme: 'dark', nogl: true, ...o }); p.setDefaultTimeout(4000); await log(p); for (const [n, f] of acts) { try { await f(p) } catch (e) { console.log('  !!', n, e.message.split('\n')[0]) } await p.waitForTimeout(450); await said(p, n); await p.screenshot({ path: D + 's-' + id + '-' + n.replace(/\W/g, '') + '.png' }) } await p.context().close() })
  await go('glass-tour-basic', [['start', (p) => p.getByRole('button').last().click()], ['next', async (p) => { await p.waitForTimeout(400); await p.keyboard.press('Enter') }], ['next2', (p) => p.keyboard.press('Enter')]])
  await go('glass-filters-views', [['look', async () => {}]])
  await go('glass-signature-pad-basic', [['swap', (p) => p.locator('button', { hasText: /type/i }).first().click()]])
  await go('glass-voice-input-basic', [['look', async () => {}]])
  await go('glass-banner-messages', [['pause', (p) => p.locator('button').first().click()], ['play', (p) => p.locator('button').first().click()]])
  await go('glass-popconfirm-basic', [['open', (p) => p.getByRole('button').first().click()]])
  await go('glass-copy-button-places', [['soft', (p) => p.getByRole('button').first().click()], ['text', (p) => p.getByRole('button').nth(1).click()], ['fail', async (p) => { await p.getByRole('button').last().click(); await p.waitForTimeout(700) }]])
  await go('glass-copy-button-places', [['rtl', async (p) => { await p.getByRole('button').last().click(); await p.waitForTimeout(700) }]], { dir: 'rtl' })
  await go('glass-floating-window-call', [['mute', (p) => p.locator('button[aria-pressed]').first().click()]])
  await go('glass-video-player-basic', [['menu', async (p) => { await p.locator('[data-stage] > *').hover(); await p.locator('button[aria-haspopup]').first().click() }], ['speed', (p) => p.getByRole('menuitemradio').last().click()]])
}
