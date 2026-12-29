// D=a,b demos; pictures light at 900 and dark at 390
module.exports = async ({ open, ok }) => {
  for (const d of process.env.D.split(',')) for (const [n, o] of [['L', { width: 900, height: 900 }], ['P', { theme: 'dark', width: 390, height: 844 }]]) {
    const p = await open('glass-' + d, o); await p.waitForTimeout(1500)
    await p.screenshot({ path: `${__dirname}/pic-${d}-${n}.png` }); ok(d + n, true)
    await p.close?.()
  }
}
