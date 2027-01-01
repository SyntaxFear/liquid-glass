module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 's6'), { step } = L
 for (const w of [900, 390]) { const touch = w === 390, p = await open('small/App', { nogl: true, width: w, height: 1000, touch, wait: 900 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), k = async (...a) => { for (const c of a) { await p.keyboard.press(c); await p.waitForTimeout(150) } }, hit = (l) => touch ? l.tap() : l.click()
  await hit(b('Vote')); await step(p, 'start'); await hit(b('Send')); await step(p, 'too early: poll missing', 900)
  if (touch) { const r = await p.getByRole('radio', { name: /Wed/ }).boundingBox(); await p.touchscreen.tap(r.x + 20, r.y + 10) } else await k('ArrowDown', 'Space')
  await step(p, 'voted', 900); if (!touch) { await k('ArrowUp'); await step(p, 'arrow back', 900); await k('Tab', 'ArrowDown', 'Space'); await step(p, 'second poll by keys', 800) }
  await hit(b('Send')); await step(p, 'too early: town on the back', 1400); await p.keyboard.type('Oslo'); await step(p, 'typed on the back', 500)
  await hit(p.getByRole('combobox')); await settle(p, 800); await hit(p.getByRole('option', { name: 'Fahrenheit' })); await step(p, 'unit chosen on the back', 900); await hit(b('Send')); await step(p, 'sent', 700); await hit(b('Reset')); await step(p, 'reset', 900); await hit(b(/Settings|Turn|flip/i).first()); await step(p, 'turned', 1100); await hit(b('Send')); await step(p, 'sent empty', 1000); await p.done() }
 L.sheet(8, 380) }
