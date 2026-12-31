const zlib = require('zlib')
module.exports = async ({ open, ok, settle }) => {
  for (const theme of ['light', 'dark']) { const p = await open('bead/Colours', { theme, wait: 2500, width: 600, height: 420 }); await p.evaluate(() => scrollTo(0, 1800)); await settle(p, 2500); await p.screenshot({ path: `/home/user/liquid-glass/.work/out/hunt/r50-7/bead-${process.env.TAG || 'now'}-${theme}.png` }); console.log(await p.evaluate(() => [...document.querySelectorAll('[data-c]')].map((e) => e.dataset.c + ' ' + e.hasAttribute('data-shown') + ' ' + !!e.querySelector('canvas')).join(' | '))); await p.done() }
  ok('done', true)
}
