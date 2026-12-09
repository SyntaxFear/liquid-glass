// KIND=forced|print|big IDS="a b" OUT=name
const L = require('/home/user/liquid-glass/.work/tools/lib.cjs'), fs = require('fs')
const K = { forced: { forcedColors: 'active' }, forceddark: { forcedColors: 'active', theme: 'dark' }, print: {}, plain: {}, big: { deviceScaleFactor: 2 } }[process.env.KIND]
module.exports = async ({ open, browser }) => {
  const ids = process.env.IDS.split(' '), pics = [], q = ids.map((d, i) => [d, i])
  const work = async () => { for (let x; (x = q.shift()); ) { const [d, i] = x; const p = await open(d, { width: 620, height: 620, nogl: !!process.env.NOGL, ...K }); if (process.env.KIND === 'print') { await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(500) }
    const f = `${__dirname}/.p${process.pid}-${i}.png`; await p.locator('main > section').first().screenshot({ path: f }); pics[i] = [d, f]; await p.context().close() } }
  await work()
  await L.montage(browser, `${__dirname}/${process.env.OUT}.png`, 4, 460, pics.filter(Boolean)); pics.forEach(([, f]) => fs.rmSync(f))
}
