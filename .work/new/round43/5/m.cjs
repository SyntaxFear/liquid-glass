const J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('m/Ends', { nogl: true })
  for (const o of [{}, { value: 20 }, { value: 21 }, { value: 5, charging: true }, { value: 5, low: 0 }, { value: 50, low: 60, lowLabel: 'Leer' }, { value: 0.64, max: 1, charging: true, chargingLabel: 'Lädt' }, { value: null, emptyLabel: 'Nichts' }, { value: undefined }, { value: 140 }, { value: -3 }, { value: 33, size: 'md', label: 'Mouse', 'aria-label': undefined, color: 'rgb(9, 8, 7)' }, { value: 50, size: 'lg', label: 'Laptop', 'aria-label': undefined }, { value: 50, size: 'lg', tube: false, showValue: false }, { value: 50, locale: 'de', format: { style: 'unit', unit: 'hour' } }, { value: 0.2, max: 1 }, { value: 50, className: 'flex-row-reverse' }]) {
    await p.evaluate((o) => window.set(o), o); await settle(p, 900)
    console.log(J(o), J(await p.getByTestId('b').evaluate((e) => { const r = e.getBoundingClientRect(), c = e.querySelector('[data-battery-charge]'), s = e.querySelector('svg').parentElement.getBoundingClientRect(); return [e.id, e.getAttribute('role'), e.getAttribute('aria-valuenow'), e.getAttribute('aria-valuetext'), e.getAttribute('aria-label') ?? document.getElementById(e.getAttribute('aria-labelledby'))?.textContent, Math.round(r.width), Math.round(r.height), Math.round(s.width * 10) / 10, getComputedStyle(c).fill, c.style.transform] })))
  }
  await p.evaluate(() => window.set({ value: 40, format: undefined })); await p.done()
  for (const [w, th] of [[1280, 'light'], [390, 'dark']]) { p = await open('m/Demos', { width: w, height: 900, theme: th, wait: 3000, timeout: 40000 }); await p.getByRole('button', { name: 'Plug in' }).click(); await settle(p, 3000); console.log(await p.getByRole('meter').first().getAttribute('aria-valuetext')); ok('no overflow ' + w, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.screenshot({ path: `${__dirname}/bt-${w}.png` }); await p.done() }
}
