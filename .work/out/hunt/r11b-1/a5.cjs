// Time fields: on arrival, after a change of language, after steps, reset
module.exports = async ({ open }) => {
  for (const [at, lang] of [['', 'en'], ['', 'tr'], ['odd', 'en'], ['late', 'en'], ['refuse', 'en'], ['ro', 'en']]) {
    const p = await open('Times', { nogl: true, at: at || 'x', lang, height: 1500 }); const L = () => p.evaluate(() => { const l = window.log ?? []; window.log = []; return l.join(' ') + ' || form ' + [...new FormData(document.querySelector('form'))].map((x) => x[1]).join(' ') })
    console.log(`TIMES ${at || 'plain'} ${lang}\n  arrive`, await L())
    await p.evaluate((l) => { document.documentElement.lang = l }, lang === 'en' ? 'tr' : 'en'); await p.waitForTimeout(500); console.log('  lang  ', await L())
    // a step in every hour field
    for (const n of [0, 1, 2, 3]) { const h = p.locator('form > *').nth(n).locator('[role=spinbutton]'); const hour = n === 0 || n === 3 ? 0 : 3; await h.nth(hour).focus(); await p.keyboard.press('ArrowUp'); await p.waitForTimeout(150); if (at === 'late') { await p.evaluate(() => { document.documentElement.lang = document.documentElement.lang === 'tr' ? 'en' : 'tr' }) } await p.waitForTimeout(700) }
    console.log('  step  ', await L())
    // half typed: the hour of the first is deleted, then the language changes
    { const h = p.locator('form > *').nth(3).locator('[role=spinbutton]'); await h.nth(0).focus(); await p.keyboard.press('Backspace'); await p.waitForTimeout(200); await p.evaluate(() => { document.documentElement.lang = 'de' }); await p.waitForTimeout(400); console.log('  half  ', await h.allTextContents(), await L()); await p.evaluate(() => { document.documentElement.lang = 'en' }); await p.waitForTimeout(400); console.log('  half en', await h.allTextContents()) }
    await p.getByText('Reset').click(); await p.waitForTimeout(500); console.log('  reset ', await L()); await p.context().close() }
}
