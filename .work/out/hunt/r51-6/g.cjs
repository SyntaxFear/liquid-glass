const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  let i = 0; const O = process.env.ONLY ?? 'phone'
  const step = async (p, n, f, ms = 700) => { try { await f() } catch (e) { ok('step ' + n, false, e.message.slice(0, 300)) } await settle(p, ms); await shot(p, 'f' + ++i); console.log('#', i, n, '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  if (O === 'phone') {
    const p = await open('g/Two', { width: 390, height: 844, touch: true, wait: 1500, quiet: true, nogl: true }), f = await finger(p), btn = (name, exact) => p.getByRole('button', { name, exact })
    await step(p, 'card tap', async () => { const m = await f.mid(p.getByRole('group', { name: 'Ticket to North Pier' })); await f.tap(m[0], m[1] - 20) }, 1000)
    await step(p, 'check in', () => f.on(btn('Check in')), 1000)
    await step(p, 'type wrong', async () => { await f.on(p.getByRole('textbox')); await p.keyboard.type('ABC'); await p.keyboard.press('Enter') }, 1000)
    await step(p, 'start', () => f.on(btn(/Start the camera|again/)), 600)
    await step(p, 'found', async () => {}, 6500)
    await step(p, 'again', () => f.on(btn('Check in')), 1500); console.log(await p.getByRole('dialog').first().ariaSnapshot())
    await step(p, 'start+Esc', async () => { await f.on(btn(/Start the camera|again/)); await settle(p, 500); await f.tap(195, 800) }, 1500)
    await step(p, 'news', () => f.on(p.getByRole('radio', { name: 'News' })), 900)
    await step(p, 'read', () => f.on(btn('On board', true)), 1200)
    await step(p, 'news', () => f.on(p.getByRole('radio', { name: 'News' })), 900)
    await step(p, 'swipe', async () => { const m = await f.mid(btn('Wind tonight')); await f.drag([330, m[1]], [30, m[1]], { n: 14 }) }, 1200)
    await step(p, 'flow last', async () => { const b = await p.getByRole('slider', { name: 'How it goes' }).boundingBox(); await f.tap(b.x + b.width / 2 - 20, b.y + b.height - 20) }, 800)
    await step(p, 'where', () => f.on(p.getByRole('radio', { name: 'Where' })), 1500)
    await step(p, 'map tap place', async () => { const b = await p.getByRole('application').boundingBox(); const m = await f.mid(btn('Market Hall')); console.log(b, m); await f.tap(m[0], m[1]) }, 1500)
    await step(p, 'map drag', async () => { const b = await p.getByRole('application').boundingBox(); await f.drag([b.x + 250, b.y + 150], [b.x + 60, b.y + 160]) }, 1500)
    await step(p, 'page scroll over map', async () => { const b = await p.getByRole('application').boundingBox(); await f.drag([b.x + 150, b.y + 200], [b.x + 155, b.y + 60]) }, 1200); console.log(await p.evaluate(() => scrollY))
    await step(p, 'tickets', () => f.on(p.getByRole('radio', { name: 'Tickets' })), 900)
    await step(p, 'where', () => f.on(p.getByRole('radio', { name: 'Where' })), 1500)
    await p.done()
  } else {
    const p = await open('g/Two', { width: 1280, height: 900, wait: 1500, quiet: true, nogl: true }); const K = async (n, ...k) => step(p, n + ' ' + k.join(','), async () => { for (const x of k) { await (x.length > 12 || /^t:/.test(x) ? p.keyboard.type(x.replace('t:', '')) : p.keyboard.press(x)); await settle(p, 80) } })
    await K('skip', 'Tab', 'Enter', 'Tab'); await K('ticket', 'Tab'); await K('give', 'Tab', 'Enter'); await K('yes', 'Tab', 'Enter'); await settle(p, 600); console.log(await foc(p)); await K('turn', 'Shift+Tab', 'Enter')
    await p.getByRole('button', { name: 'Check in' }).focus(); await K('scan', 'Enter'); await K('start', 'Enter'); await settle(p, 1000); console.log('after scan', await foc(p)); await settle(p, 1000); console.log(await foc(p))
    await p.getByRole('radio', { name: 'Tickets' }).focus(); await K('where', 'ArrowLeft'); await K('list', 'Tab', 'ArrowDown', 'ArrowDown', 'Enter'); await settle(p, 1000); await K('map', 'Tab'); await K('map keys', 'ArrowRight', 'ArrowRight', '+'); await K('places', 'Tab'); await K('next', 'ArrowRight', 'Enter'); await settle(p, 900); await K('in card', 'Tab'); await K('.', 'Tab'); await K('buy', 'Enter'); await K('fill', 't:Mina', 'Tab', 'Tab', 'ArrowDown', 'ArrowDown', 'Enter', 'Tab', '4242424242424242', '12', '30', '123'); await K('back', 'Backspace', 'Backspace', 'Backspace', 'Backspace', '1', 't:123'); await K('send', 'Enter'); await settle(p, 1200); await shot(p, 'refused'); console.log(await foc(p)); await K('esc', 'Escape'); await settle(p, 800); console.log(await foc(p)); await K('esc2', 'Escape'); console.log(await foc(p))
    await p.done()
  }
}
