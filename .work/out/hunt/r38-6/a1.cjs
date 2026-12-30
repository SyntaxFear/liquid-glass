module.exports = async (x) => { const L = require('./lib.js')('a', x), c = L.case
  await c('VL emptied and filled', 'VL', {}, [[{ data: 'none' }, 150], [{ data: 'many' }, 150], [{ data: 'none' }, 2200]])
  await c('VL three after many scrolled', 'VL', {}, [[(p) => p.evaluate(() => (document.querySelector('[data-slot=scroll-area-viewport]').scrollTop = 40000)), 500], [{ data: 'three' }, 2400]])
  await c('VL variant panel bare panel', 'VL', {}, [[{ variant: 'bare' }, 300], [{ variant: 'panel' }, 2400]])
  await c('VL dark and rtl', 'VL', { long: 1 }, [[{ '@theme': 'dark' }, 200], [{ '@dir': 'rtl', '@lang': 'ar' }, 2500]])
  await c('VL hidden above width ground', 'VL', { cls: 'h-96 w-full' }, [[{ hidden: 1 }, 500], [{ '@width': 420 }, 200], [{ hidden: 0, above: 60 }, 300], [{ ground: 'b' }, 2600]])
}
