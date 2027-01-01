module.exports = async (x) => {
  const { settle } = x, P = process.env.PHONE, { p, step, b, hit, pic, key } = await require('/home/user/liquid-glass/.work/out/hunt/r57-7/lib.cjs').start(x, 'kiosk/App', process.env.GL ? 'k1gl' : 'k1')
  const bar = (n) => hit(p.getByRole('tablist', { name: 'Aquarium' }).getByRole('tab', { name: n }))
  const keys = async (s) => { for (const c of s) { await hit(p.getByRole('group', { name: /keyboard/i }).last().getByRole('button', { name: c === ' ' ? /space/i : c, exact: c !== ' ' })); await settle(p, 60) } }
  const val = (n) => p.getByLabel(n, { exact: true }).first().inputValue()
  await settle(p, 1400); await pic('home')
  if (!P) { await step('find', async () => { await hit(p.getByPlaceholder('Find an animal')); await keys('gho') }, 600, 'find'); await step('enter', () => hit(p.getByRole('option', { name: 'Ghost shark' })), 1000, 'ghost'); await step('back', () => hit(b('Back')), 800) }
  await step('card', () => hit(b(/Pufferfish/)), 2200, 'puffer')
  await step('drag', async () => { const r = await p.getByRole('img', { name: 'Pufferfish' }).first().boundingBox(); if (P) return; await p.mouse.move(r.x + 200, r.y + 100); await p.mouse.down(); await p.mouse.move(r.x + 120, r.y + 100, { steps: 5 }); await p.mouse.up() }, 1800, 'held')
  await step('share', () => hit(b('Take it home')), 900, 'share'); await step('printer', () => hit(b(/Printer/)), 800, 'paper'); await step('mail', () => hit(b('By mail')), 1300, 'mail')
  await step('address', () => keys('mi@'), 400, 'typed'); await step('send half', () => hit(b('Send')), 600, 'half'); await step('rest', () => keys(['t', 'i', 'd', 'e', '.com']), 400); await step('send', () => hit(b('Send')), 1500, 'sent')
  await step('hear', () => bar('Hear'), 900, 'hear'); await step('whale', () => hit(b(/^Humpback/).first()), 900); await step('sea', () => bar('Sea'), 900); await step('hear', () => bar('Hear'), 900, 'hear2')
  await step('evenings', () => bar('Evenings'), 1100, 'join')
  await step('name', async () => { await hit(p.getByLabel('Name on the badge')); await keys('mina sato the') }, 400, 'name'); console.log(await val('Name on the badge'))
  await step('voucher', async () => { await hit(p.getByLabel('Voucher', { exact: true })); await keys(['a', 'b', '123', '1', 'ABC']) }, 400, 'code'); console.log(await val('Voucher'))
  await step('bksp', async () => { await hit(b(/^Delete|^Backspace/).last()); await hit(b(/^Delete|^Backspace/).last()); await keys('c') }, 400, 'code2'); console.log(await val('Voucher'))
  await p.done()
}
