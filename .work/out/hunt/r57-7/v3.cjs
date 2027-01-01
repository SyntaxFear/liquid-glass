module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic, tab, key } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'vet/App', process.env.GL ? 'v3gl' : 'v3')
  const at = (n) => p.evaluate((n) => { const e = [...document.querySelectorAll('body *')].filter((e) => e.children.length === 0 && e.textContent === n && e.getClientRects().length && !e.closest('table') && e.tagName !== 'B'); const r = e[0].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2] }, n)
  const press = async (n) => { const r = await at(n); P ? await p.touchscreen.tap(...r) : (await p.mouse.move(...r, { steps: 8 }), await p.mouse.down(), await p.mouse.up()) }
  await settle(p, 1400)
  const where = () => p.evaluate(() => document.querySelector('[role=slider]')?.getAttribute('aria-valuetext'))
  await step('read Operation', () => press('Operation'), 900, 'read'); console.log(await where())
  await step('go', () => hit(b(/^Go to|^Point/)), 900, 'went'); console.log(await where())
  await step('read Medicine', () => press('Medicine'), 700, 'med'); await step('read Home', () => press('Home'), 700); await step('go', () => hit(b(/^Go to|^Point/)), 1200, 'home')
  if (!P) { await step('keys', () => tab(/What happens/)); await step('up', () => key('ArrowUp', 'ArrowUp'), 500, 'keys'); console.log(await where()); await step('down', () => key('ArrowDown','ArrowDown')); await step('leave', () => tab(/Go to/)); await step('enter', () => key('Enter'), 800, 'kgo'); await step('bill', () => p.getByRole('radio', { name: 'Bill' }).click()); await step('print', () => tab(/Copy Chip/)); await step('copy', () => key('Enter'), 400, 'kbill') }
  await p.done()
}
