module.exports = async ({ open }) => {
  const st = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-toast]')].filter((e) => !e.hasAttribute('data-ending-style')).map((e) => e.innerText.replace(/\s+/g, ' ')).join(' ; ') || 'none')
  const p = await open('Toasts', { motion: true }), log = () => p.evaluate(() => window.log.splice(0)), W = (n) => p.waitForTimeout(n), t = (s) => p.evaluate(`{ const t = window.K_toast; ${s}; 0 }`), say = async (n) => console.log(n.padEnd(26), await st(p), JSON.stringify(await log()))
  await p.mouse.move(100, 800)
  await t(`t('Never', { id: 'n', duration: Infinity, dismissible: false, action: { label: 'Ok' } })`); await W(1200); console.log('buttons', await p.evaluate(() => [...document.querySelectorAll('[data-glass-toast] button')].map((c) => { const s = getComputedStyle(c); let o = 1; for (let e = c; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return c.getAttribute('aria-label') + '|' + c.innerText + '|' + s.visibility + ' ' + s.display + ' ' + c.offsetWidth + ' o' + o + ' ' + c.disabled }).join(' ; ')))
  const c = p.locator('[data-glass-toast] button[aria-label=Close]'); if (await c.count()) { await c.click({ timeout: 1500 }).catch((e) => console.log('no press', e.message.slice(0, 80))); await W(500); await say('after its cross') }
  await t(`t.dismiss()`); await p.mouse.move(100, 800); await W(700)
  await t(`t('Keep', { id: 'k', duration: 800, onDismiss: (d) => { log.push('try ' + d.reason); d.cancel() } })`); await W(2200); await say('cancelled'); await t(`t.dismiss('k')`); await W(700); await say('dismiss(k)')
  await p.screenshot({ path: 'toast.png', clip: { x: 500, y: 0, width: 400, height: 200 } })
}
