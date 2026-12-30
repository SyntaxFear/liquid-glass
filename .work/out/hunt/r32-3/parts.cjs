const NAMES = ['flip-card', 'activity-feed', 'viewer-360', 'code-editor', 'control-center', 'confetti', 'candlestick-chart', 'scatter-plot', 'font-picker', 'page-header', 'card-input', 'gauge', 'radar-chart', 'funnel-chart', 'theme-switcher']
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'SheetBottom').split(',')) {
    const phone = !!process.env.PHONE
    const p = await open('parts/' + s, { nogl: !process.env.GL, theme: process.env.TH, width: phone ? 390 : 900, height: 700, touch: phone, wait: 500 })
    for (const n of (process.env.N ?? NAMES.join()).split(',')) {
      await p.evaluate((n) => window.pick(n), n); await settle(p, s === 'Slide' ? 300 : 800)
      if (s === 'Slide') { for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: /next/i }).first().click({ timeout: 800, force: true }).catch(() => {}); await settle(p, 350) } }
      await p.screenshot({ path: `/tmp/r32-3/${s}-${String(NAMES.indexOf(n)).padStart(2, '0')}-${n}${phone ? '-ph' : ''}.png` })
      const m = await p.evaluate((n) => { const e = document.querySelector('[data-part]'); if (!e) return 'gone'; const r = e.getBoundingClientRect(); return [n, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height), 'sw', document.documentElement.scrollWidth, 'inner', e.scrollWidth, document.querySelector('[data-glass-confetti]') ? 'paper' : ''].join(' ') }, n)
      console.log(s, m)
      if (s !== 'Nav' && s !== 'Own') { await p.evaluate(() => window.pick(null)); await settle(p, 450) }
    }
    await p.done()
  }
}
