// K=before|after: the pictures of round 14's repairs.
module.exports = async ({ open }) => { const k = process.env.K, w = (p, n) => p.waitForTimeout(n), D = '/tmp/p14/'
  let p = await open('FootSlide', { width: 390, height: 260, wait: 3500 }); await p.screenshot({ path: `${D}slide-${k}.png` })
  p = await open('TwoSay', { width: 390, height: 190, wait: 1500 }); await p.getByText('say').click(); await p.waitForFunction(() => getComputedStyle(document.querySelector('[data-glass-toast]')).opacity === '1', null, { timeout: 60000 }); await w(p, 3000); await p.screenshot({ path: `${D}toast-${k}.png` })
  p = await open('Dotted', { width: 390, height: 120, wait: 3500 }); await p.screenshot({ path: `${D}dot-${k}.png` })
  p = await open('Birthday', { width: 390, height: 260, wait: 3000 }); await p.screenshot({ path: `${D}reel-${k}.png` })
  p = await open('Counted', { width: 390, height: 230, wait: 3500 }); await p.screenshot({ path: `${D}count-${k}.png` })
}
