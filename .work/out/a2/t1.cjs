const { rec } = require('../hunt/r2-8/lib2.cjs'), D = __dirname + '/', T = process.argv[2], S = T === 'main' ? 'before' : 'after'
module.exports = async ({ open }) => {
  const step = async (n, f) => { try { await f() } catch (e) { console.log('!!', n, e.message.slice(0, 300)) } }
  const hold = (p, sel, ms) => p.evaluate(([sel, ms]) => { const t = window.setTimeout; window.setTimeout = (f, d, ...a) => (d === 250 ? 0 : t(f, d, ...a)); document.querySelector(sel).click(); return new Promise((r) => t(() => { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms }); r() }, 0)) }, [sel, ms])
  await step('8.1', async () => {
    const p = await open('err', { theme: 'dark', nogl: true, width: 560, height: 420 }), W = [['#al', 'height'], ['#pa', 'top']]
    console.log('open ', await rec(p, W, 500, () => p.click('#err'))); console.log('close', await rec(p, W, 500, () => p.click('#err')))
    await p.click('#err'); await p.waitForTimeout(600); await hold(p, '#err', 40); await p.screenshot({ path: `${D}8.1-${S}.png` })
    await p.context().close()
  })
  await step('8.2', async () => { const p = await open('glass-alert-basic', { theme: 'dark', nogl: true, width: 560, height: 400 }); await hold(p, 'button[aria-label=Close]', 50); await p.screenshot({ path: `${D}8.2-${S}.png` }); await p.context().close() })
  await step('8.6', async () => {
    const p = await open('mix', { theme: 'dark', nogl: true, height: 900 }), W = [['#al', 'height'], ['#pa', 'top']]
    console.log('turn at rest', await rec(p, W, 500, () => p.click('#n'))); console.log('back', await rec(p, W, 500, () => p.click('#n')))
    await p.click('#o'); await p.waitForTimeout(500)
    console.log('open+turn 100', await rec(p, W, 800, () => p.evaluate(() => { document.querySelector('#o').click(); setTimeout(() => document.querySelector('#n').click(), 100) })))
    await p.click('#o'); await p.waitForTimeout(500)
    console.log('open+turn+turn', await rec(p, W, 900, () => p.evaluate(() => { document.querySelector('#o').click(); setTimeout(() => document.querySelector('#n').click(), 100); setTimeout(() => document.querySelector('#n').click(), 220) })))
    console.log('both (close)', await rec(p, W, 500, () => p.click('#both')))
    const C = [['#cb', 'height'], ['#end', 'top'], ['#cb pre', 'height']], tab = (n) => () => p.locator('#cb').getByText(n, { exact: true }).first().click()
    console.log('code b', await rec(p, C, 600, tab('b.ts'))); console.log('code a', await rec(p, C, 600, tab('a.ts')))
    console.log('code fast', await rec(p, C, 700, async () => { await tab('b.ts')(); await p.waitForTimeout(60); await tab('a.ts')() }))
    await p.context().close()
  })
  await step('8.4', async () => {
    const p = await open('mix', { theme: 'dark', height: 900 }); await p.evaluate(() => { [...document.querySelectorAll('#cb [role=radio],#cb [role=tab],#cb button')].find((b) => b.textContent.includes('b.ts') || b.value === 'b.ts')?.setAttribute('id', 'tb') })
    await hold(p, '#tb', 80); await p.waitForTimeout(500); await p.screenshot({ path: `${D}8.4-${S}.png`, clip: { x: 0, y: 300, width: 900, height: 600 } }); await p.context().close()
  })
}
