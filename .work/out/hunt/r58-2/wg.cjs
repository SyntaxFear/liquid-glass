const D = __dirname.replace(/run-.*$/, ''), S = require('./lib.cjs')
module.exports = async ({ open, settle }) => { const t = process.env.TH || 'light', p = await open('wind/App', { width: 1100, height: 760, theme: t, wait: 3500 }); const b = (n) => p.getByRole('button', { name: n })
 const q = await p.getByRole('slider', { name: 'Marks of North 1' }).boundingBox(); await p.mouse.move(q.x + q.width * .6, q.y + 100, { steps: 4 }); await settle(p, 1500); await p.screenshot({ path: D + `g-${t}4.png` })
 await b('North 1').first().click(); await settle(p, 1800); await p.screenshot({ path: D + `g-${t}5.png` }); await p.keyboard.press('Escape'); await settle(p, 800)
 await p.getByRole('navigation').getByRole('button', { name: 'Crew' }).click(); await settle(p, 900); await p.getByRole('treeitem', { name: /Jonas/ }).click(); await settle(p, 1500); const h = await b('Hold to hand over').boundingBox(); await p.mouse.move(h.x + 40, h.y + 15); await p.mouse.down(); await settle(p, 650); await p.screenshot({ path: D + `g-${t}6.png` }); await p.mouse.up()
 await p.getByRole('navigation').getByRole('button', { name: 'Climb' }).click(); await settle(p, 900); await b('Start').click(); await settle(p, 500); await b('Lap').click(); await settle(p, 1200); await b(/Manual/).click(); await settle(p, 3500); await p.screenshot({ path: D + `g-${t}7.png` })
 await p.done() }
