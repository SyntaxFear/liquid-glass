// The docs' own demo in a form: choose a time, then Tab to Book.
module.exports = async ({ open, ok }) => {
  const p = await open('glass-booking-slots-form', { nogl: true }); await p.locator('[data-slot-time]:not(:disabled)').first().click(); await p.waitForTimeout(200); await p.keyboard.press('Tab'); await p.waitForTimeout(200)
  const at = await p.evaluate(() => document.activeElement.innerText); ok('the docs’ form: Tab after a time comes to Book', /^Book/.test(at), at)
}
