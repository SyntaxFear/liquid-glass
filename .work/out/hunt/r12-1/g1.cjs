// Real glass: each large thing in a dialog, a sheet and an accordion item. TH, PL, THEME
module.exports = async ({ open }) => { for (const t of process.env.TH.split(',')) for (const pl of process.env.PL.split(',')) { const p = await open('Big', { at: `${pl}|${t}`, theme: process.env.THEME || 'light', width: 1100, height: 800, wait: 900 })
  if (/dialog|small|right|bottom/.test(pl)) await p.getByText('Open it').click(); if (/pills|tiles/.test(pl)) await p.getByText('Plan', { exact: true }).first().click()
  await p.waitForTimeout(3500); await p.screenshot({ path: `${__dirname}/g-${t}-${pl}-${process.env.THEME || 'light'}.png` }); await p.context().close() } }
