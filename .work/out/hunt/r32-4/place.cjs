const lint = require('/home/user/liquid-glass/.work/out/hunt/r32-4/lint.cjs')
module.exports = async ({ open, ok, settle }) => {
  const at = process.env.AT.split(','), ks = (process.env.KS ?? 'flow,user,tree,lang,draw,work,mason,tabs,gantt,map,clock,sign,calc,share').split(',')
  for (const a of at) for (const k of ks) { let p; try {
    p = await open(`place/At&k=${k}&at=${a}`, { nogl: !process.env.GL, theme: process.env.THEME ?? 'light', width: +(process.env.VW ?? 1000), height: 760, wait: 500, timeout: 4000 })
    if (a === 'slide') await p.getByRole('button', { name: 'Open' }).last().click(); else if (a !== 'nav') await p.getByText('Open', { exact: true }).first().click()
    await settle(p, 1300)
    const l = await lint(p, '[data-in]'), wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(`${a} ${k}`, !l.length && wide <= 0, l.join('\n    ') + (wide > 0 ? ` WIDE ${wide}` : ''))
    await p.screenshot({ path: `${__dirname}/pl-${a}-${k}.png` }) } catch (e) { ok(`${a} ${k} ran`, false, e.message.slice(0, 200)) } await p?.done() }
}
