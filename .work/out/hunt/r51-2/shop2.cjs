const { focus, pic, wide, masonry, show } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const clean = (s) => s.replace(/0\s1\s2\s3\s4\s5\s6\s7\s8\s9/g, '#').replace(/\s+/g, ' ')
  let p = await open('shop/Shop', { nogl: true, width: 390, height: 844, touch: true })
  const b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n })
  const say = async (n) => { console.log(n, '| focus', await focus(p), '|', J(await show(p)), await p.evaluate(() => Math.round(scrollY))); const o = await wide(p); if (o > 0) ok('width ' + n, false, String(o)) }
  const menu = async (name) => { await p.getByRole('button', { name: /menu|navigation/i }).first().tap(); await settle(p, 700); await p.getByRole('dialog').getByRole('link', { name, exact: true }).tap(); await settle(p, 800) }
  await pic(p, 'm0'); console.log(J(await masonry(p)))
  await p.evaluate(() => scrollTo(0, 3000)); await settle(p, 700); await say('down'); await b('Back to top').tap(); await settle(p, 1600); await say('up')
  await b('Add Oak stool 1').tap(); await settle(p, 500); await b('Open').tap(); await settle(p, 900); await say('bag'); await pic(p, 'mbag')
  await b(/Check out/).tap(); await settle(p, 300); await b(/^Dark page/).count(); await p.keyboard.press('Escape'); await settle(p, 1400); await say('shut while paying'); await b(/^Bag \d/).tap(); await settle(p, 900); console.log(clean(await p.getByRole('dialog').innerText())); await b(/Check out|Try again/).tap(); await settle(p, 2200); await say('paid'); await pic(p, 'mpaid')
  await menu('Shop').catch((e) => console.log('menu', e.message.slice(0, 200))); await say('shop')
  await b(/^Account/).tap(); await settle(p, 700); await say('user'); await p.getByRole('menuitemradio', { name: /Ivo/ }).tap(); await settle(p, 800); await say('ivo'); await b(/^Account/).tap(); await settle(p, 700); await p.getByRole('menuitem', { name: 'Dark' }).tap(); await settle(p, 800); await say('dark')
  await b(/^Apps/).tap(); await settle(p, 700); await say('apps'); await pic(p, 'mapps'); await p.getByRole('button', { name: 'Journal' }).or(p.getByRole('link', { name: 'Journal' })).first().tap(); await settle(p, 900); await say('journal'); await pic(p, 'mroom')
  await b(/^Wool rug 5/).tap(); await settle(p, 700); await say('spot'); await pic(p, 'mspot'); await b('To the shop').tap(); await settle(p, 900); await say('beside, on the door')
  await p.evaluate(() => scrollTo(0, 99999)); await settle(p, 600); await b('You').tap(); await settle(p, 600); await pic(p, 'mfoot'); await p.locator('footer').getByRole('link', { name: 'Liked things' }).tap(); await settle(p, 900); await say('liked'); await pic(p, 'mliked')
  await b(/^Account/).tap(); await settle(p, 700); await p.getByRole('menuitem', { name: 'Sign out' }).tap(); await settle(p, 800); await say('ask'); await p.getByRole('alertdialog').getByRole('button', { name: 'Sign out' }).tap(); await settle(p, 900); await say('out'); await b(/^Account/).tap(); await settle(p, 600); await say('menu out'); await p.getByRole('menuitem', { name: 'Sign in' }).tap(); await settle(p, 600); await say('in')
}
