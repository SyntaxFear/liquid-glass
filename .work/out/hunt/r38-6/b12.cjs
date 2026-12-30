module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 480, height: 420 }
  await c('MP props', 'MP', { selected: '1', data: 'b', value: { lat: 38.2, lng: -33, zoom: 12 } }, [[{ fixed: true, attr: 'Ours' }, 200], [{ controls: false, cluster: false, min: 11, max: 11 }, 300], [{ fixed: false, controls: true, cls: 'h-56 w-72' }, 2400]], { o })
  const turnIt = async (p) => { await p.locator('[data-flip-card] button').first().click({ force: true }) }
  await c('FC flipped there and back size', 'FC', { flipped: false }, [[{ flipped: true }, 150], [{ flipped: false }, 120], [{ flipped: true, cls: 'h-40 w-80 p-5' }, 2600]], { o })
  await c('FC bare to glass dark rtl', 'FC', { flipped: true, variant: 'bare' }, [[{ variant: 'glass' }, 150], [{ '@theme': 'dark', '@dir': 'rtl' }, 150], [{ flipped: false }, 2600]], { o })
}
