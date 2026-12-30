const R = require('./rig.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('keys/Home', { width: 1000, height: 800, nogl: true, wait: 1200 }), b = (name, o) => p.getByRole('button', { name, ...o }), at = () => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'body' : (e.getAttribute('aria-label') ?? e.textContent).slice(0, 40) })
  await b(/^Calendar/).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); console.log('at', await at()); await p.keyboard.press('Enter'); await settle(p, 600); await p.keyboard.press('ArrowRight'); console.log('at', await at()); await p.keyboard.press('Enter'); await settle(p, 800); console.log('after its item is gone', await at())
  const x = await p.evaluate(() => [...document.querySelectorAll('[aria-label="Apps"] button')].map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.width)] })); console.log(JSON.stringify(x))
  await p.keyboard.press('Tab'); await p.keyboard.press('Shift+Tab'); console.log('tab back', await at())
  // the island by keys: rings while it is somewhere else; music comes while it is open; the first is ended from inside
  await b(/^Music/).click(); await settle(p, 1500); await b('Let Mina call').focus(); await p.keyboard.press('Enter'); await settle(p, 900); console.log('focus as it rings', await at(), '| said', await p.locator('[role=status]').allInnerTexts())
  await b('Decline').focus(); await p.keyboard.press('Enter'); await settle(p, 1200); console.log('after declining', await at()); console.log(await p.getByRole('region').allInnerTexts().catch(() => 0))
  await b(/Now playing/).focus(); await p.keyboard.press('Enter'); await settle(p, 900); console.log('open song', await at()); await b('Next wallpaper').click(); await settle(p, 900); ok('a press elsewhere shuts it', await b('Stop the song').count() === 0); 
  await b('Let Mina call').click(); await settle(p, 700); await b(/Now playing/).first().click().catch((e) => console.log('covered', e.message.slice(0, 200))); await settle(p, 900); console.log('both', await b('Decline').count(), await b('Stop the song').count()); await p.screenshot({ path: R.D + '/isl.png' })
  for (let i = 0; i < 6; i++) { await b(/^Notes/).click(); await p.waitForTimeout(80); const c = b('Close Notes'); if (await c.count()) await c.click({ force: true, timeout: 1500 }).catch(() => {}); await p.waitForTimeout(60) } await settle(p, 900); await p.mouse.move(1, 1); await settle(p, 900); await p.screenshot({ path: R.D + '/dock.png' })
  await p.done()
}
