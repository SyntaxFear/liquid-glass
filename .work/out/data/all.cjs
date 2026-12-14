const a = require('./t-table.cjs'), b = require('./t-item.cjs')
module.exports = async (x) => { for (const [n, f] of [['dialog', require('./t-dialog.cjs')], ['col', require('./t-col.cjs')], ['item', b]]) try { await f(x) } catch (e) { x.ok(n + ' ran to the end', false, e.message.slice(0, 500)) } }
