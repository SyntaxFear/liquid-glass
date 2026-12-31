const { pics } = require('./lib.js')
module.exports = async (x) => { const { settle } = x
  await pics(x, 'a/DraTransition', async (p, n) => { const h = await p.evaluate(() => { const e = [...document.querySelectorAll('[data-glass-drawing] *')].filter((e) => e.clientHeight > 200).at(-1).getBoundingClientRect(); return [e.x, e.y] }); for (let k = 0; k < 3; k++) { await p.mouse.move(h[0] + 40, h[1] + 50 + k * 50); await p.mouse.down(); for (let i = 1; i < 14; i++) await p.mouse.move(h[0] + 40 + i * 18, h[1] + 50 + k * 50 + 12 * Math.sin(i)); await p.mouse.up() } await p.keyboard.press('Control+z') })
}
