// keys alone, 1280
const { focus, pic, wide, masonry, show } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('shop/Shop', { nogl: true, width: 1280, height: 800 })
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 60) } }
  const say = async (n) => console.log(n, '| focus', (await focus(p)).replace(/0 1 2 3 4 5 6 7 8 9/g, '#'), '|', J(await show(p)), await p.evaluate(() => Math.round(scrollY)))
  const to = async (re, key = 'Tab', max = 80) => { for (let i = 0; i < max; i++) { await p.keyboard.press(key); if (re.test(await focus(p))) return i + 1 } ok('reach ' + re, false, await focus(p)) }
  const path = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('Tab'); path.push((await focus(p)).slice(0, 28)) } console.log(J(path))
  await to(/Add Ash shelf 4/); await k('Enter'); await to(/Like Wool rug 5/); await k('Space'); await settle(p, 500); await say('liked by key')
  await to(/Apps/, 'Shift+Tab'); await k('Enter'); await settle(p, 600); await say('apps'); await k('ArrowRight'); await say('->'); await k('ArrowRight'); await say('-> care'); await k('Enter'); await settle(p, 300); await say('care enter'); await k('ArrowLeft', 'Enter'); await settle(p, 900); await say('journal')
  await k('Tab'); await say('tab'); await k('Enter'); await settle(p, 900); await say('bag'); await to(/Remove/); await k('Enter'); await settle(p, 1100); await say('emptied'); await k('Escape'); await settle(p, 700); await say('shut')
  await to(/^BUTTON Oak stool 1/); await k('Enter'); await settle(p, 700); await say('spot'); await to(/Add to bag/); await k('Enter'); await settle(p, 300); await say('added'); await k('Escape'); await settle(p, 600); await say('esc'); await k('Escape'); await settle(p, 600); await say('esc2')
  await to(/To the shop/); await k('Enter'); await settle(p, 800); await say('door'); await pic(p, 'kshop')
  await k('End'); await settle(p, 900); await say('end'); await to(/Back to top/, 'Shift+Tab', 20); await k('Enter'); await settle(p, 1500); await say('top'); await k('Tab'); await say('tab after top')
  await to(/Account/); await k('Enter'); await settle(p, 600); await say('menu'); await k('s'); await say('s'); await k('Enter'); await settle(p, 800); await say('ask'); await k('Escape'); await settle(p, 700); await say('stay'); await k('ArrowDown'); await settle(p, 600); await say('menu again'); await k('ArrowDown', 'Enter'); await settle(p, 700); await say('ivo')
}
