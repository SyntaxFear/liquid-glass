module.exports = async (x) => { const { open, ok, settle } = x
  for (const nogl of [true, false]) for (const width of nogl ? [1280, 390] : [1280]) { const p = await open('lab/Lab', { nogl, width, height: 844, wait: 1000 })
  await p.getByRole('button', { name: /Card/ }).click(); await settle(p, 2500)
  const r = await p.evaluate(() => { const app = document.querySelector('main').parentElement.getBoundingClientRect().bottom; return [document.documentElement.scrollHeight, Math.round(app)] }); ok(`${nogl ? 'without' : 'with'} WebGL2, ${width}: page no taller than the app`, r[0] <= r[1] + 20, r.join(' / ')); await p.done() } }
