module.exports = async ({ open, ok, settle }) => {
  const S = (process.env.S ?? 'pic').split(','), D = __dirname
  const over = (p) => p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
  if (S.includes('pic')) for (const [w, h, theme, touch] of [[1280, 1300, 'light'], [390, 844, 'dark', true]].filter(([w]) => !process.env.WD || w === +process.env.WD)) { const p = await open('money/House', { width: w, height: h, theme, touch, wait: 3500 }); const o = await over(p); ok(`no sideways ${w}`, o[0] <= o[1], o); await p.screenshot({ path: `${D}/money-${w}-${theme}.png`, fullPage: true }); await p.done() }
  if (S.includes('use')) {
    const p = await open('money/House', { width: 1100, height: 1000, nogl: true, wait: 1800 })
    const out = async () => JSON.parse(await p.textContent('[data-out]'))
    const s = p.getByRole('slider', { name: 'Where the money goes' })
    console.log(await s.count(), await s.getAttribute('aria-valuetext'))
    await s.focus(); const seen = []; for (let i = 0; i < 16; i++) { await p.keyboard.press('ArrowRight'); await settle(p, 60); seen.push(await s.getAttribute('aria-valuetext')) } console.log(seen.join(' | ')); console.log(await out())
    // new numbers while it is read
    await p.getByRole('tab', { name: 'Quarter' }).or(p.getByRole('radio', { name: 'Quarter' })).first().click(); await settle(p, 1300); ok('error', await p.getByText('Could not load').isVisible()); await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 2200); console.log(await out(), await s.getAttribute('aria-valuetext'))
    await s.hover({ position: { x: 300, y: 120 } }); await settle(p, 500); console.log('hover', await out())
    await p.getByRole('tab', { name: 'Year' }).or(p.getByRole('radio', { name: 'Year' })).first().click(); await settle(p, 1800); ok('empty', await p.getByText('No books for this year yet').isVisible()); console.log(await out())
    await p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first().click(); await settle(p, 2200); console.log(await out(), await p.locator('svg path[data-mark]').count())
    // calculator
    await p.getByRole('button', { name: 'Sum' }).click(); await settle(p, 500); await p.keyboard.type('/4+10%'); await p.keyboard.press('Enter'); await settle(p, 200); console.log(await out()); await p.keyboard.press('Escape'); await settle(p, 500); console.log(await p.evaluate(() => document.activeElement.textContent.slice(0, 30)))
    await p.getByRole('button', { name: 'Sum' }).click(); await settle(p, 500); console.log(await p.getByRole('dialog').innerText()); await p.keyboard.press('Escape'); await settle(p, 400)
    // stopwatch
    const g = p.getByRole('group', { name: 'Time on the books' }); await g.getByRole('button', { name: 'Start' }).click(); await settle(p, 2300); await g.getByRole('button', { name: 'Stop' }).click(); await settle(p, 400); console.log(await out(), await g.innerText()); await g.getByRole('button', { name: 'Reset' }).click(); await settle(p, 500); console.log(await out(), await g.innerText())
    // people
    await p.getByRole('button', { name: /Add under/ }).click(); await settle(p, 600); await p.getByRole('textbox', { name: 'Name' }).fill('Zed Moor'); await p.keyboard.press('Enter'); await settle(p, 1500)
    console.log(await out()); console.log(await p.getByRole('tree').ariaSnapshot()); console.log(await p.evaluate(() => document.activeElement.textContent.slice(0, 40)))
    const lens = () => p.evaluate(() => [...document.querySelectorAll('[data-card]')].map((c) => { const r = c.getBoundingClientRect(); return [c.dataset.card, Math.round(r.x), Math.round(r.y), Math.round(r.width)].join(' ') }).join(' | ')); console.log(await lens())
    await p.getByRole('button', { name: 'Remove' }).click(); await settle(p, 900); console.log(await out(), await lens())
    await p.done()
  }
}
