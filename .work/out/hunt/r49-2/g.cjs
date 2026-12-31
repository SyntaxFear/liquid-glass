module.exports = async (x) => { const L = require('./lib.cjs')(x), t = process.env.THEME || 'light', ids = process.env.IDS.split(',')
 const p = await L.page('a/Many', { theme: t, nogl: false, height: +process.env.HI || 2000 }); await p.evaluate((i) => many(i), ids.map((i) => 'glass-' + i)); await p.w(5000); await p.pic(`g-${process.env.AS || 'x'}-${t}`); await p.done() }
