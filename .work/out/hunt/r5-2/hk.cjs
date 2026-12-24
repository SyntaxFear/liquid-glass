const { page } = require('./util.cjs')
module.exports = async ({ browser, url }) => { const one = async (m, strict, enter) => { const p = await page(browser, url, 'all', { strict }); const l = []; await p.evaluate((m) => window.show({ kind: 'hover', mode: m, key: 1 }), m); await p.waitForTimeout(150)
 for (let round = 0; round < 3; round++) { await p.locator('[data-before]').focus(); await p.keyboard.press('Tab'); if (m === 'c') await p.keyboard.press('Tab'); if (enter) await p.keyboard.press('Enter'); await p.waitForTimeout(1100); l.push(await p.says()); await p.keyboard.press('Tab'); await p.waitForTimeout(300); l.push(await p.says()); await p.keyboard.press('Escape'); await p.waitForTimeout(500); l.push(await p.says()) }
 console.log('hover', m, 'strict', strict, 'enter', enter, l.join(' | '), p.errs.join()); await p.context().close() }
 await Promise.all([one('u', 1, 0), one('c', 1, 0), one('u', 0, 0), one('c', 0, 0)]); await Promise.all([one('u', 1, 1), one('c', 1, 1)]) }
