module.exports = async ({ open }) => {
  const p = await open('w', { nogl: true, reduced: true, width: 1000, height: 1000 })
  const r = await p.evaluate(() => [...document.querySelectorAll('[data-row]')].map((s) => [s.dataset.row, [...s.children].map((d) => { const e = d.firstElementChild, b = e?.getBoundingClientRect(); return [d.dataset.k, Math.round(b?.width), d.scrollWidth > d.clientWidth + 1 ? '!' + d.scrollWidth : ''] })]))
  const ks = r[0][1].map((x) => x[0]); console.log(['', ...r.map((x) => x[0])].map((x) => x.padEnd(12)).join(''))
  for (let i = 0; i < ks.length; i++) console.log([ks[i], ...r.map((x) => x[1][i][1] + x[1][i][2])].map((x) => String(x).padEnd(12)).join(''))
}
