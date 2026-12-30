// Under a parent that draws anew ten times a second: what is under way goes on; and round 32's repairs in other uses.
module.exports = async ({ open, ok }) => {
  let p = await open('more/Race', { nogl: true, height: 900 })
  const race = await p.evaluate(async () => { setV(1); const o = []; const el = document.querySelector('[data-glass-leader=p6]'); for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 60)); o.push([Math.round(el.getBoundingClientRect().y), Math.round(document.querySelector('[data-storage-part]')?.getBoundingClientRect().width ?? 0), document.getAnimations().filter((a) => a.effect?.target?.dataset?.glassLeader).length].join('/')) } return o })
  const ys = race.map((r) => +r.split('/')[0]); ok('leaderboard: travels on under a busy parent', ys.every((y, i) => !i || y <= ys[i - 1]) && race.at(-1).endsWith('/0'), race.join(' '))
  await p.evaluate(() => setV(0)); await p.waitForTimeout(80); await p.evaluate(() => setOn(false)); await p.waitForTimeout(800); ok('gone half way', !p.errs.length); await p.done()

  p = await open('more/Failing', { nogl: true })
  for (const k of ['throws', 'rejects', 'soon', 'page', 'again']) for (const by of ['mouse', 'keys', 'unfelt']) {
    const b = p.locator(`[data-k=${k}]`), r = await b.boundingBox()
    if (by === 'mouse') { await p.mouse.move(r.x + 20, r.y + 10); await p.mouse.down(); await p.waitForTimeout(450); await p.mouse.up() }
    else if (by === 'keys') { await b.focus(); await p.keyboard.down('Space'); await p.waitForTimeout(450); await p.keyboard.up('Space') }
    else { await b.evaluate((e) => e.click()); await p.waitForTimeout(500); await b.evaluate((e) => e.click()) }
    await p.waitForTimeout(1200)
    const s = await b.evaluate((e) => { const f = e.querySelector('[data-hold=fill]'), i = e.querySelector('[data-hold=ink]'); return { fill: getComputedStyle(f).display, op: getComputedStyle(f).opacity, vis: getComputedStyle(i).visibility, clip: getComputedStyle(i).clipPath, st: e.dataset.state, an: e.getAnimations({ subtree: true }).length, inl: [f.style.cssText, i.style.cssText].join() } })
    ok(`hold ${k} ${by}: back as it was`, s.st === 'idle' && s.vis === 'visible' && s.clip === 'none' && !s.an, JSON.stringify(s))
  }
  await p.done()

  p = await open('more/Wall', { nogl: true, width: 900 })
  const cols = () => p.evaluate(() => [...document.querySelectorAll('[data-i]')].map((e) => [e.dataset.i, Math.round(e.getBoundingClientRect().x), Math.round(e.getBoundingClientRect().y), Math.round(e.getBoundingClientRect().height)]))
  const over = (c) => c.some((a, i) => c.some((b, j) => i < j && a[1] === b[1] && a[2] < b[2] + b[3] && b[2] < a[2] + a[3]))
  const moved = (a, b) => a.filter(([i, x]) => b.find((o) => o[0] === i)[1] !== x).length
  let a = await cols(); const g = await p.locator('[data-i="2"]').boundingBox()
  await p.mouse.move(g.x + 50, g.y + 20); await p.evaluate(() => add()); await p.waitForTimeout(200); let b = await cols(); ok('masonry: under a resting pointer all stay', moved(a, b) === 0 && !over(b), `${moved(a, b)}`)
  a = b; await p.locator('#add').focus(); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); await p.evaluate(() => add()); await p.waitForTimeout(200); b = await cols(); ok('masonry: with the focus in it by the keys all stay', moved(a, b) === 0 && !over(b), `${moved(a, b)}`)
  await p.mouse.move(5, 5); await p.locator('#add').focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(200); b = await cols(); ok('masonry: from outside it is laid anew', !over(b) && Math.min(...b.map((x) => x[2])) === b[0][2])
  await p.done()

  p = await open('more/notification_held', { nogl: true, height: 900 }); await p.evaluate(() => churn(100))
  await p.click('button:has-text("1 more")'); await p.waitForTimeout(400); ok('news: unfolded under a busy parent', (await p.locator('[data-glass-notification]:not([inert])').count()) === 5)
  await p.locator('[data-glass-notification="2"]').hover(); await p.locator('[data-glass-notification="2"] [data-glass-item-more]').click(); await p.waitForTimeout(600); await p.locator('[role=menuitem]').first().click(); await p.waitForTimeout(1200)
  const st = () => p.evaluate(() => ({ rows: [...document.querySelectorAll('[data-glass-notification]')].map((e) => e.dataset.glassNotification + (e.inert ? 'x' + Math.round(e.getBoundingClientRect().height) : '')).join(), groups: [...document.querySelectorAll('[data-glass-notification-group]')].map((e) => e.dataset.glassNotificationGroup + (e.inert ? 'x' + Math.round(e.getBoundingClientRect().height) : '')).join(), focus: document.activeElement.outerHTML.slice(0, 90), more: !!document.querySelector('[aria-expanded]') }))
  const s1 = await st(); await p.click('[aria-label="Clear Mail"]'); await p.waitForTimeout(1000); const s2 = await st(); await p.evaluate(() => churn(0)); await p.waitForTimeout(600); const s3 = await st(); console.log('news', JSON.stringify([s1, s2, s3]))
  ok('news: what is cleared is gone, under a busy parent too', s2.groups === 'Calendar', s2.groups); await p.done()

  p = await open('more/month_picker', { nogl: true }); await p.evaluate(() => churn(100)); await p.click('[data-month-field] button'); await p.waitForTimeout(700); await p.click('[aria-label=Next]'); await p.waitForTimeout(500); await p.locator('[role=gridcell]:has-text("Mar")').last().focus(); await p.waitForTimeout(500)
  ok('month: focus and year stay under a busy parent', await p.evaluate(() => document.activeElement?.textContent === 'Mar')); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await p.waitForTimeout(700); ok('month chosen once', (await p.evaluate(() => P.calls.filter((x) => x.startsWith('month ')).join())) === 'month "2027-04"', (await p.evaluate(() => P.calls.join()))); await p.done()

  p = await open('more/share_sheet', { nogl: true }); await p.evaluate(() => { churn(100); window.answer = () => new Promise((y) => setTimeout(y, 900)) }); await p.click('button:has-text("Share")'); await p.waitForTimeout(900); await p.locator('[data-share-target]').nth(1).click(); await p.waitForTimeout(500)
  ok('share: busy', await p.locator('[aria-busy=true]').count() === 1); await p.waitForTimeout(1500); ok('share: shut once done, focus back', (await p.locator('[role=dialog]').count()) === 0 && (await p.evaluate(() => P.calls.join())) === 'open true,send "Kwame Osei",open false' && (await p.evaluate(() => document.activeElement.textContent)) === 'Share', await p.evaluate(() => P.calls.join() + document.activeElement.textContent)); await p.done()

  p = await open('more/like_button', { nogl: true }); await p.evaluate(() => { churn(100); window.answer = () => new Promise((y) => setTimeout(y, 300)) }); await p.locator('[data-copy] button').first().dblclick(); await p.waitForTimeout(100); await p.locator('[data-copy] button').first().click(); await p.waitForTimeout(900); ok('like: three quick presses', (await p.locator('[data-copy] button').first().getAttribute('aria-pressed')) === 'true' && /1,284/.test(await p.locator('[data-copy] button').first().textContent())); await p.done()

  p = await open('more/tilt_card', { nogl: true }); await p.evaluate(() => churn(100)); const t = await p.locator('[data-tilt-card]').boundingBox(); await p.mouse.move(t.x + 20, t.y + 20); await p.waitForTimeout(700); const l1 = await p.locator('[data-tilt-card]').getAttribute('style'); await p.waitForTimeout(500); const l2 = await p.locator('[data-tilt-card]').getAttribute('style'); ok('tilt: leans on under a busy parent', /rotate/.test(l1) && l1 === l2); await p.evaluate(() => dispatchEvent(new Event('blur'))); await p.waitForTimeout(900); ok('tilt: flat as the window goes', !/perspective/.test(await p.locator('[data-tilt-card]').getAttribute('style'))); await p.done()

  p = await open('more/call_controls', { nogl: true }); await p.evaluate(() => churn(100)); await p.hover('[aria-label=Mute]'); await p.waitForTimeout(1200); ok('call: the name stands under a busy parent', (await p.locator('[role=tooltip]').count()) === 1); const said = await p.evaluate(async () => { const o = []; for (let i = 0; i < 40; i++) { const x = document.querySelector('[role=timer]').textContent; if (x !== o.at(-1)) o.push(x); await new Promise((r) => setTimeout(r, 100)) } return o }); ok('call: no second is left out', said.map((x) => +x.split(':')[1]).every((x, i, all) => !i || (all[i - 1] + 1) % 60 === x), said.join()); await p.done()

  p = await open('more/org_chart', { nogl: true }); await p.evaluate(() => churn(100)); await p.locator('[data-card=mateo] [class*=-bottom-5]').click(); await p.waitForTimeout(1000); ok('org: folded under a busy parent', !(await p.locator('[data-card=k1]').isVisible())); await p.locator('[data-card=mateo] [class*=-bottom-5]').click(); await p.waitForTimeout(1200); ok('org: opened, nobody left aside', await p.evaluate(() => [...document.querySelectorAll('[data-card]')].length === 5 && [...document.querySelectorAll('[data-card]')].every((e) => !e.style.transform)))
  await p.done()
}
