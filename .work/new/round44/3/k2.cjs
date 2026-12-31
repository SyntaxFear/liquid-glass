module.exports = async ({ open, ok, settle }) => {
  const p = await open('k2/Clock', { nogl: true }), cdp = await p.context().newCDPSession(p)
  await p.evaluate(() => { Error.stackTraceLimit = 60; window.log = []; for (const e of document.querySelectorAll('input:not([type=hidden])')) { const d = Object.getOwnPropertyDescriptor(e, 'value') ?? Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); Object.defineProperty(e, 'value', { configurable: true, get() { return d.get.call(this) }, set(v) { const was = d.get.call(this); if (v.length < was.length) window.log.push(`${window.event?.type} ${was} > ${v} ` + new Error().stack.split('\n').slice(2, 60).map((x) => x.trim().split(' ')[1]).join('<')); d.set.call(this, v) } }) } })
  const key = (k) => cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, text: k, windowsVirtualKeyCode: k.charCodeAt(0) }).then(() => cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, windowsVirtualKeyCode: k.charCodeAt(0) }))
  for (const [name, sel, keys, want] of [['card', 'input[autocomplete=cc-number]', '42424242', /^4242 4242/], ['mask', '[aria-label=Mask]', '55512345', /^\(555\) 123-45/], ['plain', '[aria-label=Plain]', 'abcdefgh', /^abcdefgh$/], ['phone', '[aria-label=Phone]', '20155501', /^\D*201\D*555\D*01/]]) {
    const i = p.locator(sel); await i.click(); await settle(p, 200)
    for (const k of keys) { p.evaluate(() => void setTimeout(() => { window.tick(); const e = performance.now() + 60; while (performance.now() < e); })); await settle(p, 25); await key(k); await settle(p, 60) }
    await settle(p, 300); const v = await i.inputValue(); ok(`${name}: the clock counts as a key goes down`, want.test(v), v)
  }
  console.log((await p.evaluate(() => window.log.slice(0, 1).join('\n'))).slice(0, 1800)); await p.done()
}
