// A form refused by the server: the focus is on something that is seen.
const L = require('./lib.cjs')
module.exports = async ({ open, ok }) => { for (const s of ['All', 'Some', 'Filter', 'Box', 'Boxes', 'Words', 'Sign']) { const p = await open('tl/' + s, { nogl: true }); await p.getByRole('button', { name: 'Send' }).focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900)
 const f = await L.foc(p), w = await p.evaluate(() => { const r = document.activeElement.getBoundingClientRect(); return r.width > 10 && getComputedStyle(document.activeElement).opacity !== '0' && document.activeElement !== document.body }); ok(`${s}: the focus is seen`, w, f); await p.done() } }
