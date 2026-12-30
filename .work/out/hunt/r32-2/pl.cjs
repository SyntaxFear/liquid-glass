const S = __dirname + '/', J = JSON.stringify
const put = async (p, s, ms = 900) => { await p.evaluate((x) => put(x), s); await p.waitForTimeout(ms) }
const PL = ['page', 'sheet-bottom', 'sheet-left', 'dialog', 'popover', 'accordion', 'collapsible', 'hidden', 'carousel', 'fixed']
const facts = (p) => p.evaluate(() => { const e = document.querySelector('[data-it]'); if (!e) return null; const r = e.getBoundingClientRect(), c = e.firstElementChild?.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), cw: Math.round(c?.width), text: e.innerText.replace(/\s+/g, ' ').slice(0, 160), wide: document.documentElement.scrollWidth - innerWidth, marks: [...e.querySelectorAll('path[data-mark]')].map((x) => x.getAttribute('d')?.length).join(), words: e.querySelectorAll('[data-word]').length, canv: [...e.querySelectorAll('[data-sheet] canvas')].length } })
module.exports = async ({ open, ok }) => {
  const names = (process.env.K ?? 'treemap,ticket,hotspot,poll,onboarding-checklist,pdf-viewer,weather-card,dynamic-island,barcode-scanner,gradient-picker,gradient-panel,masked-input,word-cloud,time-zone-picker,hold-button').split(',')
  const phone = !!process.env.PHONE
  const p = await open('pl/Stage', { nogl: true, width: phone ? 390 : 1000, height: phone ? 760 : 800, touch: phone })
  for (const at of (process.env.P ?? PL.join()).split(',')) for (const k of names) {
    const q = { k, at, p: {} }
    await put(p, { ...q, open: false }, 120); await put(p, { ...q, open: true }, 1000); const f = await facts(p)
    console.log(at.padEnd(12), k.padEnd(20), J(f))
    if (process.env.PIC) await p.screenshot({ path: `${S}p-${at}-${k}.png` })
    await put(p, { ...q, open: false }, 350)
  }
  await p.done()
}
