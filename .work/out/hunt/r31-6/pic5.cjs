const D = __dirname
module.exports = async ({ open, ok, settle }) => { for (const theme of ['light', 'dark']) { const p = await open('five/Visa', { theme, width: 460, height: 460 }); await p.getByRole('combobox', { name: 'Country' }).click(); await settle(p, 2500); await p.screenshot({ path: `${D}/p-visa-${theme}.png` }); await p.done() } ok('shot', true) }
