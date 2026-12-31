// keys alone; development for the console
const { focus, pic, show } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('dash/Dash', { nogl: true, width: 1280, height: 800, wait: 1600 })
  const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 80) } }, one = (s) => s.replace(/\s+/g, ' ').slice(0, 300)
  const say = async (n) => console.log(n, '| focus', await focus(p), '|', J(await show(p)))
  const to = async (re, key = 'Tab', max = 60) => { for (let i = 0; i < max; i++) { await p.keyboard.press(key); if (re.test(await focus(p))) return i + 1 } ok('reach ' + re, false, await focus(p)) }
  const val = (n) => p.getByRole('slider', { name: n }).getAttribute('aria-valuetext')
  await to(/From a visit/); await k('ArrowRight', 'ArrowRight'); console.log(await val('From a visit to a booking')); await k('End'); console.log(await val('From a visit to a booking')); await k('Tab'); await say('tab'); await k('Enter'); await settle(p, 900); await say('sheet'); await k('ArrowRight'); console.log(await val('By phone')); await k('Escape'); await say('esc1'); await k('Escape'); await settle(p, 700); await say('esc2')
  await k('Tab'); await k('ArrowRight', 'ArrowDown', 'ArrowDown'); console.log(await val('Guests by the hour'), await p.locator('[data-note]').innerText())
  // numbers change under the read cell
  await to(/Houses/, 'Shift+Tab'); await k('Enter'); await settle(p, 800); await k('Tab'); await say('list'); await k('Space', 'ArrowDown', 'Space'); await k('Tab'); await say('arrow'); await k('Enter'); await settle(p, 500); await say('moved'); console.log(one(await p.getByRole('dialog').innerText())); await to(/^BUTTON Save/); await k('Enter'); await settle(p, 1400); await say('saved'); console.log(await p.getByRole('slider', { name: 'Guests by the hour' }).getAttribute('aria-valuetext'))
  await to(/^A Places/, 'Shift+Tab'); await k('Enter'); await settle(p, 500); await to(/^BUTTON Keep/); await k('Enter'); await settle(p, 500); await say('sent empty'); await p.keyboard.type('Old'); await k('Enter'); await settle(p, 500); await say('no houses'); console.log(one(await p.locator('form').innerText()))
  await say('on'); await k('ArrowDown', 'Space'); await to(/^BUTTON Add/); await k('Enter'); await settle(p, 500); await to(/^BUTTON Keep/); await k('Enter'); await settle(p, 1100); await say('refused name'); await p.keyboard.type('er'); await k('Enter'); await settle(p, 1200); await say('kept'); console.log(one(await p.locator('form').innerText())); console.log(J(await p.evaluate(() => window.L.filter((x) => /name/.test(x)))))
  await to(/^BUTTON Reset/, 'Shift+Tab'); await k('Enter'); await settle(p, 600); console.log('reset', one(await p.locator('form').innerText())); await say('reset')
  await to(/^A The year/, 'Shift+Tab'); await k('Enter'); await settle(p, 500); await to(/Days worked/); await k('ArrowLeft', 'ArrowUp'); console.log(await val('Days worked')); await k('Tab'); await k('Enter'); await settle(p, 500); await say('added'); await k('Shift+Tab'); console.log(await val('Days worked')); await k('Control+Home'); console.log(await val('Days worked')); await pic(p, 'k')
}
