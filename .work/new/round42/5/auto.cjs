module.exports = async ({ open, ok }) => {
  const see = async (s) => { const p = await open('auto/' + s, { nogl: true, width: 900, height: 1500 }); const r = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-k]')].map((d) => { const e = d.firstElementChild, b = e.getBoundingClientRect(), x = d.getBoundingClientRect(); return [d.dataset.k, [getComputedStyle(e).display, Math.round(b.width), Math.round(b.height), Math.round(b.left + b.width / 2 - x.left - x.width / 2)]] }))); await p.screenshot({ path: `${__dirname}/auto-${s}.png` }); await p.done(); return r }
  const plain = await see('Plain')
  for (const s of ['Auto', 'AutoMd']) { const now = await see(s); for (const k in plain) ok(`${s} ${k}: same size, laid out as without, in the middle`, /flex|grid/.test(now[k][0]) && Math.abs(now[k][1] - plain[k][1]) < 2 && Math.abs(now[k][2] - plain[k][2]) < 2 && Math.abs(now[k][3]) < 2, JSON.stringify([plain[k], now[k]])) }
}
