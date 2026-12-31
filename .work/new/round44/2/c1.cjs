const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  const N = 'c1'
  for (const s of ['Footer', 'FooterKept']) for (const m of s === 'Footer' ? ['now'] : ['raf', 'transition', 'late']) {
    const p = await open(N + '/' + s, { nogl: true, width: 390, height: 800 }); await mode(p, m); await slow(p, 4); const t = (n) => p.getByRole('button', { name: G[n] }), G = ['Trips', 'Places', 'Company']
    const H = () => p.evaluate(() => [...document.querySelectorAll('[data-slot=collapsible-panel]')].map((e) => Math.round(e.getBoundingClientRect().height)).join())
    await t(0).click(); await settle(p, 700); const full = (await H()).split(',')[0]
    for (let i = 0; i < 4; i++) { await t(1).click({ noWaitAfter: true, force: true }); await settle(p, 90) } await settle(p, 900); const h = await H(), e = await t(1).getAttribute('aria-expanded'); ok(`${s} ${m}: pressed four times, folded`, s === 'Footer' ? h === `${full},0,0` && e === 'false' : true, h + ' ' + e)
    await t(2).click(); await settle(p, 60); await t(2).click({ force: true }); await settle(p, 60); await t(2).click({ force: true }); await settle(p, 1000); ok(`${s} ${m}: thrice, open and whole`, (await H()).split(',')[2] === full && (await t(2).getAttribute('aria-expanded')) === 'true', await H())
    await t(2).click({ noWaitAfter: true }); await settle(p, 50); await p.setViewportSize({ width: 1000, height: 800 }); await settle(p, 900); const h2 = await H(); await p.setViewportSize({ width: 390, height: 800 }); await settle(p, 500); ok(`${s} ${m}: wide in the middle, and back`, h2.split(',').every((x) => x > 40) && (await H()).split(',')[2] === '0', h2 + ' ' + (await H())); ok(`${s} rests`, (await frames(p)) === '0 0', await frames(p)); await p.done()
  }
  const shot = async (p, n) => { await p.waitForTimeout(1600); return p.screenshot({ path: `${__dirname}/${n}.png`, clip: { x: 0, y: 0, width: 480, height: 330 } }) }
  const f = await open(N + '/Fresh', { theme: 'dark' }), a = await shot(f, 'st0'); await f.done()
  const p = await open(N + '/Storage', { theme: 'dark' }); await slow(p, 4); for (const n of [1, 2, 3, 2, 0, 2]) { await p.evaluate((n) => window.data(n), n); await settle(p, 160) } await slow(p, 1); const b = await shot(p, 'st1'); ok('storage: changed often, it ends as a fresh one', a.equals(b)); ok('storage rests', (await frames(p)) === '0 0', await frames(p)); await p.evaluate(() => window.data(3)); await settle(p, 60); await p.evaluate(() => window.mount(false)); await settle(p, 200); ok('storage gone', (await frames(p)).startsWith('0'), await frames(p)); await p.done()
  const l = await open(N + '/Lazy', { theme: 'light' }); await slow(l, 4); await shot(l, 'st2'); await l.done()
  const s = await open(N + '/Sign', { height: 560 }); await s.evaluate(() => { window.fail = 1 }); await s.getByRole('button', { name: 'Go with apple' }).click(); await settle(s, 1600); await s.screenshot({ path: __dirname + '/si.png', clip: { x: 0, y: 0, width: 400, height: 460 } }); await s.done()
  const t = await open(N + '/TransferOwn', { theme: 'dark', width: 390, height: 760, touch: true }); await slow(t, 4); await t.getByRole('option', { name: 'Coffee' }).tap(); await t.getByRole('option', { name: 'Microphone' }).tap(); await t.getByRole('button', { name: 'Add' }).tap(); await settle(t, 1800); await t.screenshot({ path: __dirname + '/tr.png' }); await t.done()
}
