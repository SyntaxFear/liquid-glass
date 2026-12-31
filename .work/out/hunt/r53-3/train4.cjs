const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const L = console.log, { swipe } = require('./touch.cjs'); let p = await open('train/Train', { nogl: true, width: 390, height: 780, touch: true, wait: 1500, dir: 'rtl', lang: 'he' })
  await shot(p, 'n1'); const y = await p.getByText('1 PM').or(p.getByText('13', { exact: true })).first().boundingBox(); L(y); await swipe(p, 100, y.y + 20, 320, y.y + 24); await settle(p, 800); await shot(p, 'n2'); await swipe(p, 200, y.y + 20, 200, y.y - 250); await settle(p, 700); await shot(p, 'n3'); await p.done()
  p = await open('train/Train', { nogl: true, width: 390, height: 780, touch: true, wait: 1500 }); await swipe(p, 320, y.y + 20, 90, y.y + 24); await settle(p, 800); await shot(p, 'n4')
  const d = (n) => p.getByRole('toolbar', { name: 'Apps' }).getByRole('button', { name: new RegExp('^' + n) }), t = await p.getByRole('toolbar', { name: 'Apps' }).boundingBox(); await swipe(p, 300, t.y + 30, 120, t.y + 30); await settle(p, 700); L(await said(p)); await shot(p, 'n5'); await d('Help').tap(); await settle(p, 1600); await shot(p, 'n6'); await p.setViewportSize({ width: 780, height: 390 }); await settle(p, 900); await shot(p, 'n7'); await p.done()
}
