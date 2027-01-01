module.exports = (x, p) => { const { ok, settle } = x
  const k = async (...a) => { for (const c of a) { await p.keyboard.press(c); await settle(p, 130) } }
  const foc = () => p.evaluate(() => { const a = document.activeElement; return ((a.getAttribute('aria-label') || (a.getAttribute('aria-labelledby') || '').split(' ').map(i => document.getElementById(i)?.textContent).join(' ') || [...(a.labels ?? [])].map(l => l.textContent).join(' ') || a.textContent || a.tagName) + '').trim().slice(0, 50) })
  const tabTo = async (re, max = 40, back) => { for (let i = 0; i < max; i++) { if (re.test(await foc())) return true; if (await p.evaluate(() => document.activeElement.name === 'ged')) await p.keyboard.press('Escape'); await p.keyboard.press(back ? 'Shift+Tab' : 'Tab') } ok('reached ' + re, false, await foc()) }
  const holdKey = async (key, ms) => { await p.keyboard.down(key); const n = Math.floor(ms / 60); for (let i = 0; i < n; i++) { await settle(p, 60); await p.keyboard.down(key) } await p.keyboard.up(key) }
  return { k, foc, tabTo, holdKey } }
