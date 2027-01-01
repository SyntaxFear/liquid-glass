module.exports = async ({ open, ok, settle }) => { for (const touch of [false, true]) { for (const s of ['Flow', 'Radar', 'Scatter']) { const p = await open('step/' + s, { nogl: true, width: 700, height: 700, touch }), at = () => p.locator('[data-s]').innerText(), hit = (l) => (touch ? l.tap() : l.click()); const seen = []
 for (let i = 0; i < 3; i++) { await hit(p.getByRole('button', { name: 'Next' })); await settle(p, 250); seen.push(await at()) }
 ok(`${s}${touch ? ' touch' : ''}: Next goes on from the step the page has put there`, seen.join() === 'Look,Answer,Done', seen.join())
 // What a hand reads is put away by a press elsewhere, as before
 const b = await p.getByRole('slider').boundingBox(); if (touch) { await p.touchscreen.tap(b.x + b.width / 2, b.y + 30); await settle(p, 400); const r = await at(); await p.touchscreen.tap(650, 650); await settle(p, 300); ok(`${s} touch: read by a finger (${r}), a tap elsewhere puts it away`, (await at()) === 'none', await at()) }
 await p.done() }
 const p = await open('step/Own', { nogl: true, width: 700, height: 700, touch }); await p.mouse.click(650, 650); await settle(p, 300); ok('Own: a press elsewhere puts it away', (await p.evaluate(() => JSON.stringify(window.heard))) === '[null]', await p.evaluate(() => JSON.stringify(window.heard))); await p.done() } }
