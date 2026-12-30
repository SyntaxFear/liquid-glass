module.exports = async ({ open, settle }) => {
  for (const touch of [true, false]) for (const nogl of [false, true]) { const p = await open('few2/Part', { width: 390, height: 200, touch, quiet: true, nogl }); const r = p.getByRole('radio', { name: 'Dark' }); await (touch ? r.tap() : r.click()); for (const t of [500, 1500]) { await settle(p, t); await p.screenshot({ path: `${__dirname}/pic/part${touch}${nogl}${t}.png` }) } console.log(touch, nogl, await r.getAttribute('aria-checked')); await p.done() }
}
