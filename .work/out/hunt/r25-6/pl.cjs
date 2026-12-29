const look = require('./look.cjs'), fs = require('fs')
const C = process.env.C.split(','), open1 = { 'share-sheet': 'button', 'app-switcher': 'button', 'radial-menu': 'button', 'icon-picker': 'button', 'story-viewer': 'button' }
module.exports = async ({ open }) => {
  for (const c of C) for (const [pl, lang, width, o] of eval(process.env.R ?? 'null') ?? [
    ...['header', 'rowend', 'grid2', 'grid3', 'side', 'dialog', 'sheet', 'tab', 'bottom'].map((x) => [x, 'en', 1280]), ...['header', 'grid2', 'dialog', 'sheet', 'bottom'].map((x) => [x, 'en', 390]),
    ['page', 'de', 1280], ['page', 'de', 390], ['side', 'de', 1280], ['grid2', 'de', 390], ['page', 'ka', 390], ['side', 'ka', 1280], ['page', 'ar', 390], ['side', 'ar', 1280], ['page', 'en', 320] ]) {
    for (const cls of process.env.CLS ? process.env.CLS.split(',') : ['', ...(['header', 'rowend', 'grid2', 'bottom'].includes(pl) && width === 1280 ? ['w-full'] : [])]) {
    const p = await open(`pl/Place&c=${c}&pl=${pl}&cls=${cls}`, { nogl: !process.env.GL, lang, dir: lang === 'ar' ? 'rtl' : 'ltr', width, height: 760, touch: width < 500, wait: 500, theme: process.env.THEME ?? 'light', ...o })
    if (pl === 'tab') { await p.click('[data-tab2]'); await p.waitForTimeout(500) }
    let l = await look(p)
    const it = await p.evaluate(() => { const r = [...document.querySelectorAll('[data-it] > *')].map((e) => e.getBoundingClientRect()).find((r) => r.width); return r ? `${Math.round(r.width)}x${Math.round(r.height)} at ${Math.round(r.left)},${Math.round(r.top)}` : '-' })
    let after = ''
    if (open1[c] && !process.env.SHUT) { try { await p.locator('[data-it] ' + open1[c]).first()[width < 500 ? 'tap' : 'click']({ timeout: 3000 }); await p.waitForTimeout(900); after = ' | OPEN ' + (await look(p)).join('; ') } catch (e) { after = ' | could not open ' + e.message.slice(0, 80) } }
    if (process.env.PIC) await p.screenshot({ path: `${__dirname}/pic-${c}-${pl}-${lang}-${width}${cls ? '-f' : ''}.png` })
    console.log(c, pl, lang, width, cls, it, l.join('; '), after); await p.done()
    }
  }
}
