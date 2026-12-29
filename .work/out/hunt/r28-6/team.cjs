const D = __dirname, on = (c) => !process.env.ONLY || process.env.ONLY.split(',').includes(c)
module.exports = async ({ open, ok, settle }) => {
  const active = (p) => p.evaluate(() => { const e = document.activeElement; return `${e.tagName} ${e.getAttribute('aria-label') ?? ''} ${(e.innerText ?? '').slice(0, 50).replace(/\n/g, ' ')}` })
  if (on('look')) for (const [theme, width] of [['light', 1280], ['dark', 390]]) {
    const p = await open('team/Team', { theme, width, height: 1000, touch: width < 500, wait: 3500 })
    await p.screenshot({ path: `${D}/team-${theme}.png`, fullPage: false }); if (width < 500) { await p.evaluate(() => scrollTo(0, 900)); await settle(p, 1500); await p.screenshot({ path: `${D}/team-${theme}2.png` }) }
    ok(`no wider ${width}`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
  }
  if (on('mouse')) {
    const p = await open('team/Team', { nogl: true, width: 1280, height: 900 })
    for (const [name, i] of [['Priya Raman', 1], ['Mina Sato', 2]]) {
      await p.locator('[data-slot=leaderboard] button', { hasText: name }).first().click(); await settle(p, 500)
      ok('dialog ' + name, await p.getByRole('dialog').innerText().then((t) => t.includes(name)))
      if (i === 2) await p.getByRole('button', { name: /increase|more|plus/i }).first().click().catch(() => {})
      await p.getByRole('button', { name: 'Give', exact: true }).click(); await settle(p, 1400)
      ok('focus back on ' + name, (await active(p)).includes(name), await active(p))
      ok(`${i} new`, await p.getByRole('button', { name: `${i} new` }).isVisible())
    }
    console.log(await p.locator('[data-slot=leaderboard]').innerText().then((t) => t.replace(/\n/g, '|')))
    await p.getByRole('button', { name: '2 new' }).click(); await settle(p, 500)
    ok('newest has the focus', (await active(p)).startsWith('ARTICLE'), await active(p))
    await p.getByRole('button', { name: '2 others' }).click(); await settle(p, 500); console.log(await p.locator('[data-slot=activity-feed]').innerText().then((t) => t.replace(/\n/g, '|')))
    await p.getByRole('button', { name: 'Load more' }).click(); await settle(p, 900); ok('older', (await p.locator('[data-glass-activity]').count()) === 7, await p.locator('[data-glass-activity]').count()); console.log('after more:', await active(p))
    await p.getByRole('radio', { name: 'This year' }).click(); await settle(p, 900); await p.getByRole('radio', { name: 'Porto' }).click(); await settle(p, 900)
    console.log(await p.locator('[data-slot=leaderboard]').innerText().then((t) => t.replace(/\n/g, '|'))); console.log(await p.locator('[data-slot=weather-card]').innerText().then((t) => t.replace(/\n/g, '|')).catch(() => 'slot?'))
    await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 800); await p.getByRole('button', { name: 'Boats' }).last().click(); await settle(p, 600); console.log('apps', await p.evaluate(() => window.said), await active(p))
    await p.getByRole('button', { name: /switch to dark/i }).click(); await settle(p, 400); ok('dark', await p.evaluate(() => document.documentElement.dataset.theme) === 'dark')
    await p.reload(); await settle(p, 900); console.log('after reload', await p.evaluate(() => document.documentElement.dataset.theme)); await p.done()
  }
  if (on('step')) {
    const p = await open('team/Team', { nogl: true, width: 1280, height: 900 }); await p.locator('[data-slot=leaderboard] button', { hasText: 'Priya' }).first().focus(); await p.keyboard.press('Enter'); await settle(p, 600); await p.evaluate(() => document.addEventListener('focusin', (e) => console.log('F ' + e.target.innerText?.slice(0, 20) + new Error().stack.split('\n').slice(2, 9).map((l) => l.trim().slice(0, 70)).join(' < ')), true)); p.on('console', (m) => m.text().startsWith('F ') && console.log(m.text())); await p.getByRole('button', { name: 'Give', exact: true }).focus(); await p.keyboard.press('Enter'); await settle(p, 1500); ok('focus on Priya', (await active(p)).includes('Priya'), await active(p)); await p.done()
  }
  if (on('bar')) for (const width of [1280, 390]) {
    const p = await open('team/Team', { width, height: 700, touch: width < 500, wait: 2500 })
    await p.getByRole('button', { name: 'Load more' }).click(); await settle(p, 1200)
    await p.evaluate(() => { document.querySelector('main').style.paddingBottom = '900px'; scrollTo(0, document.querySelector('[data-slot=activity-feed]').getBoundingClientRect().top + scrollY + 60) }); await settle(p, 600)
    await p.getByRole('button', { name: 'Give points' }).click(); await settle(p, 900); await p.getByRole('button', { name: 'Give', exact: true }).click(); await settle(p, 2500)
    const at = await p.evaluate(() => { const b = [...document.querySelectorAll('[data-slot=activity-feed] button')].find((x) => /1 new/.test(x.innerText)), r = b.getBoundingClientRect(), top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { y: Math.round(r.y), h: Math.round(r.height), hit: b.contains(top), over: top?.closest('[data-slot]')?.dataset.slot ?? top?.outerHTML.slice(0, 120), scroll: scrollY } })
    ok(`the new ones can be pressed ${width}`, at.hit, JSON.stringify(at)); await p.screenshot({ path: `${D}/team-bar${width}.png` }); await p.done()
  }
  if (on('apps')) {
    let p = await open('team/Team', { nogl: true, width: 1280, height: 900 })
    await p.getByRole('button', { name: 'Apps' }).focus(); await p.keyboard.press('Enter'); await settle(p, 700); ok('at the open app', (await active(p)).includes('Crew'), await active(p))
    await p.keyboard.press('ArrowDown'); ok('down to Mail', (await active(p)).includes('Mail'), await active(p)); await p.keyboard.press('ArrowUp'); await p.keyboard.press('End'); await p.keyboard.press('Tab'); ok('All apps', (await active(p)).includes('All apps'), await active(p)); await p.keyboard.press('Escape'); await settle(p, 500); ok('back', (await active(p)).startsWith('BUTTON Apps'), await active(p))
    await p.keyboard.press('Enter'); await settle(p, 700); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 600); ok('Boats, back on the button', (await active(p)).startsWith('BUTTON Apps') && (await p.evaluate(() => window.said)).join() === 'boats', await active(p))
    await p.keyboard.press('Enter'); await settle(p, 100); await p.keyboard.press('Escape'); await settle(p, 50); await p.keyboard.press('Enter'); await settle(p, 800); ok('turned round: open', await p.getByRole('dialog', { name: 'Apps' }).isVisible()); ok('Boats marked', (await p.locator('[data-glass-app][aria-current]').innerText()).includes('Boats'))
    await p.getByRole('radio', { name: 'This year' }).click({ force: true }).catch(() => {}); await settle(p, 600); console.log('open after outside press', await p.getByRole('dialog', { name: 'Apps' }).count()); await p.done()
    p = await open('team/Team', { nogl: true, width: 390, height: 844, touch: true, dir: 'rtl', lang: 'ar', locale: 'ar' }); await p.getByRole('button', { name: 'Apps' }).tap(); await settle(p, 800); ok('in the window, right to left', await p.getByRole('dialog', { name: 'Apps' }).evaluate((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth })); await p.screenshot({ path: `${D}/team-rtl.png` }); await p.keyboard.press('Escape'); await settle(p, 600); await p.evaluate(() => scrollTo(0, 850)); await settle(p, 500); await p.screenshot({ path: `${D}/team-rtl2.png` }); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
  }
  if (on('turn')) {
    let p = await open('team/Team', { width: 1280, height: 900, wait: 3000 }); await p.getByRole('button', { name: 'Apps' }).click(); await settle(p, 1500); await p.evaluate(() => { const b = document.querySelector('button:has([data-glass-theme-sign])'); b.click() }); await settle(p, 2500); await p.screenshot({ path: `${D}/team-turned.png` }); await p.done()
  }
  if (on('keys')) {
    const p = await open('team/Team', { nogl: true, width: 1280, height: 900 }), seen = []
    for (let i = 0; i < 34; i++) { await p.keyboard.press('Tab'); seen.push(await active(p)) } console.log(seen.join(' / ')); await p.done()
  }
  if (on('finger')) {
    const p = await open('team/Team', { nogl: true, width: 390, height: 844, touch: true })
    await p.getByRole('button', { name: 'Apps' }).tap(); await settle(p, 800); await p.screenshot({ path: `${D}/team-apps.png` }); await p.getByRole('button', { name: 'All apps' }).tap(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 500)
    await p.locator('[data-slot=leaderboard] button', { hasText: 'Jonas' }).first().tap(); await settle(p, 700); await p.getByRole('button', { name: 'Give', exact: true }).tap(); await settle(p, 1500)
    ok('1 new', (await p.getByRole('button', { name: '1 new' }).count()) === 1); await p.getByRole('button', { name: '1 new' }).tap(); await settle(p, 500); await p.screenshot({ path: `${D}/team-feed.png` }); await p.done()
  }
}
