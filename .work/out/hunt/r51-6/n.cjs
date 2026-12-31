const { finger, shot, tree, said, foc, wide } = require('/home/user/liquid-glass/.work/out/hunt/r51-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('n/App', { width: 390, height: 844, touch: true, wait: 2000, quiet: true, nogl: true }), f = await finger(p); let i = 0
  const st = () => p.evaluate(() => { const a = document.querySelector('audio'); return [a.paused ? 'quiet' : 'plays', a.currentTime.toFixed(1), document.querySelector('[data-glass-audio]')?.getAttribute('aria-label')].join(' ') })
  const step = async (n, fn, ms = 900) => { try { await fn() } catch (e) { ok('step ' + n, false, e.message.slice(0, 300)) } await settle(p, ms); await shot(p, 'n' + ++i); console.log('#', i, n, '|', await st(), '|', await foc(p), '| said', await said(p)) }
  const swipe = async (name) => { const m = await f.mid(p.getByRole('button', { name, exact: true }).first()); await f.drag([330, m[1]], [30, m[1]], { n: 14 }) }
  await step('rain', () => f.on(p.getByRole('button', { name: 'Rain on Rustaveli', exact: true })), 300)
  await step('swipe all off', async () => { for (const n of ['Rain on Rustaveli', 'Night Tram', 'The Long Way Home Along the River', 'Lamps Go On']) { await swipe(n); await settle(p, 1400) } }); console.log(await st(), (await tree(p)).slice(100, 900)); await settle(p, 5000); await step('after its end', async () => {}); await step('play empty', () => f.on(p.getByRole('button', { name: 'Play' })), 800); console.log((await tree(p)).slice(0, 1200)); await step('undo', () => f.on(p.getByRole('button', { name: 'Undo' }).first()), 900)
  await step('close toasts', async () => { for (let k = 0; k < 5; k++) { const u = p.getByRole('button', { name: 'Undo' }).first(); if (await u.count()) { await f.on(u); await settle(p, 900) } } }); await step('play', () => f.on(p.getByRole('button', { name: 'Play' }))); console.log((await tree(p)).slice(100, 1300)); await p.done()
}
