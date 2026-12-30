module.exports = async (x) => { const L = require('./lib.js')('a', x), c = L.case, o = { width: 460, height: 400 }, w = [[{ hidden: 0 }, 2500]], f = { hidden: 1, fade: 1 }
  await c('VL comes', 'VL', { ...f, cls: 'h-72 w-80' }, w, { o })
  await c('WC comes', 'WC', { ...f, active: 0 }, w, { o })
  await c('FD comes', 'FD', { ...f, active: 'Pack', data: 'b' }, w, { o })
}
