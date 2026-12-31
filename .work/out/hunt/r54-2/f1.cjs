module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'f1' + (T ? 't' : '') + (process.env.GL ? 'g' : ''), L = require('./lib.cjs')(x, tag), { step } = L
  const p = await open('fest/App', { nogl: !process.env.GL, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 500 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), tab = (n) => act(p.getByRole('tab', { name: n, exact: true }).or(p.getByRole('radio', { name: n, exact: true })).first())
  await step(p, 'start early', 100); await act(b(/^Account/)); await step(p, 'menu before user', 500); await settle(p, 700); await step(p, 'user came while open', 500); await p.keyboard.press('Escape'); await settle(p, 500)
  await act(b(/Nadia/)); await step(p, 'story', 1000); await act(b('Add to plan')); await step(p, 'added', 400); await act(b('When')); await step(p, 'when', 1100)
  await act(p.getByRole('button', { name: 'In your plan' })); await step(p, 'taken off plan', 500)
  await tab('Sat'); await step(p, 'sat loading', 300); await step(p, 'sat', 1200); await tab('Sun'); await step(p, 'sun fails', 1200); await act(b('Try again')); await step(p, 'sun', 1500)
  await tab('Wall'); await step(p, 'wall', 700); await p.evaluate(() => scrollTo(0, 1400)); await step(p, 'down', 800); await act(b('Back to top')); await step(p, 'up', 1300)
  await act(b('Write')); await step(p, 'write', 800); await act(b('Hang it up')); await step(p, 'too early', 500); await p.keyboard.type('no'); await act(b('Hang it up')); await step(p, 'refused', 1100); await p.locator('textarea').fill('We leave at six, from the pier, with two boats and a dog.'); await act(b('Hang it up')); await step(p, 'hung', 1500)
  await act(b('Take down')); await step(p, 'down', 700); await act(b('Undo')); await step(p, 'undone', 900)
  L.sheet(T ? 9 : 6, T ? 250 : 420); await p.done() }
