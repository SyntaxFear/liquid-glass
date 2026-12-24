const { rec } = require('./lib2.cjs'), D = __dirname + '/'
const T = process.argv[2]
module.exports = async ({ open }) => {
  const step = async (n, f) => { try { await f() } catch (e) { console.log('!!', n, e.message.slice(0, 200)) } }
  const freeze = (p, sel, ms) => p.evaluate(([sel, ms]) => { document.querySelector(sel).click(); return new Promise((r) => setTimeout(() => { document.getAnimations().forEach((a) => { a.pause(); a.currentTime = ms }); r() }, 0)) }, [sel, ms])
  await step('alert', async () => {
    for (const id of ['glass-alert-basic']) for (const ms of [50, 90]) { const p = await open(id, { theme: 'dark', nogl: true, width: 560, height: 400 }); await freeze(p, 'button[aria-label=Close]', ms); await p.screenshot({ path: D + `${T}-dismiss-${ms}.png` }); 
      console.log(ms, await p.evaluate(() => { const r = document.querySelector('[data-folded]'); return [r.offsetHeight, r.firstElementChild.offsetHeight] })); await p.context().close() }
    const p = await open('glass-alert-glass', { theme: 'dark', width: 640, height: 420 }); await p.screenshot({ path: D + `${T}-ag0.png` }); await freeze(p, 'button[aria-label=Close]', 60); await p.waitForTimeout(300); await p.screenshot({ path: D + `${T}-ag1.png` })
  })
  if (T !== 'main') return
  const shots = async (id, acts, o = {}) => step(id, async () => { const p = await open(id, { theme: 'dark', width: 640, height: 480, ...o }); p.setDefaultTimeout(8000); let i = 0; for (const [n, f] of acts) { try { await f(p) } catch (e) { console.log('!!', id, n, e.message.split('\n')[0]) } await p.screenshot({ path: `${D}g-${id}${o.tag ?? ''}-${i++}${n}.png` }) } await p.context().close() })
  const w = (n) => (p) => p.waitForTimeout(n)
  const k = (...ks) => async (p) => { for (const x of ks) { await p.keyboard.press(x); await p.waitForTimeout(150) } await p.waitForTimeout(700) }
  const theme = async (p) => { await p.emulateMedia({ colorScheme: 'light' }); await p.evaluate(() => { document.documentElement.dataset.theme = 'light' }); await p.waitForTimeout(900) }
  await shots('glass-accordion-tiles', [['tab', k('Tab', 'ArrowDown', 'Enter')], ['more', k('ArrowDown', 'Enter')], ['theme', theme]])
  await shots('glass-accordion-basic', [['open', k('Tab', 'Enter')], ['next', k('Tab', 'Tab')], ['theme', theme]], { height: 620 })
  await shots('glass-button-group-basic', [['tab', k('Tab', 'ArrowRight')], ['right', k('ArrowRight', 'ArrowRight', 'ArrowRight', 'Enter')], ['theme', theme]])
  await shots('glass-action-button-basic', [['tab', k('Tab')], ['enter', async (p) => { await p.keyboard.press('Enter'); await p.waitForTimeout(500) }], ['done', w(3000)], ['theme', theme]])
  await shots('glass-slide-to-confirm-mirror', [['tab', k('Tab', 'Tab')], ['keys', k('ArrowRight', 'ArrowRight')], ['theme', theme]])
  await shots('glass-collapsible-read-more', [['tab', k('Tab')], ['open', k('Enter')], ['theme', theme]])
  await shots('glass-code-block-fold', [['tab', k('Tab', 'Tab')], ['open', k('Enter')], ['theme', theme]], { height: 760 })
  await shots('glass-alert-basic', [['tab', k('Tab')], ['move', k('Enter')], ['theme', theme]])
  await shots('glass-card-basic', [['rest', w(100)], ['theme', theme]])
  await shots('glass-copy-button-places', [['tab', k('Tab', 'Tab')], ['enter', k('Enter', 'Tab', 'Tab')], ['theme', theme]])
}
