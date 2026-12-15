process.env.X=1
module.exports = async ({ open }) => {
  const locs = (process.env.LOC || ',ko-KR').split(',')
  for (const loc of locs) {
    const p = await open('t' + (loc ? '&loc=' + loc : ''), { nogl: true, reduced: true, width: 900, height: 1500 })
    const typed = (process.env.S || '14:30|1430|0030|00:30|230p|2:30p|2:30 pm|2130|21:30|215|1230|9:05a|930|13|12:30 am|2359|2459|2 30 p|1330 am').split('|')
    const read = (k) => p.evaluate((k) => { const f = document.querySelector(`[data-h=${k}]`); const form = f.closest('form'); const segs = [...f.querySelectorAll('input[data-type]')].map((i) => i.value || '_').join(' '); return `${new FormData(form).get(k)}|${segs}|${document.activeElement?.dataset?.type}${window['v_' + k] !== undefined ? '|' + window['v_' + k] : ''}` }, k)
    for (const k of (process.env.K || 'time,kept,cols,secs,full,office,date,dkept,dfull,reel,reeld,reelk').split(',')) {
      const out = []
      for (const s of typed) {
        await p.evaluate(() => document.querySelector('form').reset()); await p.waitForTimeout(30)
        const d = ['date', 'dkept'].includes(k), h = p.locator(`[data-h=${k}] input[data-type]`)
        if (/kept|reelk/.test(k)) { if (k !== 'reelk') { const n = await h.count(); for (let i = n - 1; i >= 0; i--) { await h.nth(i).focus(); await p.keyboard.press('Delete') } } }
        if (d) { await h.first().focus(); await p.keyboard.type(/ko/.test(loc) ? '20261224' : '12242026') } else await p.locator(`[data-h=${k}] input[data-type=hour]`).first().focus()
        if (/ko/.test(loc) && !d) await p.locator(`[data-h=${k}] input[data-type=hour]`).first().focus()
        await p.keyboard.type(s, { delay: 5 }); await p.waitForTimeout(/reel/.test(k) ? 60 : 10)
        out.push(`${s} => ${await read(k)}`)
      }
      console.log(`--- ${loc} ${k}\n` + out.join('\n'))
    }
    await p.close()
  }
}
