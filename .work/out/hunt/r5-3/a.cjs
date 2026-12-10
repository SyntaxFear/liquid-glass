const { pg, type, L } = require('./util.cjs')
const only = process.env.S ? process.env.S.split(',') : null
module.exports = async ({ browser, url }) => {
  const step = async (n, f) => { if (only && !only.includes(n)) return; L('==', n); try { await f() } catch (e) { L('!!', n, e.message.slice(0, 400)) } }
  await step('typed', async () => { const p = await pg(browser, url, 'host')
    for (const [d, runs] of [
      ['reel&step=5&mode=time&hc=12&v=09:05', ['0958', '1158p', '1430', '2133', '33']], ['reel&step=15&mode=time&hc=12&v=09:00&ctl', ['0930', '0958', '2133']], ['reel&step=5&mode=time&hc=24&v=09:05', ['0933', '2358', '2133']], ['reel&step=30&hc=12&v=2026-10-16T09:00', ['10162026' + '0945p', '10162026' + '2145']], ['reel&step=15&mode=time&hc=12&v=09:00&min=09:10&max=17:20', ['0912', '0518p']], ['reel&step=5&hc=24&locale=en-GB&v=2026-10-16T09:00', ['161020261133']],
    ]) for (const r of runs) for (const pace of [0]) {
      await p.go(d); await p.locator('input[data-type]').first().focus(); await type(p, r, pace); await p.waitForTimeout(120); const a = await p.seg(), l = await p.log(); await p.keyboard.press('Tab'); await p.waitForTimeout(700)
      L(d, r, pace, '->', a, '| after', await p.seg(), 'log', l, '/', await p.log(), 'form', await p.evaluate(() => document.querySelector('form') ? [...new FormData(document.querySelector('form'))].join() : ''), p.errs)
    }
  })
  await step('widths', async () => {
    for (const [loc, size, dir] of [['en-US', 'md'], ['tr', 'md'], ['ka', 'lg'], ['ko', 'sm'], ['ar', 'md', 'rtl'], ['en-US', 'lg'], ['de', 'sm']]) {
      const p = await pg(browser, url, `widths&locale=${loc}&size=${size}`, { dir, width: 900 })
      L(loc, size); L(await p.evaluate(() => [...document.querySelectorAll('[data-k]')].map((b) => { const h = b.querySelector('[data-glass-host]').getBoundingClientRect(), btn = [...b.querySelectorAll('button')].at(-1).getBoundingClientRect(), segs = [...b.querySelectorAll('input[data-type]')].map((i) => i.parentElement.getBoundingClientRect()); const over = segs.some((s) => s.right > btn.left - 1 && s.left < btn.right && s.top < btn.bottom && s.bottom > btn.top); const out = segs.some((s) => s.left < h.left + 3 || s.right > h.right - 3 || s.top < h.top || s.bottom > h.bottom); const lines = new Set(segs.map((s) => Math.round((s.top + s.bottom) / 2))).size; return `${b.dataset.k}${b.dataset.w} h${Math.round(h.height)} l${lines}${over ? ' OVER' : ''}${out ? ' OUT' : ''}${b.scrollWidth > b.clientWidth + 1 ? ' WIDE' : ''}` }).join(' ; ')))
      await p.screenshot({ path: __dirname + `/w-${loc}-${size}.png`, fullPage: true }); await p.done()
    }
  })
}
