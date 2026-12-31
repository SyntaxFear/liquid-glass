const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
const st = (p) => p.evaluate(() => { const a = document.querySelector('audio'), l = document.querySelector('[aria-current=true]'), v = l?.closest('[data-slot=scroll-area-viewport]')?.getBoundingClientRect(), r = l?.getBoundingClientRect(); return { on: !a.paused, t: +a.currentTime.toFixed(1), head: document.querySelector('[data-glass-audio]')?.getAttribute('aria-label'), lyr: l?.innerText, seen: r && v ? [Math.round(r.top - v.top), Math.round(v.height)] : null } })
module.exports = async ({ open, ok, settle }) => {
  const step = async (p, n, f, ms = 500) => { try { await f() } catch (e) { ok('step ' + n, false, e.message.slice(0, 300)) } await settle(p, ms); console.log('#', n, '|', JSON.stringify(await st(p)), '|', await foc(p), '| said', await said(p), '| wide', await wide(p)) }
  const O = process.env.ONLY ?? 'phone'
  if (O === 'phone') {
    const p = await open('m2/App', { width: 390, height: 844, touch: true, wait: 2000, quiet: true, nogl: !process.env.GL, theme: 'dark' }), f = await finger(p); let i = 0; const s = () => shot(p, 'p' + ++i)
    await step(p, 'play', () => f.on(p.getByRole('button', { name: 'Night Tram', exact: true }))); await s()
    await step(p, 'rank', () => f.on(p.getByRole('tab', { name: 'Listeners' })), 7000); await s()
    await step(p, 'back', () => f.on(p.getByRole('tab', { name: 'Listen', exact: true })), 900); await p.getByRole('region', { name: 'Lyrics' }).scrollIntoViewIfNeeded(); await s(); console.log(JSON.stringify(await st(p)))
    await step(p, 'tap card', async () => { const c = p.getByRole('group', { name: 'About the song' }); const m = await f.mid(c); await f.tap(m[0], m[1] + 20) }, 900); await s()
    await step(p, 'translate', () => f.on(p.getByRole('button', { name: 'Translate the words' }))); await s()
    await step(p, 'swipe remove rain', async () => { const m = await f.mid(p.getByRole('button', { name: 'Rain on Rustaveli', exact: true })); await f.drag([330, m[1]], [40, m[1]], { n: 14 }) }, 1300); await s(); console.log(await p.locator('ul[aria-label="Harbour Evenings"], [aria-label="Harbour Evenings"] li').allInnerTexts())
    await step(p, 'undo', () => f.on(p.getByRole('button', { name: 'Undo' })), 900); await s(); console.log((await p.locator('li').allInnerTexts()).map((x) => x.replace(/\n/g, ' ')))
    await step(p, 'gear', () => f.on(p.getByRole('tab', { name: 'Devices' })), 700); await s()
    await step(p, 'connect early', () => f.on(p.getByRole('button', { name: 'Connect' })), 700); await s()
    await step(p, 'name', async () => { await p.keyboard.type('bad'); await f.on(p.getByRole('combobox').or(p.getByRole('button', { name: /Kind/ })).first()); await settle(p, 900); await s(); await f.on(p.getByRole('option', { name: 'Speaker' })) }, 900); await s()
    await step(p, 'connect', () => f.on(p.getByRole('button', { name: 'Connect' })), 1200); await s()
    await step(p, 'fix', async () => { await p.getByRole('textbox').fill('Boom'); await f.on(p.getByRole('button', { name: 'Connect' })) }, 1200); await s()
    await step(p, 'bell', () => f.on(p.getByRole('button', { name: /^Notifications/ }).first()), 900); await s()
    await step(p, 'drag away', async () => { const m = await f.mid(p.getByText('Connected', { exact: true }).last()); await f.drag([330, m[1]], [30, m[1]], { n: 14 }) }, 1200); await s()
    await step(p, 'outside', () => f.tap(20, 780), 900); await s()
    await p.done()
  } else if (O === 'keys') {
    const p = await open('m2/App', { width: 1280, height: 900, wait: 2000, quiet: true, nogl: true }); const K = async (n, ...k) => step(p, n + ' ' + k.join(','), async () => { for (const x of k) { await p.keyboard.press(x); await settle(p, 60) } })
    await K('skip', 'Tab', 'Enter'); await K('t', 'Tab'); await K('t', 'Tab'); await K('t', 'Tab'); await K('t', 'Tab'); await K('t', 'Tab'); await K('t', 'Tab'); await K('song', 'Tab'); await K('play', 'Enter'); await K('more', 'Tab'); await K('song2', 'Tab'); await K('more2', 'Tab', 'Enter'); await K('remove', 'Enter'); await settle(p, 800); await K('after', 'Enter'); await shot(p, 'k1')
    await K('F6', 'F6'); await K('undo', 'Enter'); await K('F6 back', 'F6'); await shot(p, 'k2'); await p.getByRole('button', { name: 'Turn over' }).focus(); await K('turn', 'Space'); await K('in', 'Tab'); await K('translate', 'Enter'); await K('back', 'Shift+Tab', 'Enter'); await K('lyr', 'Tab'); await K('lyr end', 'End', 'Enter'); await K('tabbar', 'Tab'); await K('rank', 'ArrowRight'); await K('rank2', 'Enter'); await shot(p, 'k3'); await p.getByRole('button', { name: /Yuki/ }).focus(); await K('open', 'Enter'); await settle(p, 500); await K('esc', 'Escape'); await settle(p, 500); await K('open', 'Enter'); await settle(p, 500); await K('unf', 'Tab'); await K('unf', 'Enter'); await settle(p, 900); await K('.', 'Shift+Tab'); await p.done()
  }
}
