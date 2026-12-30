const J = JSON.stringify
const P = {
  treemap: [null, async (p) => { const b = await p.locator('[data-it] svg').first().boundingBox(); await p.mouse.move(b.x + 40, b.y + 60) }, (p) => p.evaluate(() => [v, document.querySelector('[data-it] [role=slider]').getAttribute('aria-valuetext'), document.querySelector('[data-it]').innerText.includes('Of all')])],
  'word-cloud': [null, async (p) => { const b = await p.locator('[data-word="1"]').boundingBox(); await p.mouse.move(b.x + 10, b.y + 10) }, (p) => p.evaluate(() => [v, document.querySelector('[data-it] [role=slider]').getAttribute('aria-valuetext')])],
  hotspot: [false, (p) => p.locator('[data-it] button').first().click(), (p) => p.evaluate(() => [v, document.querySelectorAll('[role=dialog]').length])],
  poll: [null, (p) => p.locator('[data-it] label').nth(1).click({ force: true }), (p) => p.evaluate(() => [v, [...document.querySelectorAll('[role=radio]')].map((e) => e.getAttribute('aria-checked')).join()]), { name: 'q' }],
  'onboarding-checklist': [['a'], (p) => p.locator('[data-it] input').nth(1).click({ force: true }), (p) => p.evaluate(() => [v, [...document.querySelectorAll('[data-it] input')].map((e) => e.checked).join(), [...document.querySelectorAll('[data-onboarding-step] [aria-expanded]')].map((e) => e.getAttribute('aria-expanded')).join()])],
  'pdf-viewer': [1, (p) => p.getByRole('button', { name: 'Next page' }).click(), (p) => p.evaluate(() => [v, document.querySelector('[data-glass-pdf] input').value, document.querySelector('[role=region]').scrollTop | 0])],
  'dynamic-island': [null, (p) => p.locator('[data-it] button').first().click(), (p) => p.evaluate(() => [v, document.querySelectorAll('[role=dialog]').length])],
  'barcode-scanner': [false, async (p) => { await p.evaluate(() => { const s = room(); window.cam = s; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => s, enumerateDevices: async () => [] } }) }); await p.getByRole('button', { name: 'Start the camera' }).click() }, (p) => p.evaluate(() => [v, document.querySelector('[data-view]').dataset.view])],
  'gradient-panel': ['linear-gradient(90deg, #ff0000 0%, #0000ff 100%)', async (p) => { const b = await p.locator('[data-it] [dir=ltr][data-glass-pick]').first().boundingBox(); await p.mouse.move(b.x + 14, b.y + 20); await p.mouse.down(); await p.mouse.move(b.x + 130, b.y + 20, { steps: 5 }); await p.mouse.up() }, (p) => p.evaluate(() => [v, document.querySelector('[data-gradient]').value, document.querySelector('[role=slider]').getAttribute('aria-valuetext')]), { name: 'q' }],
  'masked-input': ['12', async (p) => { await p.locator('[data-it] input').first().click(); await p.keyboard.type('3456', { delay: 30 }) }, (p) => p.evaluate(() => [v, document.querySelector('[data-it] input').value]), { name: 'q', mask: '##-##' }],
  'time-zone-picker': ['Europe/Lisbon', async (p) => { await p.locator('[data-it] input').first().click(); await p.waitForTimeout(500); await p.keyboard.type('berlin'); await p.waitForTimeout(400); await p.keyboard.press('Enter') }, (p) => p.evaluate(() => [v, document.querySelector('[data-it] input').value]), { name: 'q' }],
}
module.exports = async ({ open, ok }) => {
  const p = await open('cb/Cb', { nogl: true, timeout: 4000 })
  for (const k of (process.env.K ?? Object.keys(P).join()).split(',')) for (const how of ['yes', 'late', 'no']) {
    const [v, act, see, q = {}] = P[k]
    await p.mouse.move(5, 700); await p.evaluate(() => { log.length = 0; put({}) }); await p.waitForTimeout(100); await p.evaluate((x) => put(x), { k, how, v, p: q }); await p.waitForTimeout(400)
    try { await act(p); await p.waitForTimeout(150); const a = await see(p); await p.waitForTimeout(1200); const b = await see(p); let sent = ''; if (q.name) { await p.locator('[data-send]').evaluate((e) => e.form.requestSubmit()); sent = await p.evaluate(() => { const s = window.sent; window.sent = 'held back'; return s }) }
      console.log(k, how, 'soon', J(a), 'then', J(b), 'told', J(await p.evaluate(() => log.filter((x) => typeof x !== 'object' || Array.isArray(x)).slice(-4))), sent) } catch (e) { ok(k + ' ' + how, false, e.message.slice(0, 200)) }
    await p.keyboard.press('Escape'); await p.waitForTimeout(300)
  }
  await p.done()
}
