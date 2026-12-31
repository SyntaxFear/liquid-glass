module.exports = require('./drv.cjs')('labg/App', 'o', async ({ p, w, btn, key, step, press, phone, f, dark, mid }) => {
  if (phone) {
    const row = () => p.getByText('The bath is clean').first()
    await step('swipe a bit', async () => { const [x, y] = await mid(row()); await f.drag([x + 60, y], [x - 20, y], { rest: 50 }) }, 900)
    await step('beside', () => p.touchscreen.tap(200, 700), 600)
    await step('swipe away', async () => { const [, y] = await mid(row()); await f.drag([330, y], [40, y], { rest: 50 }) }, 1200)
    await step('files', () => press(p.getByText('Files 2', { exact: true }).first()), 900)
    await step('look', () => press(btn(/yeast.csv/)), 1200)
    await step('swipe on', async () => f.drag([300, 500], [60, 500]), 900)
    await step('back', async () => f.drag([60, 500], [320, 500]), 900)
    return step('shut', () => press(p.getByRole('dialog').getByRole('button', { name: 'Close' })), 900)
  }
  await step('light', async () => { await press(p.getByRole('textbox', { name: /run.json/ })); await key('Control+End', 'ArrowUp', 'End'); await p.keyboard.type('7') }, 2500)
  await step('dark', dark, 3000)
  await step('report', async () => { await btn('Book the bath').click(); await w(500); await p.getByRole('option').first().click() }, 2500)
  await step('look', async () => { await btn('Runs', true).click(); await w(900); await p.getByText('Files 2', { exact: true }).first().click(); await w(900); await btn(/yeast.csv/).click() }, 3000)
})
