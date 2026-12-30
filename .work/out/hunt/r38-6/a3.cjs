module.exports = async (x) => { const L = require('./lib.js')('a', x), c = L.case
  await c('WC active height hidden', 'WC', { active: 2 }, [[{ height: 420 }, 150], [{ hidden: 1 }, 200], [{ hidden: 0, above: 80 }, 2500]])
  await c('WC active swapped', 'WC', { active: 0 }, [[{ active: 3 }, 100], [{ active: 1 }, 100], [{ data: 'b', active: 2 }, 2500]])
  await c('TL emptied filled doubled', 'TL', { filterable: 1 }, [[{ data: 'none' }, 150], [{ data: 'many', value: ['v3', 'v50'] }, 150], [{ data: 'b', value: ['tea'] }, 2200]])
  await c('TL size disabled rtl', 'TL', {}, [[{ size: 'lg', disabled: 1 }, 200], [{ '@dir': 'rtl', '@lang': 'ar' }, 200], [{ size: 'sm', disabled: 0 }, 2300]])
  await c('TL narrow dark', 'TL', { filterable: 1 }, [[{ '@width': 400 }, 200], [{ '@theme': 'dark' }, 2300]])
  await c('TL moved by hand', 'TL', {}, [[async (p) => { await p.getByRole('option', { name: 'Coffee' }).click(); await p.getByRole('option', { name: 'Projector' }).click(); await p.getByRole('button', { name: 'Add' }).click(); await p.mouse.move(2, 690); await p.evaluate(() => document.activeElement.blur()) }, 300], [{ value: ['projector', 'coffee', 'tea'] }, 2400]])
}
