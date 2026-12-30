module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 560, height: 480 }
  await c('HS open rtl width', 'HS', { open: true, side: 'right' }, [[{ '@dir': 'rtl', '@lang': 'ar' }, 200],  [{ cls: 'w-64', '@width': 400 }, 2000]], { o })
  await c('HS open above grows', 'HS', { open: true }, [[{ above: 60 }, 2000]], { o })
  await c('HS shut open', 'HS', { open: true, x: 100, y: 0 }, [[{ open: false }, 100], [{ open: true }, 80], [{ open: false, hidden: 1 }, 200], [{ hidden: 0, open: true }, 2000]], { o })
}
