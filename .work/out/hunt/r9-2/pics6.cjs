// K=before|after: the pictures of round 15's repairs.
module.exports = async ({ open }) => { const k = process.env.K, w = (p, n) => p.waitForTimeout(n), D = '/tmp/p15/'
  await Promise.all([
    open('Three', { width: 390, height: 230, wait: 5000 }).then((p) => p.screenshot({ path: `${D}three-${k}.png` })),
    open('InPopover', { width: 390, height: 520, wait: 2500 }).then(async (p) => { await p.getByRole('button', { name: 'Pick' }).click(); await w(p, 9000); await p.screenshot({ path: `${D}cal-${k}.png` }) }),
    open('TwoParts', { width: 330, height: 280, wait: 6000 }).then((p) => p.screenshot({ path: `${D}acc-${k}.png` })),
  ])
}
