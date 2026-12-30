module.exports = async ({ open, ok }) => {
  for (const width of [360, 700, 1280]) {
    const p = await open('cls/All', { nogl: true, width, wait: 5000, height: 900 })
    const odd = await p.evaluate(() => [...document.querySelectorAll('[data-k]')].flatMap((b) => { const own = b.children[0].getBoundingClientRect(), d = b.nextElementSibling.children[0].getBoundingClientRect(), box = b.getBoundingClientRect(); const [n] = b.dataset.k.split('|'); const fit = ['slots', 'wheel', 'radial'].includes(n); const r = Math.round; const bad = fit ? own.right > innerWidth + 0.5 && !(own.width <= 306 && d.right < own.right && b.dataset.k.includes('ml')) : Math.abs(own.left - d.left) > 1.5 || Math.abs(own.right - d.right) > 1.5; return bad ? [`${b.dataset.k}: ${r(own.left)}-${r(own.right)} div ${r(d.left)}-${r(d.right)}`] : [] }))
    console.log(width, odd.length); console.log(odd.join('\n')); await p.done()
  }
}
