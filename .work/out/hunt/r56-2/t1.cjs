const S = require('./lib.cjs')
module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 't1' + (T ? 't' : '') + (process.env.GL ? 'g' : ''), L = S(x, tag), { step } = L
  const p = await open('till/App', { nogl: !process.env.GL, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 300 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click(), hold = (l, ms = 1500) => S.hold(p, l, ms, T)
  await step(p, 'first', 300); await act(b(/Article/)); await step(p, 'shelves', 700); await act(p.getByRole('option', { name: 'Timber' })); await step(p, 'fails', 1000)
  await act(b('Retry')); await step(p, 'loaded', 1000); await act(p.getByRole('option', { name: 'Roof batten' })); await step(p, 'chosen', 700)
  await act(b('Work out')); await step(p, 'calc', 700); for (const k of ['3', '×', '2', '.', '4', '=']) await act(p.getByRole('dialog').getByRole('button', { name: { '×': /times|multiply/i, '.': /point/i, '=': /equals/i }[k] ?? k, exact: /\d/.test(k) })); await step(p, 'worked', 500); await p.keyboard.press('Escape'); await step(p, 'back', 600)
  await act(b('Put it on the bill')); await step(p, 'on', 600)
  await act(b(/Article/)); await settle(p, 600); await (T ? p.getByRole('searchbox').or(p.getByPlaceholder('Search the shelves')).first().tap() : 0); await p.keyboard.type('matt'); await step(p, 'search', 500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await step(p, 'found', 700); await act(b('Put it on the bill')); await step(p, 'two', 600)
  await act(b('Bring it home')); await step(p, 'sheet', 800); await act(b('Bring it there')); await step(p, 'empty sent', 600); await act(p.getByRole('combobox', { name: /Street|Address/ }).first()); await p.keyboard.type('rope', { delay: 40 }); await step(p, 'streets', 1200); await act(p.getByRole('option', { name: /14 Ropewalk/ })); await step(p, 'filling', 250); await step(p, 'filled', 900); await act(b('Bring it there')); await step(p, 'refused', 1200); await act(b('Bring it there')); await step(p, 'refused 2', 1200)
  if (await b('Bring it there').count()) { await p.getByLabel(/Postcode/).fill('BS2 0AA'); await act(b('Bring it there')); await step(p, 'home', 1400) }
  await act(b('Pay', { exact: true })); await step(p, 'pay', 800); await hold(b('Hold to take it'), 1000); await step(p, 'asks', 200); await step(p, 'not paid', 1300); await hold(b(/Not paid|Hold to take it/), 1000); await step(p, 'paid', 1800); await step(p, 'paper', 700)
  await act(p.getByRole('radio', { name: 'Card machine' }).or(p.getByRole('tab', { name: 'Card machine' })).first()); await step(p, 'json', 700); await hold(b('Hold to give it back')); await step(p, 'given', 1200); await act(b('Undo')); await step(p, 'undone', 700)
  await act(b('Next customer')); await step(p, 'next', 700); await act(b('Dark')); await step(p, 'dark', 500)
  L.sheet(T ? 11 : 6, T ? 250 : 420); await p.done() }
