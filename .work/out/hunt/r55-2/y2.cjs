module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'y2' + (T ? 't' : '') + (process.env.GL ? 'g' : ''), L = require('./lib.cjs')(x, tag), { step } = L
  const p = await open('yard/App', { nogl: !process.env.GL, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 300 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), tab = (n) => act(p.getByRole('tab', { name: n, exact: true }).or(p.getByRole('radio', { name: n, exact: true })).first())
  await tab('Slip'); await step(p, 'slip no tide', 300); await step(p, 'tide', 1500); await act(b('Dark')); await step(p, 'dark', 700); await act(b('Book the slip')); await step(p, 'booked', 300); await step(p, 'booked later', 900)
  console.log(await p.locator('main main').ariaSnapshot())
  await tab('Boats'); await tab('Gull'); await settle(p, 300); await tab('Slip'); await step(p, 'gull slip', 900); await act(b('Cancel it')); await step(p, 'ask', 700); await act(b('Cancel it').last()); await step(p, 'cancelled', 900)
  await act(b('Book again')); await step(p, 'again', 700); await act(b('Wait an hour')); await step(p, 'water', 400); await act(b('Book the slip')); await step(p, 'gull booked', 1200)
  await tab('Boats'); await step(p, 'boats', 700); const v = p.getByRole('slider', { name: 'Turn' }); await v.focus(); for (const k of ['ArrowRight', 'ArrowRight', 'PageUp', 'Home', 'ArrowLeft']) { await p.keyboard.press(k); await settle(p, 250) } await step(p, 'keys on boat', 700); const r = await p.locator('img[alt*=Gull], [aria-label*=Gull]').first().boundingBox(); console.log(JSON.stringify(r))
  if (r) { if (T) await L2.swipe(p, [r.x + 200, r.y + 100], [r.x + 60, r.y + 105]); else { await p.mouse.move(r.x + 100, r.y + 80); await p.mouse.down(); await p.mouse.move(r.x + 220, r.y + 84, { steps: 8 }); await p.mouse.up() } } await step(p, 'dragged', 1200); await act(b('Turn by itself')); await step(p, 'turns', 900); await act(b('Stern', { exact: true })); await step(p, 'stern', 1500)
  L.sheet(T ? 9 : 6, T ? 250 : 420); await p.done() }
const L2 = require('./lib.cjs')
