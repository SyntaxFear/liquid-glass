process.env.BARS='1'
const { page } = require('../hunt/r6-2/util.cjs'); const lib = require('../hunt/r6-2/lab.cjs')
lib.run('main', async ({ browser, url }) => { const p = await page(browser, url, 'toasts&theme=dark', { gl: 1, viewport: { width: 700, height: 560 } }); p.setDefaultTimeout(30000); await p.locator('button[data-t=POP]').click(); await p.waitForTimeout(4000); for (let i = 0; i < 2; i++) { await p.locator('[data-toast=POP]').click(); await p.waitForTimeout(3000) } await p.waitForTimeout(5000); await p.screenshot({ path: __dirname + '/glow-main.png' }) })
