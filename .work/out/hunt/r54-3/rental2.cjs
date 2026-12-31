const { focus, pic, wide } = require('./h.cjs')
const to = async (p, settle, n) => { for (let i = 0; i < 40; i++) { await p.keyboard.press('Tab'); const f = await focus(p); if (n.test(f)) return f } return 'never ' + n }
module.exports = async ({ open, ok, settle }) => {
  // by the keys, dark in the middle
  const p = await open('rental/App', { nogl: true, width: 1280, height: 860 })
  const say = async (n) => console.log(n, '->', await focus(p))
  console.log(await to(p, settle, /Turn over/)); await p.keyboard.press('Enter'); await settle(p, 900); await say('turned')
  await p.keyboard.press('Tab'); await say('tab'); await p.keyboard.press('Enter'); await settle(p, 1200); await say('car')
  console.log(await to(p, settle, /\[slider\]/)); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); await settle(p, 700); console.log(await p.getByRole('slider').first().getAttribute('aria-valuetext'))
  console.log(await to(p, settle, /14|October 14/)); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 400); await say('day')
  console.log(await to(p, settle, /\[option\]/)); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 300); await say('time'); console.log(await p.locator('[data-says]').textContent())
  console.log(await to(p, settle, /INPUT/)); await p.keyboard.type('Ines'); await p.evaluate(() => (document.documentElement.dataset.theme = 'dark')); await p.keyboard.press('Enter'); await settle(p, 1700); await say('refused'); await pic(p, 'r2a')
  await p.keyboard.press('Home'); await p.keyboard.press('Enter'); await settle(p, 300); console.log(await p.locator('[data-says]').textContent()); await say('new time')
  await to(p, settle, /Book/); await p.keyboard.press('Enter'); await settle(p, 1300); await say('pending'); await settle(p, 2200); await say('done'); await pic(p, 'r2b')
  console.log(await to(p, settle, /To my trips/)); await p.keyboard.press('Enter'); await settle(p, 700); await say('trips'); await pic(p, 'r2c')
  console.log(await to(p, settle, /Get the key/)); await p.keyboard.press('Enter'); await settle(p, 900); await say('dialog'); await pic(p, 'r2d')
  await p.getByRole('dialog').getByRole('textbox').focus(); await p.keyboard.type('BOX-9'); await p.keyboard.press('Enter'); await settle(p, 400); await say('asking'); await pic(p, 'r2e'); await settle(p, 1300); await say('wrong'); await pic(p, 'r2f')
  console.log(await to(p, settle, /Try again/)); await p.keyboard.press('Enter'); await settle(p, 500); await say('again'); await pic(p, 'r2g')
  await p.getByRole('dialog').getByRole('textbox').focus(); await p.keyboard.type('box-7'); await p.keyboard.press('Enter'); await settle(p, 1600); await say('open'); await pic(p, 'r2h')
  await p.keyboard.press('Escape'); await settle(p, 700); await say('after Escape'); await pic(p, 'r2i')
  await p.done()
}
