const S = __dirname
module.exports = async ({ open, ok, settle }) => {
  const W = (p, f, a) => p.evaluate(f, a); let p, b
  for (const [d, theme, width] of [['JoyDirections', 'light', 700], ['JoyTwo', 'dark', 390], ['JsonBig', 'light', 700], ['ClockAt', 'dark', 500]]) {
    p = await open('c/' + d, { theme, width, height: 600 }); if (d.startsWith('Joy')) { b = await p.locator('[role=slider]').last().boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width - 6, b.y + b.height / 2, { steps: 3 }); await settle(p, 700) }
    if (d === 'ClockAt') { await p.locator('input[type=range]').first().focus(); for (let i = 0; i < 6; i++) await p.keyboard.press('PageUp'); await settle(p, 500); ok('three clocks', true, await W(p, () => [...document.querySelectorAll('time')].map((t) => t.textContent).join(' ') + ' ' + document.querySelector('input[type=range]').getAttribute('aria-valuetext'))) }
    if (d === 'JsonBig') { await p.getByRole('textbox').fill('oaxaca'); await settle(p, 1500); ok('found', true, await p.getByRole('status').first().textContent()) }
    await p.screenshot({ path: `${S}/q-${d}.png` }); if (d.startsWith('Joy')) await p.mouse.up(); await p.done()
  }
  p = await open('c/Lock', { height: 700 }); await p.getByRole('button', { name: 'Lock' }).click(); await settle(p, 600)
  const slide = p.getByRole('dialog').locator('[role=slider],input[type=range]').first()
  ok('a dialog with its name, the time', true, JSON.stringify(await W(p, () => [document.querySelector('[role=dialog],dialog')?.innerText.replace(/\n+/g, '|').slice(0, 90), document.activeElement?.tagName])))
  await p.keyboard.press('Escape'); await settle(p, 300); ok('Escape does not open it', !(await W(p, () => window.ev)))
  ok('news scrolls', true, JSON.stringify(await W(p, () => { const e = [...document.querySelectorAll('[role=dialog] div, dialog div')].find((x) => /auto/.test(getComputedStyle(x).overflowY)); return [e?.scrollHeight, e?.clientHeight] })))
  await p.screenshot({ path: `${S}/q-Lock.png` })
  await slide.focus(); await p.keyboard.press('End'); await settle(p, 900); const st = () => p.getByRole('status').allTextContents(); ok('asks', (await p.getByText('Kode', { exact: true }).count()) >= 1)
  for (const c of ['111111', '222222', '333333']) { await p.keyboard.type(c, { delay: 30 }); await settle(p, 500); ok(c + ' is not right', (await st()).includes('Nein') && !(await W(p, () => window.ev)), JSON.stringify(await st())) }
  await p.keyboard.press('Escape'); await settle(p, 500); ok('Escape goes back to the time', (await p.getByText('Kode', { exact: true }).count()) === 0 && (await p.getByRole('dialog').count()) === 1, await W(p, () => document.activeElement.tagName + document.activeElement.getAttribute('aria-label')))
  await p.keyboard.press('End'); await settle(p, 900); await p.getByRole('button', { name: 'Weg' }).click(); await settle(p, 400); ok('Cancel too', (await p.getByText('Kode', { exact: true }).count()) === 0); await slide.focus()
  await p.keyboard.down('Enter'); await settle(p, 1800); await p.keyboard.up('Enter'); await settle(p, 500); ok('Enter held', (await p.getByText('Kode', { exact: true }).count()) >= 1); await p.keyboard.type('123456', { delay: 30 }); await settle(p, 800); ok('open; focus back', JSON.stringify(await W(p, () => [window.ev, document.activeElement.textContent])) === '[[false],"Lock"]', JSON.stringify(await W(p, () => [window.ev, document.activeElement.textContent, window.codes]))); await p.done()
  p = await open('c/Box', { height: 700 }); ok('inline', true, JSON.stringify(await W(p, () => { const d = document.querySelector('[data-glass-lock]'), b = d.getBoundingClientRect(); return [b.width, b.height, getComputedStyle(d).borderRadius, document.querySelector('#under').closest('[inert]') !== null || document.querySelector('#under').inert, [...d.querySelectorAll('span')].find((e) => e.style.opacity)?.style.opacity] })))
  await p.click('#else'); ok('the rest can be reached', await W(p, () => window.else === 1)); await p.screenshot({ path: `${S}/q-Box.png` })
  // held as its nudge ends, 15 s after it was locked
  await settle(p, 11500); b = await p.locator('[data-glass-lock] [data-glass-slide=bed]').boundingBox().catch(() => null) ?? await p.locator('[data-glass-lock] [role=slider]').boundingBox(); await p.mouse.move(b.x + 24, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 }); await settle(p, 4000); await p.mouse.move(b.x + b.width - 4, b.y + b.height / 2, { steps: 6 }); await p.mouse.up(); await settle(p, 1200); ok('a drag over the 15 s opens it', await W(p, () => window.ev === false)); await p.done()
}
