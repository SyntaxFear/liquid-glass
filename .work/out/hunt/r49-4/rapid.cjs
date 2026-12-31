// Somebody impatient: ten taps of 80 ms on the main button, 150 ms apart, in each layer.
const { kit } = require('./lib.cjs')
module.exports = async (x) => { const { ok } = x
 const all = [['glass-product-card-options', /add/i], ['glass-product-card-basic', /add/i], ['glass-address-input-form', /^Sav/], ['Sign', /Google/], ['glass-code-editor-basic', /copy/i]]
 for (const how of (process.env.HOW || 'Sheet,Dialog,Popover').split(',')) for (const [id, n] of all) { const p = await kit(x, id, how); const b = p.inn.getByRole('button', { name: n }).last(); await b.scrollIntoViewIfNeeded(); if (id.includes('address')) for (const [k, v] of [['line1', '1 Quay'], ['city', 'Bristol'], ['postalCode', 'BS1 5TR']]) await p.inn.locator(`[data-address=${k}] input`).first().fill(v)
  await b.scrollIntoViewIfNeeded(); const [X, Y] = await p.mid(b); let at = 0; for (let i = 1; i <= 12 && !at; i++) { await p.hold(X, Y, 80, 150); if (/outside/.test(await p.shut())) at = i } ok(`${id} in ${how}: twelve quick taps`, !at, 'shut at tap ' + at); await p.done() } }
