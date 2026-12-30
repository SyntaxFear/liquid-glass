module.exports = async (x) => { const L = require('./lib.js')('st', x), c = L.case, o = { width: 440, height: 420 }
  await c('WT tone under the lens', 'WT', {}, [[{ tone: 'red' }, 1500]], { o })
  await c('FT tone under the lens', 'FT', { icon: 1 }, [[{ tone: 'red' }, 1500]], { o })
}
