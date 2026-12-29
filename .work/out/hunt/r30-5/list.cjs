// The open list with glass, once it had time
const path = require('path')
module.exports = async ({ open, ok }) => { for (const t of ['light', 'dark']) { const p = await open('g/Scene', { theme: t, width: 520, height: 700, lang: 'en&part=zone&frame=Page', timeout: 30000 }); await p.locator('[data-part] input').first().click(); await p.waitForTimeout(9000); await p.screenshot({ path: path.join(__dirname, 'gl', `list-${t}.png`), timeout: 60000 }); ok(t, true); await p.context().close() } }
