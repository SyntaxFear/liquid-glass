module.exports = async ({ open, ok }) => {
  const on = process.env.ONLY || 'use'
  if (on === 'pics') { for (const o of JSON.parse(process.env.P)) { const p = await open('b/Forms', { wait: 2000, timeout: 90000, ...o }); if (o.act) { await p.locator('[data-poll-answer]').first().click(); await p.locator('input[inputmode=numeric]').first().click(); await p.keyboard.type('4242424242424241'); await p.keyboard.press('Tab'); await p.waitForTimeout(900) } await p.screenshot({ path: `${__dirname}/pic-b-${o.width}-${o.theme ?? 'light'}.png` }); await p.done() } return }
  for (const [w, touch] of [[1280, false], [390, true], [768, false]]) {
    const p = await open('b/Forms', { nogl: true, width: w, height: 900, touch }), L = () => p.evaluate(() => window.log ?? {}), hit = (l) => touch ? l.tap() : l.click()
    ok(w + ' width', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    // card
    const n = p.locator('input[inputmode=numeric]')
    await hit(p.locator('button[type=submit]')); await p.waitForTimeout(400); ok('asks for the card', await p.locator('text=Enter your card.').first().isVisible())
    await hit(n.first()); await p.keyboard.type('4242424242424242', { delay: 12 }); await p.keyboard.type('1234', { delay: 12 }); await p.keyboard.type('123', { delay: 12 }); await p.waitForTimeout(400)
    let l = await L(); ok('card whole', JSON.stringify(l.card.at(-1)) === '[{"number":"4242424242424242","expiry":"12/34","cvc":"123"},true]', JSON.stringify(l.card.at(-1)))
    ok('message gone', !(await p.locator('text=Enter your card.').first().isVisible()))
    for (let i = 0; i < 27; i++) await p.keyboard.press('Backspace'); await p.waitForTimeout(100); l = await L(); ok('emptied', JSON.stringify(l.card.at(-1)[0]) === '{"number":"","expiry":"","cvc":""}', JSON.stringify(l.card.at(-1)))
    await p.keyboard.type('378282246310005', { delay: 12 }); await p.keyboard.type('0120', { delay: 12 }); await p.waitForTimeout(300); ok('past said', await p.locator('text=This card has expired.').first().isVisible())
    await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); await p.keyboard.type('331234', { delay: 12 }); await p.waitForTimeout(300); l = await L(); ok('amex', l.card.at(-1)[1] === true, JSON.stringify(l.card.at(-1)))
    // duration by keys, wheel, drag
    const wh = p.locator('[data-wheel]'); await wh.nth(1).focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(500); l = await L(); ok('key 50', l.time?.at(-1) === 50 * 60000, JSON.stringify(l.time))
    await wh.nth(0).focus(); await p.keyboard.press('End'); await p.waitForTimeout(700); l = await L(); ok('End 4 h', l.time.at(-1) === 240 * 60000, JSON.stringify(l.time)); console.log(await wh.nth(0).ariaSnapshot(), await wh.nth(1).ariaSnapshot())
    if (!touch) { const b = await wh.nth(0).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + 80, { steps: 8 }); await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(1500); l = await L(); ok('dragged', l.time.at(-1) < 240 * 60000 && l.time.at(-1) >= 60 * 60000, JSON.stringify(l.time)) }
    await hit(p.locator('button[type=submit]')); await p.waitForTimeout(400); const out = JSON.parse(await p.locator('output').textContent() || '{}'); l = await L(); ok('sent', +out.length === l.time.at(-1) && out['card-cvc'] === '1234' && out.title === 'Bread', JSON.stringify(out))
    // xy
    const pad = p.locator('[data-xy-pad], input[type=range]').first().locator('xpath=ancestor::*[contains(@class,"touch-none")][1]'); let box = await pad.boundingBox(); ok('pad found', !!box)
    await pad.scrollIntoViewIfNeeded(); box = await pad.boundingBox()
    if (!touch) { await p.mouse.move(box.x + 13, box.y + 13); await p.mouse.down(); await p.mouse.move(box.x + box.width + 50, box.y + box.height + 50, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(200); l = await L(); ok('xy ends', JSON.stringify(l.commit.at(-1)) === '{"x":100,"y":0}' && JSON.stringify(l.xy[0]) === '{"x":0,"y":100}', JSON.stringify([l.commit, l.xy[0]])) }
    else { await p.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2); await p.waitForTimeout(200); l = await L(); ok('xy tapped', Math.abs(l.commit.at(-1).x - 50) < 2 && Math.abs(l.commit.at(-1).y - 50) < 2, JSON.stringify(l.commit)) }
    await p.locator('input[type=range]').first().focus(); const c0 = l.commit.length; for (let i = 0; i < 50; i++) await p.keyboard.press(['ArrowUp', 'ArrowLeft'][i % 2]); await p.waitForTimeout(100); l = await L(); ok('xy 50 keys', l.commit.length > c0, JSON.stringify(l.commit.at(-1))); console.log(await pad.ariaSnapshot())
    // poll
    await hit(p.locator('[data-poll-answer]').nth(1)); await p.waitForTimeout(600); l = await L(); ok('vote', l.vote.join() === 'b'); ok('shares', /33%|39%/.test(await p.locator('[data-poll-answer]').first().textContent()), await p.locator('[data-poll-answer]').allTextContents()); console.log((await p.locator('[role=status]').allTextContents()).filter(Boolean))
    for (let i = 0; i < 50; i++) await p.locator('[data-poll-answer]').nth(3 + (i % 3)).click({ position: { x: 60, y: 20 } }); await p.waitForTimeout(300); l = await L(); ok('days after 50', l.days.length === 50 && l.days.at(-1).join() === [...new Set(l.days.at(-1))].join(), JSON.stringify(l.days.at(-1)))
    const checked = await p.evaluate(() => [...document.querySelectorAll('[data-poll-answer]')].slice(3).map((a) => (a.querySelector('[data-poll-well]').getAttribute('aria-checked') ?? a.querySelector('input,button').checked) + '')); console.log(checked.join(), l.days.at(-1).join())
    await p.locator('input[type=radio],[role=radio]').first().focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await p.waitForTimeout(300); console.log('votes', (await L()).vote)
    await hit(p.locator('button[type=reset]')); await p.waitForTimeout(500); ok('reset card', (await n.first().inputValue()) === ''); await p.done()
  }
}
