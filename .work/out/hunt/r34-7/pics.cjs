const D = __dirname
module.exports = async ({ open, ok }) => {
  for (const id of process.env.IDS.split(',')) for (const theme of ['light', 'dark']) {
    const p = await open(id, { theme, width: 900, height: 700 }); await p.waitForTimeout(700)
    if (process.env.PRESS) { const [role, name] = process.env.PRESS.split(':'); const b = p.getByRole(role, { name: new RegExp(name) }).first(); if (await b.count()) { await b.click(); await p.waitForTimeout(+(process.env.MS || 1500)) } }
    await p.screenshot({ path: `${D}/${id}-${theme}.png` }); ok(id + theme, true); await p.close?.()
  }
}
