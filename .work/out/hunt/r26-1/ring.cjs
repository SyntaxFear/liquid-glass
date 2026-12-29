// After a wrong PIN by finger or mouse (the pad is `disabled` while it is asked) the last digit must not stand there with the focus ring; by the keys it must.
module.exports = async ({ open, ok, settle }) => {
  for (const touch of [true, false]) { const p = await open('ring/Pin', { nogl: true, touch, width: 390 }); const st = () => p.evaluate(() => { const a = document.activeElement; return `${a.dataset.glassKey ?? a.tagName} ${a.matches(':focus-visible') ? 'ring' : 'no ring'}` })
    for (const n of '1234') { const k = p.locator(`[data-glass-key="${n}"]`); if (touch) await k.tap(); else await k.click() } await settle(p, 900); const a = await st(); ok(`wrong PIN ${touch ? 'by finger' : 'by mouse'}: no ring`, a === '4 no ring', a)
    await p.keyboard.type('1234'); await settle(p, 900); const b = await st(); ok('then typed: the ring is seen', b === '4 ring', b); await p.done() }
  const p = await open('ring/Pin', { nogl: true }); await p.locator('[data-glass-key="1"]').focus(); await p.keyboard.type('1234'); await settle(p, 900); const c = await p.evaluate(() => document.activeElement.matches(':focus-visible')); ok('by keys alone: the ring is seen', c); await p.done()
}
