module.exports = async (x) => { const { open, ok, settle } = x, T = !!process.env.T, tag = 'f1' + (T ? 't' : '') + (process.env.GL ? 'g' : ''), L = require('./lib.cjs')(x, tag), { step } = L
  const p = await open('fire/Station', { nogl: !process.env.GL, ...(T ? { width: 390, height: 844, touch: true } : { width: 1280, height: 800 }), wait: 1500 })
  const b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), act = (l) => T ? l.tap() : l.click()
  const nav = async (n) => { if (T) { await act(b('Menu')); await settle(p, 700) } await act(p.getByRole('link', { name: n, exact: true })); await settle(p, 800) }
  await step(p, 'start'); await act(b(/^Station/)); await step(p, 'stations', 900); await act(p.getByRole('menuitemradio', { name: /North/ })); await step(p, 'going', 250); await step(p, 'north', 1000)
  await act(b(/^Station/)); await settle(p, 700); await act(p.getByRole('menuitemradio', { name: /Air/ })); await step(p, 'air fails', 1300)
  await act(b('Apps')); await step(p, 'apps', 900); await act(p.getByRole(/./ ? 'dialog' : '', { name: 'Apps' }).getByText('Rota', { exact: true })); await step(p, 'rota', 900)
  await p.evaluate(() => alarm('a1', 'Smoke', 'Quay 4')); await step(p, 'alarm opens', 1300); await step(p, 'alarm +2', 2000)
  await act(b('Turn out')); await step(p, 'out', 1200); await p.evaluate(() => alarm('a2', 'Water', 'Mill Lane', false)); await step(p, 'second quiet', 1300)
  await act(b(/Smoke/)); await step(p, 'smoke open', 1000); await act(b('Over')); await step(p, 'smoke over', 1300)
  const m = b('Magnify the map'); await m.scrollIntoViewIfNeeded(); await act(m); await step(p, 'magnify', 900)
  await act(b('Work it out')); await step(p, 'calc', 1300); for (const k of ['Times', '3', 'Equals']) await act(b(k, { exact: true })).catch((e) => console.log('no key', k, e.message.slice(0, 80))); await step(p, 'calc x3', 700); await act(b('Done')); await step(p, 'tape', 1000); console.log(await p.locator('[data-tape]').innerText(), await p.getByRole('spinbutton').or(p.locator('input[inputmode]')).first().inputValue())
  await nav('Settings'); await step(p, 'settings'); await act(b(/^Theme/)); await p.keyboard.press('Alt+o'); await step(p, 'refused', 500); await p.keyboard.press('Alt+n'); await step(p, 'took', 700); await act(p.getByRole('heading', { level: 1 })); await p.keyboard.press('Alt+n'); await step(p, 'dark', 700); await p.keyboard.press('Alt+o'); await step(p, 'turned out by keys', 700)
  await nav('Board'); await step(p, 'board dark', 1000); L.sheet(T ? 9 : 6, T ? 260 : 440); await p.done() }
