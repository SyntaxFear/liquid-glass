const D = '/home/user/liquid-glass/.work/out/hunt/r54-7'
module.exports = async (x) => {
  const { open, ok, settle } = x, T = !process.env.MOUSE
  const p = await open('chess/App', { nogl: !process.env.GL, width: T ? 390 : 1100, height: T ? 844 : 900, touch: T, wait: 250, quiet: true })
  const N = T ? 'c' : 'cm', { pic, step, b } = require(D + '/lib.cjs')(x, p, N), go = (l) => T ? l.tap() : l.click()
  const c = T ? await p.context().newCDPSession(p) : null
  const drag = async (x0, y0, x1, y1, n = 10) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let i = 1; i <= n; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + ((x1 - x0) * i) / n, y: y0 + ((y1 - y0) * i) / n }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
  const roll = (d) => T ? drag(200, 500, 200, 500 - d) : (async () => { await p.mouse.move(500, 400); await p.mouse.wheel(0, d) })()
  const list = p.getByRole('list', { name: 'Games' }), top = async () => (await list.getByRole('button').allTextContents()).map((s) => s.slice(0, 24))
  const tab = (n) => go(p.getByRole('tab', { name: n }).or(p.getByRole('button', { name: n, exact: true })).first())
  await pic(0); await settle(p, 900); await pic(1)
  await step('scroll down', async () => { for (let i = 0; i < 6; i++) { await roll(300); await settle(p, 300) } }, 1200); await pic(2); console.log(await list.getByRole('listitem').last().getAttribute('aria-posinset'))
  await step('away and back (first fails)', async () => { await roll(-300); await settle(p, 500); await roll(300); await roll(300) }, 1500); await pic(3); console.log(await list.getByRole('listitem').last().getAttribute('aria-posinset'))
  await step('search sic', async () => { await p.getByRole('searchbox', { name: 'Find a game' }).fill('sicil') }, 1300); await pic(4); console.log((await top()).slice(0, 3))
  await step('open', () => go(list.getByRole('button').nth(1)), 900); await pic(5)
  await step('read more', () => go(b('Read more').or(p.getByRole('button', { name: /more$/i })).first()), 500)
  await step('answer deep', async () => { await go(p.getByRole('button', { name: /^Reply/ }).nth(3)); await settle(p, 300); await p.keyboard.type('Count me in'); await pic(6); await go(b('Send').last()) }, 1000); await pic(7)
  await step('load more', () => go(p.getByRole('button', { name: /load more|show more|more comments/i })), 1100); await pic(8)
  await step('delete with answers', async () => { await go(p.getByRole('button', { name: /More.*Farah/ }).nth(0)); await settle(p, 600); await pic(9); await go(p.getByRole('menuitem', { name: 'Delete' })); await settle(p, 800); await pic(10); await go(b('Take away')) }, 900); await pic(11)
  await step('done', () => go(b('Done')), 900); console.log((await top()).slice(0, 3))
  await step('club', () => tab('Club'), 1000); await pic(12)
  await step('friend off', async () => { const r = await p.getByRole('list', { name: 'Friends' }).getByRole('listitem').nth(1).boundingBox(); if (T) { await p.getByRole('list', { name: 'Friends' }).scrollIntoViewIfNeeded(); const r = await p.getByRole('list', { name: 'Friends' }).getByRole('listitem').nth(1).boundingBox(); await drag(r.x + r.width - 30, r.y + r.height / 2, r.x + 20, r.y + r.height / 2) } else { await go(p.getByRole('button', { name: /More.*Tokyo/ })); await settle(p, 500); await go(p.getByRole('menuitem', { name: 'Remove' })) } }, 900); await pic(13)
  if (await b('Take away').count()) await step('yes', () => go(b('Take away')), 1100); await pic(14)
  await step('undo', () => go(b('Undo')), 900); await pic(15)
  await step('games again', () => tab('Games'), 1200); await pic(16)
  await p.done()
}
