const { shot, finger } = require('/home/user/liquid-glass/.work/out/hunt/r52-6/lib.cjs')
module.exports = async ({ open, ok, settle }) => { for (const theme of ['light', 'dark']) {
  const p = await open('gameg/App', { width: 390, height: 844, touch: true, wait: 2500, quiet: true, theme }), f = await finger(p), t = 'gg' + theme[0]
  const m = await f.mid(p.getByRole('slider', { name: 'Aim' })); await f.T('touchStart', m[0], m[1]); await f.T('touchMove', m[0] + 34, m[1] - 20); await settle(p, 1500); await shot(p, t + 1); await f.T('touchEnd'); await settle(p, 1200); await shot(p, t + 2)
  await f.on(p.getByRole('button', { name: 'Me', exact: true }).or(p.getByRole('tab', { name: 'Me' })).first()); await settle(p, 2500); await f.on(p.getByRole('button', { name: 'Change the card' })); await settle(p, 1800); await f.on(p.getByRole('button', { name: /^Choose a g/ })); await settle(p, 3000); await shot(p, t + 3); await p.done() } }
