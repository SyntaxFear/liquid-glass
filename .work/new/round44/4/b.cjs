const { J, slow, pics } = require('./lib.js')
module.exports = async (x) => { const { open, ok, settle } = x
  // follow
  for (const s of ['Raf', 'Transition', 'Deferred', 'Late']) { const p = await open('a/Fol' + s, { nogl: true }); await slow(p, 6); const b = p.locator('[aria-pressed]'); 
    const st = () => p.evaluate(() => ({ on: window.on, told: window.fol, aria: document.querySelector('[aria-pressed]').ariaPressed, text: [...document.querySelector('[aria-pressed]').querySelectorAll('span.absolute')].map((e) => e.innerText).join('|') }))
    for (let n = 1; n <= 3; n++) { const was = (await st()).on; const bx = await b.boundingBox(); for (let i = 0; i < n; i++) { await p.mouse.click(bx.x + 20, bx.y + 15); await settle(p, 40) } await settle(p, 900); const e = await st(); ok(`${s}: ${n} quick presses`, e.on === (n % 2 ? !was : was) && e.aria === String(e.on), J(e)) }
    await p.mouse.move(600, 600); await settle(p, 700); const e = await st(); ok(`${s}: word at rest`, e.on ? /Following/.test(e.text.replace(/\s/g, '')) : /Follow$/.test(e.text.replace(/\s/g, '')), J(e)); await p.done() }
  { const p = await open('a/FolSends', { nogl: true }); await slow(p, 4); const b = p.locator('[aria-pressed]'); const on = () => b.getAttribute('aria-pressed')
    await b.click(); await settle(p, 100); await b.click(); await settle(p, 100); await b.click(); await settle(p, 100)
    await p.evaluate(() => window.answers[3](true)); await settle(p, 50); await p.evaluate(() => window.answers[1](true)); await settle(p, 50); await p.evaluate(() => window.answers[2](true)); await settle(p, 500); ok('out of order: on', await on() === 'true', J(await p.evaluate(() => window.fol)))
    await b.click(); await settle(p, 1000); await p.evaluate(() => window.answers[4](false)); await settle(p, 60); await p.evaluate(() => window.mount(false)); await settle(p, 300); await p.evaluate(() => window.mount(true)); await settle(p, 300); await b.click(); await p.evaluate(() => window.answers[5](false)); await settle(p, 800); ok('refused: off', await on() === 'false'); ok('says so', /Not saved/.test(await p.locator('[role=status]').textContent())); await p.done() }
  { const p = await open('a/FolLate', { nogl: true, reduced: true }); await slow(p, 6); await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await settle(p, 40); await p.keyboard.press('Space'); await settle(p, 40); await p.keyboard.press('Enter'); await settle(p, 900); ok('keys x3', await p.locator('[aria-pressed]').getAttribute('aria-pressed') === 'true', J(await p.evaluate(() => window.fol))); await p.done() }

}
