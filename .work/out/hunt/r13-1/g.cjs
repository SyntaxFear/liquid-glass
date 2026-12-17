module.exports = async ({ open, ok }) => {
  for (const theme of ['light', 'dark']) {
    const p = await open('Ground', { theme, height: 1500, wait: 7000 })
    const v = await p.evaluate(() => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 1; const x = cv.getContext('2d', { willReadFrequently: true })
      const lum = (el) => { const L = []; for (let a = el; a; a = a.parentElement) L.push(getComputedStyle(a).backgroundColor); x.fillStyle = getComputedStyle(document.documentElement).colorScheme.includes('dark') ? '#000' : '#fff'; x.fillRect(0, 0, 1, 1); for (const c of L.reverse()) { x.fillStyle = c; x.fillRect(0, 0, 1, 1) } const [r, g, b] = x.getImageData(0, 0, 1, 1).data; return Math.round(0.21 * r + 0.72 * g + 0.07 * b) }
      return [...document.querySelectorAll('[data-g]')].map((e) => [e.closest('[data-in]')?.dataset.in ?? 'page', e.dataset.g, lum(e), ...[...e.querySelectorAll('[data-glass-host]')].map((h) => h.dataset.glassTone)])
    })
    console.log(theme); for (const r of v) { const want = r[2] < 110 ? 'dark' : r[2] > 150 ? 'light' : '?'; if (want !== '?' && r.slice(3).some((t) => t !== want)) console.log('  odd', r.join(' ')) }
    await p.screenshot({ path: `${__dirname}/ground-${theme}.png` }); await p.context().close()
  }
  const p = await open('Pile', { nogl: true }); await p.getByText('say', { exact: true }).click(); await p.waitForTimeout(1500); await p.locator('[data-glass-toast]').last().click({ position: { x: 40, y: 12 }, force: true }); await p.waitForTimeout(1200)
  const n = () => p.evaluate(() => [...document.querySelectorAll('[data-glass-toast]')].map((e) => e.innerText.split('\n')[0]).join()); const a = await n(); await p.getByRole('button', { name: 'Clear' }).click({ timeout: 8000 }).catch((e) => console.log(e.message.slice(0, 90))); await p.waitForTimeout(1500); const b = await n(); ok('Clear leaves the toast that must be answered', /Update/.test(b), `${a} > ${b}`); await p.context().close()
}
