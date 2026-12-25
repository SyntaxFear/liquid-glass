module.exports = async ({ open }) => { const k = process.env.K
  for (const [d, o] of [['Pages', { width: 660, height: 130 }]]) { const p = await open(d, o); await p.screenshot({ path: `/tmp/p/${d}-${k}.png` }) }

}
