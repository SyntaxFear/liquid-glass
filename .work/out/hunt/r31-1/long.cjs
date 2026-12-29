module.exports = async ({ open, ok, settle }) => {
  for (const x of [195, 25]) { const p = await open('long/Long', { nogl: true, width: 390, height: 700, touch: true }); await p.getByRole('button', { name: 'How it goes' }).tap(); await settle(p, 900)
  const info = () => p.evaluate(() => { const d = document.querySelector('[role=dialog]'); return [d, ...d.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 100).map((e) => [e.className?.slice?.(0, 90), e.scrollTop, e.scrollHeight, e.clientHeight, getComputedStyle(e).overflowY, getComputedStyle(e).touchAction]) })
  console.log(x, JSON.stringify(await info()))
  const c = await p.context().newCDPSession(p); const T = (type, y) => c.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await T('touchStart', 600); for (let y = 595; y > 200; y -= 10) { await T('touchMove', y); await settle(p, 16) } await T('touchEnd'); await settle(p, 900)
  console.log(JSON.stringify(await info())); await p.mouse.move(x, 400); await p.mouse.wheel(0, 200); await settle(p, 500); console.log(JSON.stringify(await info())); await p.done() }
}
