const L = require('./lib.cjs')
module.exports = async ({ open, ok }) => { for (const how of ['mouse', 'keys']) { const p = await open('bees/App', { nogl: true }); await p.waitForTimeout(1300); await p.getByRole('button', { name: 'Move hives' }).click(); await p.waitForTimeout(800)
 await p.getByRole('checkbox').first().click(); await p.getByRole('button', { name: 'Add' }).click(); await p.waitForTimeout(500); const b = p.getByRole('button', { name: 'Move', exact: true }); if (how === 'mouse') await b.click(); else { await b.focus(); await p.keyboard.press('Enter') } await p.waitForTimeout(1300)
 console.log(await p.evaluate(() => { const e = document.activeElement; return e.outerHTML.slice(0, 500) + ' || ' + e.parentElement.outerHTML.slice(0, 700) })); await p.screenshot({ path: L.F + 'ta.png' })
 console.log(await L.foc(p)); await p.keyboard.press('Tab'); console.log(await L.foc(p)); await p.keyboard.press('Tab'); console.log(await L.foc(p)); await p.done() } }
