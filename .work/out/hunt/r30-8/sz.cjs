module.exports = async ({ open, ok }) => {
  const jobs = ['Page', 'ClipCard', 'ScrollY', 'Sheet', 'Panel'].flatMap((f) => (process.env.C ?? 'chart,radar,heat,treemap,org').split(',').map((c) => [f, c])), one = async () => { for (let j; (j = jobs.shift()); ) { const [f, c] = j, p = await open('sz/One_', { nogl: true, width: 1100, height: 800, wait: 600, quiet: true, timeout: 6000, lang: `en&f=${f}&c=${c}` })
    const side = () => p.evaluate(() => { let far = 0; for (let e = document.querySelector('[data-c]').parentElement; e; e = e.parentElement) if (/auto|scroll/.test(getComputedStyle(e).overflowX) || e === document.documentElement) far = Math.max(far, e.scrollWidth - e.clientWidth); return far })
    const look = () => p.evaluate(() => { const w = document.querySelector('[data-glass-reading]'); return w ? getComputedStyle(w).getPropertyValue('--glass-chart-reach') + ' ' + Math.round(w.firstElementChild.children[0].firstElementChild.getBoundingClientRect().width) : 'none' })
    const t = p.locator('[data-c] [tabindex="0"],[data-c] button').first(), out = []; try { await t.focus(); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); out.push(`1100: ${await look()} side ${await side()}`)
      for (const w of [640, 390, 1100]) { await p.setViewportSize({ width: w, height: 800 }); await p.waitForTimeout(700); const s = await side(); out.push(`${w}: ${await look()} side ${s}`); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(400); const s2 = await side(); out.push(`then ${await look()} side ${s2}`) } } catch (e) { out.push(e.message.slice(0, 80)) }
    ok(`${f}/${c}`, !/side [1-9]/.test(out.join()), out.join(' | ')); await p.done() } }
  await Promise.all([one(), one(), one(), one()])
}
