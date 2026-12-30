const K = require('/home/user/liquid-glass/.work/out/hunt/r38-5/kit.cjs'), D = '/home/user/liquid-glass/.work/out/hunt/r38-5', fs = require('fs')
module.exports = async ({ open, ok, settle }) => { const inline = process.env.I !== '0', T = process.env.THEME || 'light', o = { width: 420, height: 700, theme: T }, t0 = Date.now()
  // The band of light on the slide's word is painted out before two pictures are compared
  const quiet = (p) => p.addStyleTag({ content: '[data-glass-slide=label]{visibility:hidden!important}' }), put = (p, s) => p.evaluate((s) => put(s), s)
  const same = async (n, p, state) => { await K.rest(p, D + '/a.png', 2600); const q = await open('lock/App', { ...o, wait: 0 }); await quiet(q); await put(q, { inline, ...state }); await K.rest(q, D + '/b.png', 3500); await q.done(); const d = K.pic(D + '/a.png', D + '/b.png'); ok(n, +d.split(' ')[0] < 80, d); if (+d.split(' ')[0] >= 80) for (const x of 'ab') fs.copyFileSync(`${D}/${x}.png`, `${D}/l-${n.replace(/\W/g, '')}-${x}.png`) }
  const p = await open('lock/App', o); await quiet(p); const S = (process.env.S || 'locked,papered,opened').split(',')
  await put(p, { inline }); if (S.includes('locked')) { await put(p, { locked: true }); await same('locked', p, { locked: true }) }
  if (S.includes('twice')) { await put(p, { locked: true }); await settle(p, 150); await put(p, { locked: false }); await settle(p, 100); await put(p, { locked: true }); await same('locked twice', p, { locked: true }) }
  if (S.includes('papered')) { await put(p, { locked: true, paper: 1 }); await K.rest(p); await put(p, { paper: 2 }); await same('papered', p, { locked: true, paper: 2 }) }
  if (S.includes('opened')) { await put(p, { locked: true }); await K.rest(p); await put(p, { locked: false }); await same('opened', p, { locked: false }) }
  if (S.includes('sized')) { await put(p, { locked: true }); await K.rest(p); await p.setViewportSize({ width: 700, height: 420 }); await settle(p, 1500); await put(p, { locked: false }); o.width = 700; o.height = 420; await same('turned while locked', p, { locked: false }) }
  if (S.includes('grown')) { await put(p, { locked: true }); await K.rest(p); await put(p, { tall: 1 }); await settle(p, 1500); await put(p, { locked: false }); await same('grown while locked', p, { locked: false, tall: 1 }) }
  if (S.includes('theme')) { await put(p, { locked: true }); await K.rest(p); await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await settle(p, 900); await put(p, { locked: false }); o.theme = 'dark'; await same('opened in the dark', p, { locked: false }) }
  await p.done() }
