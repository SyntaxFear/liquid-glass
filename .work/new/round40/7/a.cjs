// The room at the edges you give a card of the stack (`cardClassName`) is the one it has.
const WANT = { 'p-0': 0, 'p-1': 4, 'p-2': 8, 'p-4': 16, 'p-6': 24, 'p-8': 32 }
module.exports = async ({ open, ok }) => { const p = await open('a/Pad', { nogl: true }); const r = await p.evaluate(() => [...document.querySelectorAll('[data-c]')].map((e) => [e.dataset.c, getComputedStyle(e.querySelector('[data-inside]').parentElement).padding])); console.log(r); for (const [c, pad] of r) { const w = WANT[c.trim()]; if (w !== undefined) ok(`${c}: ${pad}`, pad === `${w}px`) } await p.done() }
