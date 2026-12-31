// The same for any GlassButton whose icon the page changes while a finger is on it.
const L = require('./lib.cjs')
module.exports = async ({ open, ok, settle }) => { for (const S of ['Sheet', 'Dialog']) { const p = await open('cp/' + S, { nogl: true, touch: true, width: 390, height: 760 }), f = await L.finger(p); const got = []
 for (const k of [0, 1]) { await settle(p, 800); await p.evaluate(() => { window.swap = 50; shut.length = 0 }); const [, y, b] = await f.mid('[data-play]'), s = await f.mid('[data-play] svg'); await f.tap(s[0], s[1], 110); await settle(p, 400); got.push(await L.shut(p)); if (got[k]) await p.reload(); }
 ok(S + ': a GlassButton whose icon changes under the finger leaves it open', !got.join(''), got.join()); await p.done() } }
