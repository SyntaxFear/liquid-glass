const path = require('path')
module.exports = async ({ open, ok }) => {
  const p = await open('a/Calls', { nogl: true, width: 390 }); const r = await p.evaluate(() => [...document.querySelectorAll('[role=toolbar]')].map((t) => [...t.children].map((c) => { const b = c.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height), c.innerText] })))
  console.log(JSON.stringify(r)); ok('no empty place for it either', Math.round(r[0][3][0] - r[0][1][0]) <= 61, JSON.stringify(r[0])); ok('a hidden control leaves neither its name nor its place', r[1].every((c) => c[3] > 50 || c[3] === 0) , JSON.stringify(r[1][2])); await p.screenshot({ path: __dirname + '/calls.png' }); await p.done()
  if (process.env.PICS) for (const [width, theme] of [[1280, 'light'], [768, 'dark'], [390, 'light'], [390, 'dark']]) { const p = await open('a/Work', { width, theme, height: 860, wait: 2500 }); await p.screenshot({ path: `${__dirname}/work-${width}-${theme}.png` }); await p.mouse.move(width / 2, 500); await p.mouse.wheel(0, 260); await p.waitForTimeout(700); await p.screenshot({ path: `${__dirname}/work2-${width}-${theme}.png` }); await p.done() }
}
