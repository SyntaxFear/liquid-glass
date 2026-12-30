// each demo: the page turns to right to left while it is there, against one that began so
const fs = require('fs'), { execFileSync } = require('child_process')
module.exports = async ({ open, ok }) => {
  const all = (process.env.D ?? '').split(' ').filter(Boolean), out = `${__dirname}/dir`; fs.mkdirSync(out, { recursive: true })
  for (const d of all) { try {
    const a = await open(d, { nogl: true, reduced: true, width: 900, height: 760 }); await a.waitForTimeout(500); await a.evaluate(() => { document.documentElement.dir = 'rtl' }); await a.waitForTimeout(900); await a.screenshot({ path: `${out}/${d}-a.png` }); await a.context().close()
    const b = await open(d, { nogl: true, reduced: true, width: 900, height: 760, dir: 'rtl' }); await b.waitForTimeout(900); await b.screenshot({ path: `${out}/${d}-b.png` }); await b.context().close()
  } catch (e) { console.log('!!', d, e.message.slice(0, 120)) } }
}
