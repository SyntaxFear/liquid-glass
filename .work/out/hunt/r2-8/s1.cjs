module.exports = async ({ open }) => {
  const p = await open('soft', { theme: 'dark', nogl: true, height: 900 })
  const m = () => p.evaluate(() => [...document.querySelectorAll('[data-row]')].map(r => r.dataset.row + ' ' + [...r.querySelectorAll('[data-t]')].map(b => b.dataset.t + ':' + b.getBoundingClientRect().width.toFixed(1)+'x'+b.getBoundingClientRect().height).join(' ')))
  const a = await m(); await p.screenshot({ path: __dirname + '/soft0.png' })
  await p.click('#flip'); await p.click('#flip'); await p.waitForTimeout(120); await p.screenshot({ path: __dirname + '/soft-mid.png' }); await p.waitForTimeout(1500)
  const b = await m(); await p.screenshot({ path: __dirname + '/soft2.png' })
  a.forEach((x, i) => console.log(x, '\n   ->', b[i]))
  await p.click('#flip'); await p.waitForTimeout(1300); await p.screenshot({ path: __dirname + '/soft3.png' })
}
