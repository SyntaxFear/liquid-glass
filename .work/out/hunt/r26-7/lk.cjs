const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('lk/Feed', { height: 760, nogl: true, wait: 1500 })
  const say = async (n) => console.log(n, await p.locator('[data-post]').evaluateAll((a) => a.map((e) => { const b = e.querySelector('button'); return e.dataset.post + ' ' + b.getAttribute('aria-pressed') + ' ' + [...b.querySelectorAll('.sr-only')].map((x) => x.textContent).join('/') }).join(' | ')))
  const like = (id) => p.locator(`[data-post=${id}] button`).first()
  await say(0); await like('a').click(); await like('b').click(); await settle(p, 100); await say('pressed'); await settle(p, 1200); await say('answered'); await p.screenshot({ path: O + 'a1.png' })
  await like('a').click(); await like('a').click(); await like('a').click(); await settle(p, 1500); await say('3 more'); await like('b').focus(); await p.keyboard.press('Space'); await settle(p, 1200); await say('space'); 
  await p.getByRole('radio', { name: 'Liked' }).or(p.getByRole('tab', { name: 'Liked' })).first().click(); await settle(p, 500); await say('liked only'); await p.reload(); await settle(p, 1500); await say('reload')
  await p.done()
  p = await open('lk/Feed', { width: 390, height: 760, touch: true, wait: 1500 }); await p.screenshot({ path: O + 'a2.png' }); await like('a').tap(); await settle(p, 900); await p.evaluate(() => scrollTo(0, 230)); await settle(p, 1500); await p.screenshot({ path: O + 'a3.png' }); await p.tap('[aria-label=More]'); await settle(p, 1500); await p.screenshot({ path: O + 'a4.png' }); await p.keyboard.press('Escape'); await settle(p,500); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 1200); await p.screenshot({ path: O + 'a5.png' }); await p.done()
  p = await open('lk/Demos', { width: 390, height: 1500, nogl: true, touch: true, wait: 1200 }); await p.screenshot({ path: O + 'a6.png' }); await p.done()
}
