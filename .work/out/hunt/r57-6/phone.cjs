module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Page', 'Inner']) for (const T of [0, 1]) { const p = await open('phone/' + s, { nogl: !process.env.GL, width: T ? 390 : 900, height: 800, touch: !!T, quiet: true })
  if (s === 'Inner') ok('inside the phone the lock covers the bar', await p.evaluate(() => { const l = document.querySelector('[data-glass-lock]'), r = l.getBoundingClientRect(); return l.contains(document.elementFromPoint(r.x + 60, r.y + 30)) }))
  await p.evaluate(() => scrollTo({ top: 260, behavior: 'instant' })); await settle(p, 900); await p.screenshot({ path: __dirname.replace(/\/t\/.*/, '') + `/pic/ph-${s}${T}.png` })
  const at = await p.evaluate(() => { const l = document.querySelector('[data-glass-lock]').getBoundingClientRect(); return document.elementsFromPoint(l.x + l.width / 2, 36)[0].closest('[data-glass-lock]') ? 'lock screen' : 'bar' })
  const words = await p.evaluate(() => { const a = document.querySelector('header a, nav a'); const r = a.getBoundingClientRect(); return [a.textContent, Math.round(r.x), Math.round(r.y)] })
  ok(`${s} ${T ? 'phone' : 'desk'}: scrolled, the page's bar lies over the phone`, at === 'bar', at + ' ' + words); await p.done() }
}
