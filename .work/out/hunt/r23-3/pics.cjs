const { run } = require('/home/user/liquid-glass/.work/tools/scenes.cjs'), S = __dirname + '/'
const L = ['FontPickerBasic', 'ShortcutRecorderSettings', 'StopwatchBasic', 'SeatPickerTiers', 'CandlestickChartBasic', 'WordCloudBasic', 'UserMenuBasic', 'FollowButtonPeople', 'SpotlightCardGlass', 'TicketGlass', 'LockScreenBasic', 'ResultPageBasic', 'ActivityFeedHold', 'MapBasic']
run('main', ['demos'], async ({ open }) => {
  for (const theme of ['light', 'dark']) for (const n of L) {
    const p = await open('demos/' + n, { theme, width: 480, height: 460, wait: 1500, quiet: true })
    // Used as it is there: opened, started, read
    if (n.startsWith('Font')) await p.getByRole('combobox').first().click()
    if (n.startsWith('UserMenu')) await p.getByRole('button', { name: /Account/ }).first().click()
    if (n.startsWith('Stopwatch')) { await p.getByRole('button', { name: 'Start' }).click(); await p.waitForTimeout(400); await p.getByRole('button', { name: 'Lap' }).click() }
    if (/Candle|Word/.test(n)) { const b = await p.getByRole('slider').first().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2) }
    if (n.startsWith('Map')) await p.locator('[data-mark]').first().click()
    if (n.startsWith('Seat')) await p.locator('[data-seat]:not([aria-disabled])').nth(3).click()
    if (n.startsWith('Spot')) await p.mouse.move(200, 230)
    await p.waitForTimeout(2500); await p.screenshot({ path: `${S}pic-${theme}-${n}.png`, timeout: 60000 }); await p.done()
  }
}).catch((e) => console.log(e.message))
