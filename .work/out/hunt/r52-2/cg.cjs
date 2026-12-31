module.exports = async (x) => { const { open, ok, settle } = x
  const D = '/home/user/liquid-glass/.work/out/hunt/r52-2/', p = await open('course/Course', { width: 1280, height: 800, wait: 3500 }), b = (n, o = {}) => p.getByRole('button', { name: n, ...o }), pic = async (n, ms = 2500) => { await settle(p, ms); await p.screenshot({ path: D + n + '.png' }) }
  await pic('cg1', 0); await p.getByText('Saudade').click(); await pic('cg2'); await p.getByRole('link', { name: 'Teachers' }).click(); await b('Theme').click(); await b('Book').first().click(); await pic('cg3', 4000)
  await p.done() }
