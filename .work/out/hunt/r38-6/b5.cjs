module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 560, height: 480 }
  await c('HS open moved side', 'HS', { open: true }, [[{ x: 80, y: 20, side: 'left' }, 200], [{ x: 10, y: 80, side: 'top', long: 1 }, 1800]], { o })
  await c('HS open rtl width above', 'HS', { open: true, side: 'right' }, [[{ '@dir': 'rtl', '@lang': 'ar' }, 200], [{ above: 60 }, 200], [{ cls: 'w-64', '@width': 400 }, 2000]], { o })
  await c('HS open grows shrinks dark', 'HS', { open: true, long: 1, card: 'w-80' }, [[{ long: 0, card: 'w-48', '@theme': 'dark' }, 200], [{ mark: '3', align: 'start' }, 2000]], { o })
  await c('HS shut open', 'HS', { open: true, x: 100, y: 0 }, [[{ open: false }, 100], [{ open: true }, 80], [{ open: false, hidden: 1 }, 200], [{ hidden: 0, open: true }, 2000]], { o })
}
