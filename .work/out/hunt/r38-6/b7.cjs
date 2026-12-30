module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 520, height: 440 }, v = { lat: 38.2, lng: -33, zoom: 12 }
  await c('MP value there and back selected', 'MP', { value: v, selected: '0' }, [[{ value: { ...v, zoom: 15 } }, 200], [{ value: { lat: 38.25, lng: -33.02, zoom: 11 }, data: 'b', selected: '1' }, 200], [{ value: v, shapes: 'a' }, 2600]], { o })
  await c('MP emptied filled', 'MP', { data: 'none' }, [[{ data: 'a' }, 300], [{ '@theme': 'dark' }, 2500]], { o })
  await c('MP from start none then selected', 'MP', { data: 'none', selected: '1' }, [[{ data: 'b' }, 2500]], { o })
  await c('MP hidden width rtl', 'MP', { selected: '1' }, [[{ hidden: 1 }, 200], [{ '@width': 380 }, 200], [{ hidden: 0, '@dir': 'rtl', '@lang': 'ar' }, 2500]], { o })
}
