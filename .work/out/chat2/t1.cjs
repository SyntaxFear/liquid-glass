const S=__dirname
const FAKE = () => { navigator.mediaDevices.getUserMedia = async () => { const c = new AudioContext(), o = c.createOscillator(), g = c.createGain(), d = c.createMediaStreamDestination(); g.gain.value = 0.02; o.connect(g).connect(d); o.start(); return d.stream } }
module.exports = async ({ open, ok }) => {
  for (const theme of ['light', 'dark']) {
    const doing = async (n, fn) => { try { await fn() } catch (e) { ok(`${n} ${theme} ran`, false, e.message.slice(0, 300)) } }
    const shot = (p, n) => p.screenshot({ path: `${S}/s-${n}-${theme}.png` })
    await doing('trace', async () => {
      const p = await open('glass-trace-basic', { theme }); const chip = p.locator('ul[aria-label=Sources] a').first(); await chip.waitFor()
      const pane = p.locator('[data-slot=tooltip-content]'); ok('no title, no pane yet', await chip.getAttribute('title') === null && await pane.count() === 0)
      await chip.evaluate((e) => (window.was = e)); await chip.hover(); await pane.filter({ hasText: 'State of the Georgian Military Road' }).waitFor(); await p.waitForTimeout(700); await shot(p, 'trace')
      ok('tooltip; the same link, not described twice', await chip.evaluate((e) => e === window.was && !e.hasAttribute('aria-describedby') && e.localName === 'a' && !!e.href && !e.hasAttribute('type')))
      if (theme === 'light') { await p.mouse.move(2, 2); await p.waitForTimeout(600); await chip.focus(); await p.keyboard.press('Tab'); await pane.filter({ hasText: 'Forecast for Gudauri' }).waitFor(); ok('by Tab', true) }
      await p.context().close()
    })
    await doing('attachment', async () => {
      const p = await open('glass-prompt-input-basic', { theme }); await p.setInputFiles('input[type=file]', [{ name: 'Lease of the house by the harbour, signed.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x'.repeat(3000)) }]); await p.waitForTimeout(900)
      const gap = await p.locator('[data-glass-attachment]').evaluate((e) => e.querySelector('button[aria-label^=Remove]').getBoundingClientRect().left - e.querySelector('[dir=auto]').getBoundingClientRect().right); ok('cross clear of the name', gap >= 0, gap); await shot(p, 'prompt'); await p.context().close()
    })
    await doing('voice', async () => {
      const p = await open('glass-voice-input-hold', { theme }); await p.evaluate(FAKE); const b = await p.locator('[data-glass-voice] > button').boundingBox(); await p.mouse.move(b.x + 24, b.y + 24); await p.mouse.down(); await p.waitForTimeout(1300)
      const dot = () => p.evaluate(() => getComputedStyle([...document.querySelectorAll('[data-glass-voice] span')].find((e) => e.className.includes('transition-opacity duration-150') && e.className.includes('inline-flex'))).opacity)
      const at = await dot(); await p.mouse.move(b.x - 130, b.y + 24, { steps: 6 }); await p.waitForTimeout(600); const armed = await dot(); await shot(p, 'voice'); await p.mouse.move(b.x + 24, b.y + 24, { steps: 6 }); await p.waitForTimeout(600); ok('dot goes and is back', at === '1' && armed === '0' && await dot() === '1', `${at} ${armed}`); await p.mouse.move(b.x - 130, b.y + 24, { steps: 6 }); await p.mouse.up(); await p.context().close()
    })
    await doing('scale', async () => {
      const p = await open('glass-questionnaire-basic', { theme, reduced: false }); await p.getByText('Just me').click(); await p.waitForTimeout(1500); await p.getByRole('button', { name: 'Skip' }).click(); await p.waitForTimeout(1300)
      const n = p.getByRole('radio').nth(2); await n.hover(); await p.mouse.down(); await p.waitForTimeout(500); ok('a number answers a press', await n.evaluate((e) => getComputedStyle(e).scale) === '0.97'); await shot(p, 'scale'); await p.mouse.up(); await p.waitForTimeout(250); ok('and is let go', await n.evaluate((e) => getComputedStyle(e).scale) !== '0.97'); await p.context().close()
    })
  }
}
