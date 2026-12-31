const { pics } = require('./lib.js')
module.exports = async (x) => { const { settle } = x
  await pics(x, 'a/FolTransition', async (p, n) => { const b = p.locator('[aria-pressed]'); for (let i = 0; i < 3; i++) { n === 'light' ? await b.tap() : await b.click(); await settle(p, 60) } await p.mouse.move(700, 500) })
}
