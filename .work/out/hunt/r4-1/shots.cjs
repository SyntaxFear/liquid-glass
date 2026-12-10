process.env.BARS = '1'
const o = __dirname + '/'
module.exports = async ({ open }) => {
  for (const [f, w, h, x] of [['signup', 520, 1000], ['checkout', 700, 1100], ['settings', 640, 1000], ['bar', 420, 1150], ['dialog&on', 700, 800], ['sheet&on', 390, 844, { phone: true }], ['side&on', 900, 800]].filter((x) => !process.env.ONLY || process.env.ONLY.split(',').includes(x[0]))) { const t0 = Date.now()
    const p = await open('forms&f=' + f, { theme: 'dark', width: w, height: h, ...x }); await p.waitForTimeout(1500)
    await p.screenshot({ path: o + 's-' + f.replace('&on', '') + '.png', fullPage: !/on/.test(f) }); await p.close(); console.log(f, Date.now() - t0)
  }
}
