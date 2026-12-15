process.env.BARS = '1'
const fs = require('fs'), audit = eval('(' + fs.readFileSync(__dirname + '/audit.js', 'utf8').replace(/^\/\/.*\n/, '') + ')')
const ids = fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter((f) => f.endsWith('.tsx')).map((f) => f.slice(0, -4)).filter((d) => !/^(range-slider|_)/.test(d) || true)
const phone = process.env.PHONE
module.exports = async ({ open, ok }) => {
  const all = new Set(), groups = []; for (let i = 0; i < ids.length; i += 8) groups.push(ids.slice(i, i + 8))
  const work = async () => { for (let g; (g = groups.shift()); ) { try { const p = await open(g.join(','), phone ? { nogl: true, phone: true, viewport: { width: +phone, height: 844 } } : { nogl: true }); 
    const h = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 700) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(120); for (const l of await p.evaluate(audit)) all.add(l) }
    await p.context().close() } catch (e) { console.log('ERR', g.join(), e.message.slice(0, 200)) } } }
  await Promise.all([work(), work(), work()])
  fs.writeFileSync(__dirname + `/rest-${phone || 'desk'}.txt`, [...all].sort().join('\n'))
}
