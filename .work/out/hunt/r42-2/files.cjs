module.exports = async ({ open, ok, settle }) => {
  const S = (process.env.S ?? 'pic').split(','), D = __dirname
  const over = (p) => p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
  if (S.includes('pic')) for (const [w, h, theme, touch] of [[1280, 900, 'dark'], [390, 844, 'light', true]].filter(([w]) => !process.env.WD || w === +process.env.WD)) {
    const p = await open('files/Drive', { width: w, height: h, theme, touch, wait: 2500 }); const o = await over(p); ok(`no sideways ${w}`, o[0] <= o[1], o)
    await p.evaluate(() => scrollTo(0, 150)); await settle(p, 700); await p.screenshot({ path: `${D}/files-${w}.png` }); await p.evaluate(() => scrollTo(0, 0)); await settle(p, 500)
    await p.getByRole('button', { name: /Meeting notes/ }).first().click(); await settle(p, 1300); await p.screenshot({ path: `${D}/files-look-${w}.png` }); await p.keyboard.press('Escape'); await settle(p, 700)
    await p.getByRole('button', { name: 'Read' }).click(); await settle(p, 3000); await p.screenshot({ path: `${D}/files-pdf-${w}.png` }); await p.done() }
  if (S.includes('use')) {
    const p = await open('files/Drive', { width: 1100, height: 800, nogl: true, wait: 1500 })
    const out = () => p.textContent('[data-out]')
    const act = () => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('role') ?? ''} ${a.getAttribute('aria-label') ?? a.textContent.slice(0, 40)}` })
    await p.getByRole('button', { name: /Meeting notes/ }).first().click(); await settle(p, 900)
    const pre = p.getByRole('region', { name: 'Meeting notes.txt' }); await pre.evaluate((e) => { e.scrollTop = 900; e.dataset.mine = '1' }); await settle(p, 3500)
    ok('text stays scrolled while the list is polled', await pre.evaluate((e) => e.scrollTop === 900 && e.dataset.mine === '1'), await out())
    await p.keyboard.press('ArrowRight'); await settle(p, 400); console.log(await p.getByRole('dialog').getAttribute('aria-labelledby'), await act(), await out())
    await p.getByRole('dialog').getByRole('button', { name: /^Download costs/ }).click(); await settle(p, 700); await p.keyboard.press('ArrowLeft'); await settle(p, 300); console.log('while: ', (await p.getByRole('dialog').ariaSnapshot()).split('\n').slice(0, 14).join('\n')); await settle(p, 2500); console.log('after: ', await out(), (await p.getByRole('dialog').ariaSnapshot()).split('\n').slice(0, 12).join('\n'))
    // delete what is looked at
    await p.getByRole('button', { name: 'Delete Meeting notes.txt' }).click(); await settle(p, 900); console.log('deleted', await act(), await out(), (await p.getByRole('dialog').first().innerText()).slice(0, 200))
    await p.keyboard.press('Escape'); await settle(p, 700); console.log('shut', await act(), await out())
    await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 1500); ok('undone', await p.getByRole('button', { name: /Meeting notes/ }).count() > 0)
    // search, quick look of a filtered list, downloads in the list
    await p.getByRole('textbox', { name: 'Search' }).fill('co'); await settle(p, 300); await p.getByRole('button', { name: /^Contract/ }).focus(); await p.keyboard.press(' '); await settle(p, 900); console.log(await act(), await out()); await p.keyboard.press('ArrowRight'); await settle(p, 300); await p.keyboard.press(' '); await settle(p, 700); console.log('space', await act(), await out())
    await p.getByRole('textbox', { name: 'Search' }).fill(''); await settle(p, 200)
    await p.getByRole('button', { name: 'Download Harbour at dawn.svg' }).click(); await p.getByRole('button', { name: 'Download costs.csv' }).click(); await settle(p, 500); console.log(await p.getByRole('progressbar').count(), 'bars'); await settle(p, 3200); console.log(await out()); ok('both', /got 1/.test(await out()) && /got 4/.test(await out()))
    // pdf
    await p.getByRole('button', { name: 'Read' }).click(); await settle(p, 2500); console.log(await act()); const r = p.getByRole('region', { name: 'Contract 2027.pdf' }); console.log(await r.count()); await r.hover(); await p.mouse.wheel(0, 900); await settle(p, 900); console.log(await out()); console.log((await p.getByRole('dialog').ariaSnapshot()).split('\n').filter((l) => /button|textbox|spin|toolbar/.test(l)).join('\n')); await p.keyboard.press('Control+f'); await settle(p, 500); console.log(await act()); await r.focus(); await p.keyboard.press('Control+f'); await settle(p, 700); console.log(await act()); await p.keyboard.type('harbour'); await settle(p, 900); await p.keyboard.press('Enter'); await settle(p, 900); console.log(await out()); await p.keyboard.press('Escape'); await settle(p, 500); ok('dialog still there after closing the search', await p.getByRole('dialog').count() === 1, await act()); await p.keyboard.press('Escape'); await settle(p, 900); console.log(await p.getByRole('dialog').count(), await act()); await p.done()
  }
}
