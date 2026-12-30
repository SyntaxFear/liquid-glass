module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case
  await c('QL index files dir', 'QL', { open: true, index: 0 }, [[{ index: 2 }, 100], [{ data: 'b', index: 0 }, 200], [{ '@dir': 'rtl', '@lang': 'ar' }, 2500]])
  await c('QL shut and open again dark narrow', 'QL', { open: true, index: 1 }, [[{ open: false }, 150], [{ '@theme': 'dark', '@width': 420 }, 600], [{ open: true, index: 3 }, 2600]])
  await c('QL open while closing', 'QL', { open: true, index: 0 }, [[{ open: false }, 120], [{ open: true }, 2600]])
}
