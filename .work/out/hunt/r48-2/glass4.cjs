module.exports = async (x) => { const { open, settle } = x, { pic } = require('../lib.cjs')(x), O = { width: 1000, height: 760, theme: 'light', in: undefined }; const B = (p, n) => p.getByRole('button', { name: n }).first()
 let p = await open('a/Header', O); await B(p, 'Letter').click(); await settle(p, 1000); await B(p, /^Notifications/).click(); await settle(p, 4500); await pic(p, 'h1'); await p.done()
 p = await open('a/Editor', O); await settle(p, 1500); await pic(p, 'h2'); await p.done()
 p = await open('a/Pay', O); await B(p, 'Send money').click(); await settle(p, 4000); await pic(p, 'h3'); await p.done() }
