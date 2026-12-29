const O = __dirname + '/'
module.exports = async ({ open, ok, settle: s }) => {
  for (const o of [{ width: 1000, height: 1000 }, { width: 390, height: 1100, dir: 'rtl', theme: 'dark' }]) {
    const p = await open('clocks/Clocks', { nogl: true, timeout: 6000, ...o }); const b = (n) => p.getByRole('button', { name: n, exact: true }); let k = 0
    const read = () => p.locator('[data-pair]').evaluate((e) => [...e.querySelectorAll('time,.sr-only')].map((t) => t.textContent + ' ' + (t.dateTime ?? '')).join(' | ') + ' · ' + [...e.querySelectorAll('[data-flip-plate]')].map((x) => x.innerText.replace(/\s+/g, '/')).join(' ') + ' · hands ' + [...e.querySelectorAll('[data-clock-hand]')].map((h) => (((+h.style.rotate.replace('deg', '')) % 360 + 360) % 360).toFixed(1)))
    for (const n of ['', 'Evening', 'Seconds', 'Hours', 'Language', 'Language', 'Bad', 'Now', 'Hours', 'Language']) { if (n) await b(n).click(); await s(p, 1100); console.log(n || 'first', await read()); if (process.env.PIC && ['', 'Hours', 'Bad'].includes(n)) await p.screenshot({ path: O + `c${o.width}-${k++}.png` }); ok('no wider ' + n, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)) }
    await p.locator('a[href="#one"] [data-flip-plate]').first().click(); ok('a press on the clock goes where the card goes', p.url().endsWith('#one'), p.url()); await p.locator('a[href="#two"]').click(); ok('and the row', p.url().endsWith('#two'), p.url())
    await b('More').click(); await s(p, 1800); const a = await p.evaluate(() => [...document.querySelectorAll('time')].at(-1).dateTime); await s(p, 2100); ok('goes on in what unfolds', a !== (await p.evaluate(() => [...document.querySelectorAll('time')].at(-1).dateTime)), a)
    await p.done()
  }
}
