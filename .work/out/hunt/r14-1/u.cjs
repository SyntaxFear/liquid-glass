const T = (process.env.PATCH ? '-fix' : process.env.OLD ? '-old' : '')
module.exports = async ({ open, ok }) => {
  const settle = (p, ms) => p.waitForTimeout(ms)
  for (const width of [1000, 390]) for (const at of ['both', 'bothtype', 'one', 'upd']) { const p = await open('Say', { nogl: true, at, width, height: 260, wait: 1500 }); console.log(at, width, await p.evaluate(() => { const t = document.querySelector('[data-glass-toast]'), r = t.getBoundingClientRect(); return `${r.width}x${r.height} ` + [...t.querySelectorAll('[data-slot^=toast-]')].map((e) => { const q = e.getBoundingClientRect(); return `${e.dataset.slot.slice(6)}@${Math.round(q.x - r.x)},${Math.round(q.y - r.y)} ${Math.round(q.width)}x${Math.round(q.height)}` }).join(' ; ') })); if (at.startsWith('both')) await p.screenshot({ path: `${__dirname}/say-${at}-${width}${T}.png` }); await p.context().close() }
  if (process.env.TOAST) return
  let p = await open('Changing', { nogl: true, width: 700, height: 300 })
  for (const w of ['four', 'one', 'none', 'three']) { await p.getByText(w, { exact: false }).first().click(); await settle(p, 400); console.log(w, await p.evaluate(() => { const h = document.querySelector('[role=radiogroup]'); return h.offsetWidth + ' | ' + [...h.querySelectorAll('[role=radio],[data-slot=segmented-control-item]')].map((e) => e.offsetWidth).join() })) } await p.context().close()
  for (const width of [1100, 390]) { p = await open('Nav', { nogl: true, width, height: 400 }); console.log('nav', width, await p.evaluate(() => [document.documentElement.scrollWidth, ...[...document.querySelectorAll('[role=radiogroup]')].map((h) => { const r = h.getBoundingClientRect(); return `${Math.round(r.left)}-${Math.round(r.right)}` }), ...[...document.querySelectorAll('header a, header button')].map((e) => e.innerText + Math.round(e.getBoundingClientRect().right))].join(' '))); await p.screenshot({ path: `${__dirname}/nav-${width}${T}.png` }); await p.context().close() }
  for (const at of ['no', 'late', 'opt', 'yes']) { p = await open('Values', { nogl: true, at, height: 800 }); p.setDefaultTimeout(5000)
    const s = () => p.evaluate(() => { const f = document.querySelector('form'); return [...new FormData(f)].map((x) => x.join('=')).join(' ') + ' | shown ' + [...f.querySelectorAll('[role=spinbutton]')].map((e) => e.innerText || e.value).join('/') + ' ' + f.querySelector('[aria-label=Who]').value + ' chip ' + [...f.querySelectorAll('[aria-pressed]')].map((e) => e.ariaPressed) })
    const say = async (n) => console.log(at, n, await s())
    await say('start'); await p.getByText('Wifi').click(); await settle(p, 700); await say('chip')
    await p.locator('[aria-label=Who]').click(); await settle(p, 700); await p.getByRole('option', { name: 'Ben' }).click(); await settle(p, 900); await say('ben')
    await p.locator('[role=spinbutton]').first().focus(); await p.keyboard.press('ArrowUp'); await settle(p, 700); await say('month up')
    { const r = await p.locator('[aria-label=Stars]').boundingBox(); await p.mouse.click(r.x + r.width * 0.9, r.y + r.height / 2) } await settle(p, 700); await say('stars')
    await p.getByText('reset').click(); await settle(p, 700); await say('reset'); await p.context().close() }
}
