// Next pressed twice or three times in a row: does the sheet stand at its top?
module.exports = async ({ open, ok }) => {
  for (const [demo, o] of [['glass-pdf-viewer-basic', {}], ['glass-pdf-viewer-basic', { phone: true }], ['glass-pdf-viewer-contents', {}]]) {
    const p = await open(demo, { nogl: true, width: 1000, height: 800, ...o }); await p.waitForTimeout(2500)
    const at = () => p.evaluate(() => { const r = document.querySelector('[role=region][aria-label="Five days in Harbour Town"]'); const s = r.scrollHeight > r.clientHeight + 50 ? r : [...r.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 300 && getComputedStyle(e).overflowY !== 'visible'); const t = s.getBoundingClientRect().top; return { h: s.clientHeight, top: Math.round(s.scrollTop), sheets: [...s.querySelectorAll('canvas')].map((c) => Math.round(c.getBoundingClientRect().top - t)), n: document.querySelector('[role=toolbar] input')?.value } })
    const next = p.getByRole('button', { name: /Next/ }).first(), first = async () => { for (let i = 0; i < 6; i++) { const b = p.getByRole('button', { name: /Previous/ }).first(); if (await b.isDisabled().catch(() => true) || (await b.getAttribute('aria-disabled')) === 'true') break; await b.click(); await p.waitForTimeout(1100) } }
    for (const [times, gap] of [[2, 80], [2, 150], [2, 250], [2, 350], [3, 200], [4, 250]]) {
      for (let i = 0; i < times; i++) { await next.evaluate((b) => b.click()); if (i < times - 1) await p.waitForTimeout(gap) }
      await p.waitForTimeout(1300); const a = await at(); ok(`${demo}${o.phone ? ' phone' : ''} ${times}x every ${gap} ms: a sheet begins 16 px under the edge`, a.sheets.some((y) => Math.abs(y - 16) < 4), JSON.stringify(a)); await first()
    }
    await p.done?.()
  }
}
