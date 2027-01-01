// After a password the first sheet: where does it stand?
module.exports = async (x) => {
  const { settle } = x, { p, step, hit, key, b } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'car/App', 'pw')
  const opt = (n) => p.getByRole('radio', { name: n, exact: true }).or(p.getByRole('tab', { name: n, exact: true })).first()
  const at = () => p.evaluate(() => { const r = document.querySelector('[role=region][aria-label="Paper"]') ?? document.querySelector('[aria-label="Paper"]'); const s = [r, ...r.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 100 && getComputedStyle(e).overflowY !== 'visible'); return s ? `top ${s.scrollTop} sheets ${[...s.querySelectorAll('canvas')].map((c) => Math.round(c.getBoundingClientRect().top - s.getBoundingClientRect().top))}` : 'no scroller' })
  await settle(p, 700)
  await p.getByRole('option', { name: 'Accident report' }).click(); await settle(p, 1300)
  await step('right at once', async () => { await hit(p.getByPlaceholder('Password')); await p.keyboard.type('1984'); await key('Enter') }, 1900); console.log(await at())
  await step('book', () => hit(opt('Service book')), 1900); console.log(await at())
  await step('report again', () => hit(opt('Accident report')), 1300)
  await step('right by button', async () => { await hit(p.getByPlaceholder('Password')); await p.keyboard.type('1984'); await hit(b('Open')) }, 1900); console.log(await at())
  await p.done()
}
