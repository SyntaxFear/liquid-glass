module.exports = async (x) => { for (const f of ['./t-judge.cjs', './t-table.cjs', './t-item.cjs']) try { await require(f)(x) } catch (e) { x.ok(f, false, e.message.slice(0, 400)) } }
