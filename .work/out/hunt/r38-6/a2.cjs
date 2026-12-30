module.exports = async (x) => { const L = require('./lib.js')('a', x), c = L.case
  await c('VL hidden above width', 'VL', { cls: 'h-96 w-full' }, [[{ hidden: 1 }, 400], [{ '@width': 420 }, 200], [{ hidden: 0, above: 60 }, 2400]])
  await c('WC emptied while moving', 'WC', {}, [[{ data: 'b' }, 120], [{ data: 'none' }, 120], [{ data: 'a' }, 2800]])
  await c('WC active, other data, rtl', 'WC', { active: 1 }, [[{ data: 'b' }, 200], [{ '@dir': 'rtl', '@lang': 'ar' }, 200], [{ data: 'ar' }, 3000]], { wait: 2600 })
  await c('WC active narrow dark', 'WC', { active: 0 }, [[{ '@width': 400 }, 150], [{ '@theme': 'dark' }, 3000]])
  await c('WC active height hidden', 'WC', { active: 2 }, [[{ height: 420 }, 150], [{ hidden: 1 }, 200], [{ hidden: 0, above: 80 }, 3000]])
  await c('WC active swapped', 'WC', { active: 0 }, [[{ active: 3 }, 100], [{ active: 1 }, 100], [{ data: 'b', active: 2 }, 3000]])
}
