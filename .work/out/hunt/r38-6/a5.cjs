module.exports = async (x) => { const L = require('./lib.js')('a', x), c = L.case
  await c('FD active data swapped rtl', 'FD', { active: 'Pack' }, [[{ data: 'b' }, 150], [{ '@dir': 'rtl', '@lang': 'ar' }, 2600]])
  await c('FD orientation and back emptied', 'FD', {}, [[{ o: 'horizontal' }, 200], [{ o: 'vertical', data: 'none' }, 150], [{ data: 'b', o: 'horizontal' }, 2600]])
  await c('FD hidden narrow dark active', 'FD', { data: 'b', active: 'Send' }, [[{ hidden: 1 }, 100], [{ '@width': 400, '@theme': 'dark' }, 200], [{ hidden: 0, above: 60 }, 2600]])
  await c('FD horizontal to vertical active', 'FD', { data: 'b', active: 'Pack', o: 'horizontal' }, [[{ o: 'vertical' }, 2600]])
}
