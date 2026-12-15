const { page } = require('./util.cjs')
const names = 'popover dropdown menu dialog alert sheet hover tooltip lightbox command time date range color emoji confirm'.split(' ')
const OPEN = '[data-open]:is([role=dialog],[role=alertdialog],[role=menu],[role=tooltip],[data-glass-popup],[data-glass-host]),[role=dialog]:not([data-closed]),[role=tooltip]'
module.exports = async ({ browser, url }) => {
  const only = process.env.ONLY?.split(',') ?? names
  await Promise.all([0, 1, 2].map(async (w) => { for (const [n, k] of only.entries()) { if (n % 3 !== w) continue
    const out = []
    for (const pre of ['u', 'c', 'd', 'iu', 'ic']) {
      const p = await page(browser, url, `${pre}-${k}`)
      try {
        const vis = () => p.evaluate((q) => [...document.querySelectorAll(q)].filter((e) => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility !== 'hidden' }).length, OPEN)
        const press = async () => { const t = p.locator('[data-t]'); const b = (await t.count()) ? t.first() : pre[0] === 'i' ? p.locator('[role=dialog] button').last() : p.locator('[data-stage] button').last(); if (k === 'hover' || k === 'tooltip') await b.hover(); else if (k === 'command' && pre.endsWith('u')) await p.keyboard.press('Control+k'); else await b.click(); await p.waitForTimeout(900) }
        if (pre === 'd') { const a = await vis(); await p.keyboard.press('Escape'); await p.waitForTimeout(700); out.push(`d open ${a}->${await vis()} [${await p.log()}]`) }
        else if (pre[0] !== 'i') { await press(); const a = await vis(); if (k === 'hover' || k === 'tooltip') await p.mouse.move(5, 700); else await p.keyboard.press('Escape'); await p.waitForTimeout(900); out.push(`${pre} open ${a}->${await vis()} [${await p.log()}]`) }
        else { await p.evaluate(() => window.set(true)); await p.waitForTimeout(700); await press(); const a = await vis(); await p.log(); await p.evaluate(() => window.set(false)); await p.waitForTimeout(1300); const b = await vis(); const l = await p.log(); await p.evaluate(() => window.set(true)); await p.mouse.move(3, 3); await p.waitForTimeout(900); out.push(`${pre} ${a}->${b}->again ${await vis()} [${l} | ${await p.log()}]`) }
      } catch (e) { out.push(pre + ' ERR ' + e.message.slice(0, 120).replace(/\n/g, ' ')) }
      if (p.errs.length) out.push('   errs ' + [...new Set(p.errs)].join(' ; '))
      await p.context().close()
    }
    console.log(`== ${k}\n  ` + out.join('\n  '))
  } }))
}
