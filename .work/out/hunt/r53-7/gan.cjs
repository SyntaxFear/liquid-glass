const D = '/home/user/liquid-glass/.work/out/hunt/r53-7'
module.exports = async (x) => {
  const { open, ok, settle } = x
  const p = await open('wedding/App', { nogl: true, width: 1280, height: 860 })
  const { pic, foc, step, b } = require(D + '/lib.cjs')(x, p, 'gan')
  const s = p.getByRole('slider', { name: 'The plan' })
  const say = async (n) => console.log(n, await s.getAttribute('aria-valuetext'), '|', await p.evaluate(() => (window.L ?? []).splice(0).join('|')), '|', await p.evaluate(() => [...document.querySelectorAll('[aria-live],[role=status]')].map((e) => e.textContent).filter(Boolean).join(' / ')), '|', await foc())
  const keys = async (...k) => { for (const q of k) { await p.keyboard.press(q); await settle(p, 200); await say('  ' + q) } }
  await s.focus(); await keys('ArrowDown', 'Space', 'ArrowRight', 'ArrowRight', 'Space'); await settle(p, 800)
  await b('Undo').click(); await settle(p, 900); await say('undone')
  await s.focus(); await keys('Space', 'ArrowRight', 'Space'); await settle(p, 1500); await say('end'); await pic(1)
  await keys('Space', 'ArrowRight', 'Space'); await settle(p, 1500); await say('end')
  await p.done()
}
