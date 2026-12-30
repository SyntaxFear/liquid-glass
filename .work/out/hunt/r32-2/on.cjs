const J = JSON.stringify, S = __dirname + '/'
module.exports = async ({ open, ok }) => {
  const gl = !!process.env.GL, touch = !process.env.WIDE
  const p = await open('on/Act', { nogl: !gl, theme: process.env.THEME, width: touch ? 390 : 900, height: 760, touch, timeout: 4000 })
  const C = { hotspot: { defaultOpen: true }, 'gradient-picker': { defaultOpen: true }, 'time-zone-picker': { defaultOpen: true }, 'dynamic-island': { defaultExpanded: 't' }, treemap: { defaultActive: 1 }, 'word-cloud': { defaultActive: 1 }, 'barcode-scanner': { defaultActive: true }, 'pdf-viewer': { defaultPage: 4, defaultZoom: 'page' } }
  for (const k of (process.env.K ?? Object.keys(C).join()).split(',')) for (const at of (process.env.P ?? 'page,sheet-bottom,dialog,popover').split(',')) {
    await p.evaluate(() => { window.codes = []; const s = room(); window.cam = s; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => s, enumerateDevices: async () => [] } }); put({}) }); await p.waitForTimeout(120); await p.evaluate((x) => put(x), { k, at, p: C[k], bg: process.env.BG }); 
    if (at !== 'page') { const g = p.getByRole('button', { name: 'Go', exact: true }); await (touch ? g.tap() : g.click()) }
    await p.waitForTimeout(gl ? 2600 : 1600)
    const f = await p.evaluate(() => { const R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round) }; const it = document.querySelector('[data-it]'); const trig = it?.querySelector('button,input'); const pop = [...document.querySelectorAll('[data-glass-popup],[role=listbox],[data-glass-hotspot-card]')].at(-1); return { it: R(it), trig: R(trig), pop: R(pop), dialogs: document.querySelectorAll('[role=dialog]').length, view: it?.querySelector('[data-view]')?.dataset.view, valuenow: it?.querySelector('[role=slider]')?.getAttribute('aria-valuetext'), pdf: it?.querySelector('[data-glass-pdf] input')?.value, focus: document.activeElement.tagName + ' ' + (document.activeElement.getAttribute('aria-label') ?? '') } })
    console.log(k, at, J(f)); if (process.env.PIC) await p.screenshot({ path: `${S}o-${k}-${at}${gl ? '-gl' : ''}.png` })
    for (let i = 0; i < 4 && (await p.getByRole('dialog').count()); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(450) }
    if (await p.getByRole('dialog').count()) ok(`${at} ${k}: closed`, false)
  }
  await p.done()
}
