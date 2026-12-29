// As form.cjs (Save first, then a key), with the frames the page got and whether the way in has begun; waits until the wheel stands.
module.exports = async ({ open, ok }) => {
  const p = await open('glass-duration-picker-form', { width: 700, height: 780 }); p.setDefaultTimeout(30000)
  await p.evaluate(() => { window.n = 0; const f = () => { window.n++; requestAnimationFrame(f) }; f(); window.hist = []; const w = document.querySelector('[data-wheel]'), root = document.querySelector('[data-wheels]'); let was = ''; setInterval(() => { const s = [...w.querySelectorAll('[data-wheel-window] span')].filter((x) => x.textContent && x.style.opacity !== '0').map((x) => x.textContent + '@' + (/, (-?[\d.]+)px/.exec(x.style.transform)?.[1])).join(' '); const now = s + (root.hasAttribute('data-wheel-waits') ? ' WAITS' : ''); if (now !== was) window.hist.push([Math.round(performance.now()), window.n, now]); was = now }, 20) })
  const mark = (m) => p.evaluate((m) => window.hist.push([Math.round(performance.now()), window.n, '— ' + m]), m)
  await p.waitForTimeout(+process.env.WAIT || 3000); await mark('save'); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(300)
  await mark('key'); await p.locator('[data-wheel]').first().focus(); await p.keyboard.press('ArrowDown'); await mark('key done')
  await p.waitForTimeout(6000); await mark('6 s'); await p.waitForTimeout(12000); await mark('18 s')
  for (const h of await p.evaluate(() => window.hist)) console.log(h.join(' | '))
  const end = await p.evaluate(() => window.hist.filter((h) => !h[2].startsWith('—')).pop()[2]); ok('it stands at 1', / 1@0 /.test(end), end)
}
