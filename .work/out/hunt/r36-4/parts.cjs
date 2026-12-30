module.exports = async ({ open, settle, ok }) => { const P = (process.env.K || '').split(' '); for (const k of P) { const p = await open(`parts/Many&k=${k}${process.env.WS ? '&ws=' + process.env.WS : ''}`, { nogl: true, width: 1600, height: 900, quiet: true, wait: 1500 })
  if (process.env.BASE) { await p.addStyleTag({ content: process.env.BASE }); await settle(p, 700) }
  await p.screenshot({ path: `${__dirname}/m-${k}.png`, fullPage: true }); console.log(k, [...new Set(p.errs)].slice(0, 3)); await p.done() } }
