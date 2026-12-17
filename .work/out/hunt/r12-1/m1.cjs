// Sizes of every large thing in every place. W=1100 PL=.. TH=..
module.exports = async ({ open, ok }) => {
  const W = +(process.env.W || 1100), PL = (process.env.PL || 'plain,dialog,small,right,bottom,tabs,kept,pills,tiles,resizable,grid,grid2,row,rowflex,col').split(','), TH = (process.env.TH || 'kanban,calendar,table,sidebar,navbar,toolbar,panels,editor,prompt,chat').split(',')
  for (const t of TH) for (const pl of PL) {
    const p = await open('Big', { at: `${pl}|${t}`, nogl: true, width: W, height: 800, wait: 350, touch: W < 500 })
    if (/dialog|small|right|bottom/.test(pl)) { await p.getByText('Open it').click(); await p.waitForTimeout(900) }
    if (/pills|tiles/.test(pl)) { await p.getByText('Plan', { exact: true }).first().click(); await p.waitForTimeout(1100) }
    if (pl === 'kept') { await p.getByText('One', { exact: true }).first().click(); await p.waitForTimeout(700) }
    const r = await p.evaluate((t) => {
      const box = { kanban: '[data-slot=kanban],[aria-label=Trip]', calendar: '[data-event-calendar],[data-slot=event-calendar]', table: 'table', sidebar: '[data-glass-sidebar],aside,nav[aria-label=H]', navbar: 'header', toolbar: '[role=toolbar]', panels: '[role=separator]', editor: '[contenteditable]', prompt: 'textarea', chat: '[aria-label=Talk]' }[t]
      const all = [...document.querySelectorAll(box)], e = all.find((x) => x.getBoundingClientRect().width) ?? all[0]; if (!e) return 'NONE'
      const b = e.getBoundingClientRect(), pane = e.closest('[role=dialog]')?.getBoundingClientRect(), d = document.documentElement
      const over = []; for (const x of document.querySelectorAll('[role=dialog] *, main *')) if (/auto|scroll/.test(getComputedStyle(x).overflowX) && x.scrollWidth > x.clientWidth + 2 && x.clientWidth > 30) over.push((x.getAttribute('data-slot') || x.getAttribute('aria-label') || x.className.toString().slice(0, 25)) + ' ' + x.scrollWidth + '>' + x.clientWidth)
      return [Math.round(b.x), Math.round(b.y), Math.round(b.width) + 'x' + Math.round(b.height), pane ? `pane ${Math.round(pane.x)},${Math.round(pane.y)} ${Math.round(pane.width)}x${Math.round(pane.height)}` : '', d.scrollWidth > innerWidth ? 'WIDE ' + d.scrollWidth : '', over.join(' | ')].join('  ')
    }, t)
    console.log(t.padEnd(9), pl.padEnd(9), r)
    if (process.env.PIC) await p.screenshot({ path: `${__dirname}/p-${t}-${pl}-${W}.png` })
    await p.context().close()
  }
}
