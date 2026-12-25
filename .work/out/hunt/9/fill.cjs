module.exports = async ({ open, browser }) => {
  // The real thing: Chromium's own autofill of a card number, through the protocol; a card field is only a text field.
  const p = await open('glass-field-basic,glass-password-input-basic,glass-input-group-basic,glass-phone-input-basic,glass-native-select-basic,glass-textarea-basic', { theme: process.env.THEME || 'light', width: 700, height: 1500 })
  const c = await p.context().newCDPSession(p)
  await c.send('DOM.enable'); await c.send('CSS.enable'); const { root } = await c.send('DOM.getDocument', { depth: -1 })
  const { nodeIds } = await c.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-stage] input:not([aria-hidden=true]), [data-stage] select,[data-stage] textarea' })
  for (const n of nodeIds) for (const k of ['autofill', '-webkit-autofill']) try { await c.send('CSS.forcePseudoState', { nodeId: n, forcedPseudoClasses: [k] }); console.log(k, 'ok') ; break } catch (e) { console.log(k, e.message.slice(0, 90)) }
  await p.evaluate(() => { for (const e of document.querySelectorAll('[data-stage] input,[data-stage] textarea')) { const s = getComputedStyle(e); console.log(s.backgroundColor) } })
  const r = await p.evaluate(() => [...document.querySelectorAll('[data-stage] input,[data-stage] select,[data-stage] textarea')].map((e) => { const s = getComputedStyle(e); return [e.closest('[data-stage]').dataset.stage, e.type, e.matches(':autofill'), s.backgroundColor, s.color, s.height].join(' ') }))
  console.log(r.join('\n'))
  await p.screenshot({ path: __dirname + '/fill.png', fullPage: true })
}
