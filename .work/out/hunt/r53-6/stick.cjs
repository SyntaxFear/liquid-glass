const F='/home/user/liquid-glass/.work/out/hunt/r53-6/'
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Sheet Dialog Panel').split(' ')) for (const theme of ['light', 'dark']) for (const nogl of process.env.NOGL ? [true] : [false, true]) {
    const p = await open('stick/' + s, { width: 620, height: 640, theme, nogl, wait: 2500, quiet: true })
    const r = await p.evaluate(() => { for (const l of document.querySelectorAll('[role=listbox]')) { let e = l; while (e && !(e.scrollHeight > e.clientHeight + 4 && getComputedStyle(e).overflowY !== 'visible')) e = e.parentElement; if (e) e.scrollTop = 32 } for (const e of document.querySelectorAll('[role=dialog] *')) if (e.querySelector('table') && e.scrollHeight > e.clientHeight + 40) e.scrollTop = 34 })
    await settle(p, 1500); await p.screenshot({ path: F + `s-${s}-${theme}-${nogl ? 'css' : 'gl'}.png` }); const cover = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] *')].filter((e) => String(e.className).includes('--ground')).map((e) => getComputedStyle(e).getPropertyValue('--cover').trim())); ok(`${s} ${theme} ${nogl ? 'css' : 'gl'}: the name that stays is no solid band`, cover.every((c) => c === '35%'), cover.join()); await p.done()
  }
}
