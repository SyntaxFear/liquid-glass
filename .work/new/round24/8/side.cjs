module.exports = async ({ open, ok, settle }) => {
  const wide = (p) => p.evaluate(() => { const m = [...document.querySelectorAll('[data-mark]')].map((e) => e.getBoundingClientRect().x); return [m.length, Math.round(Math.max(...m) - Math.min(...m))] })
  for (const nogl of [true, false]) for (const s of ['Fresh', 'Kept']) {
    const p = await open('side/' + s, { nogl }); await p.getByRole('button', { name: 'Sagarejo' }).first().click(); await settle(p, 2500); const a = await wide(p)
   
    await p.evaluate(() => map.current.fit()); await settle(p, 1800); const b = await wide(p); ok(`${s}${nogl ? '' : ', glass'}: the shops as far apart as fit() puts them`, Math.abs(a[1] - b[1]) < 12 && a[0] === b[0], [a, b]); await p.done()
  }
}
