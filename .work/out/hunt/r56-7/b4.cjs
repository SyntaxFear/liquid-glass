module.exports = async (x) => {
  const { settle } = x, { p, step, tab, key, pic, b, hit } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'bees/App', 'b4')
  const P = process.env.PHONE
  const say = async () => console.log('   ', await p.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map((d) => d.innerText.replace(/\s+/g, ' ').slice(-90)).join(' // ') || 'no dialog'))
  if (P) { await hit(b(/menu/i).first()); await settle(p, 700) } await hit(p.getByRole('link', { name: 'Neighbours' })); await settle(p, 900)
  await step('follow', async () => { await hit(b('Follow Otar')); await settle(p, 300); await hit(b('Follow Eka')) }, 700)
  if (!P) {
    await step('story by keys', async () => { await p.evaluate(() => document.querySelector('[role=toolbar] button, [aria-label*=tor] button')?.focus()); await p.getByRole('button', { name: /^LLia/ }).or(p.getByRole('button', { name: /^Lia/ })).first().focus(); await key('ArrowRight', 'Enter') }, 1000, 'k1'); await say()
    await step('space', () => key('Space'), 300); await step('held still?', () => settle(p, 4500), 0, 'k2'); await say()
    await step('dark', () => p.evaluate(() => { document.documentElement.dataset.theme = 'dark' }), 500, 'k3')
    await step('pgdn', () => key('PageDown'), 700); await say()
    await step('end, right (closes?)', () => key('End', 'ArrowRight'), 900, 'k4'); await say()
  }
  await step('open Lia', () => hit(p.getByRole('button', { name: /^L?Lia/ }).first()), 900)
  const r = { x: P ? 195 : 640, y: 400 }
  const drag = async (dx, dy, hold) => { if (P) { const c = await p.context().newCDPSession(p); const t = (type, x, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', r.x, r.y); if (hold) await settle(p, hold); for (let i = 1; i <= 8; i++) { if (dx || dy) await t('touchMove', r.x + dx * i / 8, r.y + dy * i / 8); await settle(p, 16) } await t('touchEnd') } else { await p.mouse.move(r.x, r.y); await p.mouse.down(); if (hold) await settle(p, hold); for (let i = 1; i <= 8; i++) { if (dx || dy) await p.mouse.move(r.x + dx * i / 8, r.y + dy * i / 8); await settle(p, 16) } await p.mouse.up() } }
  await step('hold 5 s', () => drag(0, 0, 5000), 100); await say()
  await step('sweep on', () => drag(-180, 0), 900, 's1'); await say()
  await step('sweep on', () => drag(-180, 0), 900); await say()
  await step('sweep back', () => drag(180, 0), 900); await say()
  await step('unfollow', () => hit(p.getByRole('dialog').getByRole('button', { name: /^Follow/ }).first()), 900, 's2'); await say()
  await step('unfollow', () => hit(p.getByRole('dialog').getByRole('button', { name: /^Follow/ }).first()), 900, 's3'); await say()
  await step('unfollow the last', () => hit(p.getByRole('dialog').getByRole('button', { name: /^Follow/ }).first()), 1200, 's4'); await say()
  await step('the page is there', () => hit(b('Follow Lia')), 700, 's5')
  await step('pull down', async () => { await hit(p.getByRole('button', { name: /^L?Lia/ }).first()); await settle(p, 900); await drag(0, 260) }, 900, 's6'); await say()
  await p.done()
}
