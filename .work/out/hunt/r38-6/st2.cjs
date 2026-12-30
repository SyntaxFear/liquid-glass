module.exports = async (x) => { const L = require('./lib.js')('st', x), c = L.case, o = { width: 440, height: 420 }
  await c('SV reordered dark rtl', 'SV', { open: true, person: 'mateo', '@theme': 'light' }, [[{ data: 'turned' }, 200], [{ '@theme': 'dark' }, 200], [{ '@dir': 'rtl', '@lang': 'ar' }, 2000]], { o })
  await c('SV phone turned with a foot', 'SV', { open: true, '@width': 440, '@height': 700 }, [[{ actions: 1 }, 200], [{ '@width': 800, '@height': 500 }, 2000]], {})
  await c('SV shut and open, story taken', 'SV', { open: true }, [[{ open: false }, 120], [{ open: true }, 200], [{ data: 'one' }, 2000]], { o })
}
