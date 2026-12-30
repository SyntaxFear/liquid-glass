module.exports = async (x) => { const L = require('./lib.js')('b', x), c = L.case, o = { width: 440, height: 400 }
  const over = async (p) => { await p.mouse.move(60, 60); await p.waitForTimeout(300); await p.mouse.move(270, 60); await p.waitForTimeout(500) }, off = async (p) => p.mouse.move(420, 390)
  await c('FC bare back', 'FC', { variant: 'bare', '@theme': 'dark' }, [[{ flipped: true }, 200], [{ hidden: 1 }, 200], [{ hidden: 0, flipped: false }, 1800]], { o })
  await c('TC leaned, changed, left', 'TC', {}, [[over, 50], [{ tilt: 18, text: 'Three nights, two trains, one long lunch by the river and a walk.', '@theme': 'dark' }, 200], [{ cls: 'w-80 p-5', depth: 60 }, 200], [off, 1800]], { o })
  await c('TC leaned variant hidden', 'TC', { variant: 'bare' }, [[over, 50], [{ variant: 'glass' }, 200], [{ hidden: 1 }, 200], [off, 50], [{ hidden: 0, '@dir': 'rtl' }, 1800]], { o })
}
