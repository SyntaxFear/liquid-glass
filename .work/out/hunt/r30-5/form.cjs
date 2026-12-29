// The form demo: does the wheel show what is held and sent? (SAVE=1 presses Save first; WAIT = ms before the key; GL=no plain)
module.exports = async ({ open, ok }) => {
  for (const [save, wait] of [[1, 3000], [0, 3000], [1, 300], [0, 300]]) {
    const p = await open('glass-duration-picker-form', { width: 700, height: 780, ...(process.env.GL === 'no' ? { nogl: true } : {}) }); p.setDefaultTimeout(30000)
    const read = () => p.evaluate(() => { const at = (w) => { const r = w.getBoundingClientRect(), m = r.top + r.height / 2; const rows = [...w.querySelectorAll('[data-wheel-window] span')].filter((s) => s.textContent && s.style.opacity !== '0').map((s) => [s.textContent, Math.abs((s.getBoundingClientRect().top + s.getBoundingClientRect().height / 2) - m)]).sort((a, b) => a[1] - b[1]); return rows[0]?.[0] + (rows[0]?.[1] > 2 ? '~' + rows[0][1].toFixed(0) : '') }; return { shown: [...document.querySelectorAll('[data-wheel]')].map(at).join(':'), said: [...document.querySelectorAll('[data-wheel]')].map((w) => w.querySelector('[aria-selected=true]')?.textContent).join(' '), sent: document.querySelector('form [type=submit]').textContent } })
    await p.waitForTimeout(wait); const before = await read()
    if (save) { await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(300) }
    await p.locator('[data-wheel]').first().focus(); await p.keyboard.press('ArrowDown'); const got = []
    for (const t of [200, 1500, 3000]) { await p.waitForTimeout(t); got.push(await read()) }
    await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(1500); const end = await read()
    console.log(JSON.stringify({ save, wait, before, got, end })); ok(`shown is what is held: save ${save} wait ${wait}`, end.shown === '1:30' && /90/.test(end.sent), JSON.stringify(end)); await p.context().close()
  }
}
