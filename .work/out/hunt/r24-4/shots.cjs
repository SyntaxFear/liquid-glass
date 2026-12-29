// IDS=a,b  → the demos in glass, light, dark phone
module.exports = async ({ open }) => { for (const id of process.env.IDS.split(',')) for (const o of [{ theme: 'light' }, { theme: 'dark', phone: true }]) { const p = await open(id, o); await p.waitForTimeout(1500); await p.screenshot({ path: `${__dirname}/${id}-${o.theme}.png` }); await p.close?.() } }
