const S=__dirname+'/'
module.exports = async ({ open, ok, browser }) => {
  const LOOKS = { now: '', c35: '[class*="--cover"]{--cover:35%!important}td::after,th::after{--cover:35%!important}', b24: '[class*="--cover"]{--cover:20%!important;backdrop-filter:blur(24px)!important}td::after,th::after{--cover:20%!important;backdrop-filter:blur(24px)!important}' }
  const reader = await browser.newPage()
  const low = async (png, ink) => reader.evaluate(async ([b, ink]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; x.clearRect(0, 0, 1, 1); x.fillStyle = ink; x.fillRect(0, 0, 1, 1); const k = x.getImageData(0, 0, 1, 1).data, a = k[3] / 255
    const L = (r, g, b) => [r, g, b].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); let min = 99
    for (let i = 0; i < d.length; i += 4) { const g = L(d[i], d[i + 1], d[i + 2]), w = L(...[0, 1, 2].map((n) => k[n] * a + d[i + n] * (1 - a))); min = Math.min(min, (Math.max(g, w) + 0.05) / (Math.min(g, w) + 0.05)) } return min }, [png.toString('base64'), ink])
  for (const theme of ['light', 'dark']) {
    const p = await open('zz-table2', { theme, width: 900, height: 1300 })
    await p.evaluate(() => { for (const t of document.querySelectorAll('table')) t.parentElement.parentElement.scrollTo(110, 58); document.querySelector('[role=listbox]').scrollTop = 60; for (const e of document.querySelectorAll('[role=listbox] , [role=listbox] *')) if (e.scrollHeight > e.clientHeight + 9) e.scrollTop = 60; document.querySelector('[data-event-scroll]').scrollTop = 330 }); await p.waitForTimeout(700)
    for (const [n, css] of Object.entries(process.env.FINAL ? { final: '' } : LOOKS)) {
      await p.evaluate((c) => { const s = document.getElementById('xx') ?? document.head.appendChild(Object.assign(document.createElement('style'), { id: 'xx' })); s.textContent = c }, css); await p.waitForTimeout(500)
      await p.locator('main').screenshot({ path: S + `p-${theme}-${n}.png` })
      const words = await p.evaluate(() => [...document.querySelectorAll('table')].flatMap((t, i) => [['head', t.tHead.rows[0].cells[3]], ['corner', t.tHead.rows[0].cells[0]], ['col', t.tBodies[0].rows[2].cells[0]]].map(([w, e]) => { const r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return { n: ['orange', 'yellow', 'purple'][i >> 1] + (i % 2 ? ' bare' : ' panel') + ' ' + w, ink: getComputedStyle(e).color, clip: { x: b.x, y: b.y, width: b.width, height: b.height } } })))
      await p.addStyleTag({ content: 'th,td{color:transparent!important}' }).then(async (t) => { const out = []; for (const w of words) out.push([w.n, await low(await p.screenshot({ clip: w.clip }), w.ink)]); out.sort((a, b) => a[1] - b[1]); console.log(theme, n, out.slice(0, 6).map(([a, b]) => `${a} ${b.toFixed(2)}`).join(', ')); await t.evaluate((e) => e.remove()) })
    }
    await p.context().close()
  }
}
