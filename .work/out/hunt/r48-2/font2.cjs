module.exports = async (x) => { const { open, settle } = x, { pic } = require('../lib.cjs')(x)
 const p = await open('c/Poster', { width: 1000, height: 760 }); await p.getByRole('button', { name: 'Fonts', exact: true }).click(); await settle(p, 2500); await p.getByRole('combobox', { name: 'Heading' }).click(); await settle(p, 9000); await pic(p, 'font2'); await p.done() }
