module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'hall/App', 'h1')
  const nav = async (n) => { if (P) { await hit(p.getByRole('button', { name: /menu/i }).first()); await settle(p, 800) } await hit(p.getByRole('link', { name: n, exact: true }).last()) }
  const dlg = () => p.getByRole('dialog').last()
  await settle(p, 1400); await pic('home')
  await step('read a point', async () => { const r = await p.getByRole('slider', { name: /Routes by/ }).boundingBox(); P ? await p.touchscreen.tap(r.x + r.width * .6, r.y + 120) : await p.mouse.move(r.x + r.width * .6, r.y + 120) }, 700, 'point')
  await step('next', () => hit(b('Next')), 700, 'next')
  await step('wall tower', () => hit(p.getByRole('radio', { name: 'Tower' }).or(p.getByRole('tab', { name: 'Tower' })).first()), 800, 'tower')
  await step('next', () => hit(b('Next')), 500)
  await step('share', () => hit(b('Share')), 900, 'share')
  await step('copy', () => hit(b(/Copy link/)), 500)
  await step('omar fails', () => hit(b(/Omar/)), 1300, 'omar')
  await step('omar again', () => hit(b(/Omar/)), 1700, 'omar2')
  await step('next,share', async () => { await hit(b('Next')); await settle(p, 300); await hit(b('Share')) }, 900)
  await step('take off', () => hit(b(/Take it off/)), 1200, 'off')
  await step('undo', () => hit(b('Undo')), 900, 'undo')
  await p.done()
}
