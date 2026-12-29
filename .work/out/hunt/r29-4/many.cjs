const all = require('./demos.json')
module.exports = async ({ open }) => { const k = +process.env.K, p = await open(`many/Many&demo=${all.slice(k * 8, k * 8 + 8).join('~')}`, { width: 1500, height: 1700, theme: process.env.THEME, wait: 6000, timeout: 60000 }); await p.screenshot({ path: `${__dirname}/m-${process.env.THEME}-${k}.png`, timeout: 60000 }); await p.done() }
