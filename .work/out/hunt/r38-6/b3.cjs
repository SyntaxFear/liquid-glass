module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 480, height: 420 }
  await c('FP value size disabled hidden', 'FP', {}, [[{ size: 'lg', disabled: true, value: null }, 100], [{ size: 'sm', disabled: false, value: 'Courier New', hidden: 1 }, 150], [{ hidden: 0, '@dir': 'rtl', '@theme': 'dark' }, 2200]])
  await c('FP open fonts change', 'FP', { fonts: ['Arial', 'Georgia', 'Verdana'], suggested: ['Verdana'] }, [[{ '@theme': 'dark' }, 2000]], { o, wait: 1500, then: async (p) => { await p.getByRole('combobox').click(); await p.waitForTimeout(1500); await p.mouse.move(2, 400) } })
  await c('LS open languages lang', 'LS', { open: true, value: 'de' }, [[{ languages: ['en', 'fr', 'he'], value: 'fr' }, 200], [{ '@lang': 'he', '@dir': 'rtl' }, 2500]], { o })
  await c('LS props', 'LS', { value: 'de' }, [[{ display: 'code', size: 'lg', variant: 'plain' }, 100], [{ value: 'pt-BR', display: 'icon' }, 100], [{ display: 'name', size: 'sm', variant: 'glass', '@theme': 'dark' }, 2200]])
}
