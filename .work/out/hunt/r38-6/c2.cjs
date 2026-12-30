module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 460, height: 400 }, w = [[{ hidden: 0 }, 2500]], f = { hidden: 1, fade: 1 }
  await c('MP comes', 'MP', { ...f, selected: '1' }, w, { o })
  await c('FC comes', 'FC', { ...f, flipped: true }, w, { o })
  await c('HS comes open', 'HS', { ...f, open: true }, w, { o })
}
