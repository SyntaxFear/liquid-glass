module.exports = async ({ open, ok, settle }) => {
  const S = (process.env.S ?? 'pic').split(','), D = __dirname
  if (S.includes('pic')) for (const [w, h, theme, touch] of [[1280, 900, 'light'], [390, 844, 'dark', true], [768, 900, 'dark'], [390, 844, 'light', true]]) { const p = await open('one/Budget', { width: w, height: h, theme, touch, wait: 2500 }); const o = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]); ok(`no sideways ${w}`, o[0] <= o[1], o); await p.screenshot({ path: `${D}/one-${w}-${theme}.png` }); await p.done() }
  if (S.includes('use')) {
    const p = await open('one/Budget', { width: 1100, height: 900, nogl: true })
    const out = () => p.textContent('[data-out]')
    // confetti: ten rounds
    for (let i = 0; i < 12; i++) await p.getByRole('button', { name: /Reviewed|Closed/ }).click()
    await settle(p, 7000); ok('confetti ends twice', (await out()).startsWith('2 '), await out())
    ok('no canvas left', (await p.evaluate(() => document.querySelectorAll('body > canvas, body > div:not(#root)').length)) === 0)
    // dock
    const dock = p.getByRole('toolbar', { name: 'Apps' }); console.log(await dock.ariaSnapshot())
    await dock.getByRole('button', { name: /Notes/ }).click(); await settle(p, 900); ok('notes', / notes /.test(await out()), await out()); console.log(await dock.ariaSnapshot())
    for (let i = 0; i < 50; i++) await dock.getByRole('button').nth(i % 3).click({ force: true, noWaitAfter: true })
    await settle(p, 900); await dock.getByRole('button', { name: /Calendar/ }).focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); ok('off does nothing', !/ off /.test(await out()), await out()); await p.keyboard.press('ArrowRight'); console.log(await p.evaluate(() => document.activeElement.outerHTML.slice(0, 120))); await p.keyboard.press('Enter'); await settle(p, 200); ok('help goes', p.url().endsWith('#help'), p.url())
    // tree
    const t = p.getByRole('treegrid', { name: 'Budget' }); await t.getByRole('row', { name: /Marketing/ }).first().focus().catch((e) => console.log(String(e).slice(0, 200)))
    const at = () => p.evaluate(() => document.activeElement.textContent.slice(0, 40) + '|' + document.activeElement.getAttribute('aria-expanded'))
    console.log(await at()); for (const k of ['ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft', 'ArrowLeft', 'End', 'Enter', 'ArrowRight', ' ', 'Home', 'p', 'e']) { await p.keyboard.press(k); await settle(p, 260); console.log(k, await at(), await out()) }
    await t.getByRole('checkbox').first().click(); console.log(await out()); await t.getByRole('checkbox').first().click(); console.log(await out())
    const n0 = await t.getByRole('row').count(); for (let i = 0; i < 50; i++) await t.getByRole('row', { name: /Offices/ }).first().locator('[role=rowheader],[role=gridcell]').first().click({ position: { x: 80, y: 20 } }); await settle(p, 700); console.log('rows', n0, await t.getByRole('row').count())
    console.log((await t.ariaSnapshot()).split('\n').slice(0, 16).join('\n')); await p.done()
  }
}
