const O=__dirname
module.exports = async ({ open, settle }) => { let i = 0
  for (const [n, theme, sw] of [['Section','light'],['Whole','dark'],['Whole','light',1],['Section','dark']]) { const p = await open('rim/'+n, { theme, wait: 1500 }); if (sw) { await p.getByText('sw').click(); await settle(p, 1500) } await p.screenshot({ path: `${O}/rim${i++}.png`, clip: { x: 0, y: 0, width: 420, height: 200 } }); await p.done() } }
