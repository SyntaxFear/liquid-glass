// Shift+Tab from a chosen time to the days, and at once an arrow over the end of the month: the focus stays in the days.
module.exports = async ({ open, ok }) => {
  for (let i = 0; i < 4; i++) {
    const p = await open('booking-keys/Basic', { nogl: true }); await p.locator('[data-slot-time]:not(:disabled)').nth(2).click()
    await p.keyboard.press('Shift+Tab'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(600)
    const at = await p.evaluate(() => document.activeElement.getAttribute('role') + ' ' + (document.activeElement.getAttribute('aria-label') || document.activeElement.innerText)); ok('the focus is on a day', /gridcell/.test(at), at)
    // and as before: a time with the focus that is chosen keeps it
    await p.locator('[data-slot-time]:not(:disabled)').first().focus(); await p.keyboard.press('ArrowRight'); ok('times by key', /option/.test(await p.evaluate(() => document.activeElement.getAttribute('role')))); await p.done()
  }
}
