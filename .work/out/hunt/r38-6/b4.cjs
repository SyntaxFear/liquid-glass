module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 480, height: 480 }
  await c('LS props', 'LS', { value: 'de' }, [[{ display: 'code', size: 'lg', variant: 'plain' }, 100], [{ value: 'pt-BR', display: 'icon' }, 100], [{ display: 'name', size: 'sm', variant: 'glass', '@theme': 'dark' }, 2200]], { o })
  await c('AF items', 'AF', {}, [[{ data: 'none' }, 100], [{ data: 'b' }, 100], [{ data: 'back' }, 100], [{ data: 'a', size: 'lg' }, 1800]], { o })
  await c('AF hold dir days', 'AF', { hold: true }, [[{ data: 'b' }, 500], [async (p) => p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /new/.test(b.textContent)).click()), 300], [{ '@dir': 'rtl', '@lang': 'ar', days: false }, 300], [{ hold: false, '@theme': 'dark' }, 2000]], { o })
}
