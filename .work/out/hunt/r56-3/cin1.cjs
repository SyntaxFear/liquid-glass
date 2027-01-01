module.exports = async (x) => { const { open, ok, settle } = x, L = require('./lib.cjs')(x, 'cin1'), { step } = L
  const p = await open('cinema/App', { nogl: true, width: 1280, height: 800, wait: 300 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o })
  await step(p, 'late', 100); await step(p, 'there', 1200)
  await b(/Rain/).first().click(); await step(p, 'look', 1200); await b('Delete Nine Kinds of Rain').click(); await step(p, 'deleted in look', 1200); await p.keyboard.press('ArrowRight'); await step(p, 'next zip'); await p.keyboard.press('Escape'); await step(p, 'shut', 900)
  await b('Undo').click(); await step(p, 'undone', 1000)
  await b(/House/).first().click(); await step(p, 'houses'); await p.getByRole('menuitemradio', { name: /Rex/ }).click(); await step(p, 'rex on way', 400); await step(p, 'rex failed', 1200)
  await b(/House: /).first().click(); await p.getByRole('menuitemradio', { name: /Odeon/ }).click(); await step(p, 'odeon', 1100); await step(p, 'odeon there', 1000)
  await b('Apps').click(); await step(p, 'apps'); await p.getByRole('button', { name: 'Box office' }).or(p.getByRole('link', { name: 'Box office' })).first().click(); await step(p, 'ring', 1000); await b('Answer').click(); await step(p, 'answering', 300); await step(p, 'talk', 1900); await b(/Mute|Micro/).first().click(); await step(p, 'muted'); await b('Leave').click(); await step(p, 'left', 1300)
  L.sheet(5, 560); await p.done() }
