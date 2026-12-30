module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 440, height: 400 }
  const over = async (p) => { await p.mouse.move(60, 60); await p.waitForTimeout(300); await p.mouse.move(270, 60); await p.waitForTimeout(500) }, off = async (p) => p.mouse.move(420, 390)
  await c('TC leaned variant hidden', 'TC', { variant: 'bare' }, [[over, 50], [{ variant: 'glass' }, 200], [{ hidden: 1 }, 200], [off, 50], [{ hidden: 0, '@dir': 'rtl' }, 1800]], { o })
}
