// P=<part> F=Page,Popover,Dialog,Sheet T=light,dark G=1,0 : opens it, runs the part's steps, one picture a step; sheet put together by sheet.py
const fs = require('fs')
const at = async (p, l, fx, fy) => { const b = await l.boundingBox(); return [b.x + b.width * fx, b.y + b.height * fy] }
const hover = (s, fx, fy) => async (p, q) => { const l = q(s).first(); await l.scrollIntoViewIfNeeded(); await p.mouse.move(...(await at(p, l, fx - .05, fy))); await p.mouse.move(...(await at(p, l, fx, fy)), { steps: 3 }) }
const btn = (n, d) => async (p, q) => { await (d ? p.getByRole('dialog').last() : q('*').first().locator('xpath=ancestor-or-self::*[@data-part]')).getByRole('button', { name: n }).first().click() }
const esc = async (p) => p.keyboard.press('Escape')
const STEPS = {
  bento: [['select', (p, q) => q('[role=combobox],button').first().click()], ['shut', esc], ['ask', btn('Rate')], ['no', btn('No', 1)], ['menu', btn('More')], ['shut2', esc]],
  tilt: [['lean', hover('[data-tilt-card]', .9, .2)], ['select', (p, q) => q('button').first().click()], ['shut', esc], ['ask', btn('Seats')], ['no', btn('No', 1)]],
  receipt: [['copy', btn(/copy/i)], ['ask', btn('Ask')], ['no', btn('No', 1)]],
  playlist: [['play', (p, q) => q('[data-glass-item-row]').nth(1).click()], ['menu', (p, q) => q('button[aria-haspopup=menu]').nth(2).click()], ['ask', (p) => p.getByRole('menuitem').first().click()], ['yes', btn('Yes', 1)]],
  funnel: [['read', hover('[data-part] svg', .5, .4)], ['next', hover('[data-part] svg', .5, .9)], ['away', (p) => p.mouse.move(2, 2)]],
  treemap: [['read', hover('[data-part] svg', .2, .4)], ['next', hover('[data-part] svg', .9, .9)], ['away', (p) => p.mouse.move(2, 2)]],
  coupon: [['copy', btn(/copy/i)], ['apply', btn(/apply/i)]],
  xy: [['held', async (p, q) => { const l = q('[data-drawer-no-drag]').first(); await p.mouse.move(...(await at(p, l, .5, .5))); await p.mouse.down(); await p.mouse.move(...(await at(p, l, .8, .2)), { steps: 5 }) }], ['up', (p) => p.mouse.up()]],
  equalizer: [['held', async (p, q) => { const l = q('[data-drawer-no-drag]').first(); await p.mouse.move(...(await at(p, l, .15, .5))); await p.mouse.down(); await p.mouse.move(...(await at(p, l, .15, .2)), { steps: 5 }) }], ['up', (p) => p.mouse.up()]],
  storage: [['less', btn('Videos')], ['more', btn('Videos')]],
  top: [['down', (p, q) => q('[data-own]').evaluate((e) => e.scrollTo(0, 700))], ['up', (p, q) => q('button').first().click()]],
  island: [['open', (p, q) => q('button').first().click()], ['ask', (p) => p.getByRole('dialog').last().getByRole('button', { name: 'Ask' }).click()], ['no', btn('No', 1)], ['stop', (p) => p.getByRole('button', { name: 'Stop' }).click()], ['song', (p, q) => q('button').first().click()]],
  gradient: [['open', (p, q) => q('button').first().click()], ['drag', async (p) => { const l = p.locator('[data-drawer-no-drag]').first(); await p.mouse.move(...(await at(p, l, .5, .5))); await p.mouse.down(); await p.mouse.move(...(await at(p, l, .6, .5)), { steps: 4 }) }], ['up', (p) => p.mouse.up()], ['shut', esc]],
  gradpanel: [['drag', async (p, q) => { const l = q('[data-drawer-no-drag]').first(); await p.mouse.move(...(await at(p, l, .5, .5))); await p.mouse.down(); await p.mouse.move(...(await at(p, l, .6, .5)), { steps: 4 }) }], ['up', (p) => p.mouse.up()]],
  cookies: [['choose', (p) => p.getByRole('button', { name: 'Choose' }).click()], ['policy', (p) => p.getByRole('button', { name: 'Read more' }).click()], ['no', btn('No', 1)], ['yes', (p) => p.getByRole('button', { name: 'Accept all' }).click()], ['again', (p) => p.getByRole('button', { name: 'Cookies' }).click()]],
}
module.exports = async ({ open, ok, settle }) => {
  const E = process.env, L = (s, d) => (s ?? d).split(','), W = +(E.W ?? 900), H = +(E.H ?? 700)
  for (const part of E.P.split(',')) for (const f of L(E.F, 'Page')) for (const theme of L(E.T, 'light')) for (const g of L(E.G, '1,0')) {
    const p = await open(`f/${f}&part=${part}`, { theme, nogl: g === '0', width: W, height: H, wait: g === '1' ? 1800 : 900, timeout: 20000 }), rest = () => settle(p, g === '1' ? +(E.REST ?? 2200) : 700)
    const q = (s) => p.locator('[data-part]').locator(s), snap = (n) => p.screenshot({ path: `${__dirname}/x-${part}-${f}-${theme}-${g}-${n}.png` })
    let k = 0
    try {
      if (f !== 'Page') { await p.getByRole('button', { name: 'Open', exact: true }).click(); await rest() }
      if (E.TRACE) p.on('console', () => {})
      await snap(`${k++}rest`)
      for (const [name, run] of STEPS[part]) { await run(p, (s) => s.startsWith('[data-part]') ? p.locator(s) : q(s)); await rest(); await snap(`${k++}${name}`) }
      if (f !== 'Page') { await esc(p); await rest(); await snap(`${k++}closed`) }
      ok(`${part} ${f} ${theme} ${g}`, true)
    } catch (e) { await snap(`${k++}ERR`); ok(`${part} ${f} ${theme} ${g} step ${k}`, false, e.message.slice(0, 400)) }
    console.log('LOG', part, f, theme, g, JSON.stringify(await p.evaluate(() => window.log)), 'focus:', await p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) }))
    await p.done()
  }
}
