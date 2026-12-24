const fs = require('fs'); const c = require('./collect.js')
const demos = fs.readFileSync('/home/user/liquid-glass/.work/ids.txt','utf8').trim().split('\n').filter((_, i) => i % 3 == +process.env.PART)
module.exports = async ({ open }) => { const T = Date.now(); const theme = process.env.THEME, res = {}
  const it = demos.slice(); const one = async () => { for (let d; (d = it.shift());) { if (Date.now()-T > 80000) { console.log('SKIPPED', d); continue } try { const p = await open(d, { theme, nogl: true, reduced: true }); res[d] = await p.evaluate(c); res[d + '|x'] = await p.evaluate(c, theme === 'light' ? 'dark' : 'light'); await p.context().close() } catch (e) { console.log(d, e.message.slice(0,200)) } } }
  await Promise.all([one(), one(), one()])
  fs.writeFileSync(`${__dirname}/c-${theme}-${process.env.PART}.json`, JSON.stringify(res)) }
