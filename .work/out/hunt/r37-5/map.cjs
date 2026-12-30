module.exports = async ({ open, ok, settle }) => {
 for (const touch of [false, true]) { const p = await open('app/App', { nogl: true, width: touch ? 390 : 1280, height: 844, touch }); const cdp = await p.context().newCDPSession(p)
 const ev = (f, a) => p.evaluate(f, a), go = async (s) => { await ev((s) => (location.hash = s), s); await settle(p, 900) }, v = () => ev(() => JSON.stringify(window.view))
 const swipe = async (x, y, X, Y, n = 8) => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= n; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + ((X - x) * i) / n, y: y + ((Y - y) * i) / n }] }); await settle(p, 16) } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await settle(p, 1500) }
 const drag = async (x, y, X, Y) => { if (touch) return swipe(x, y, X, Y); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(X, Y, { steps: 8 }); await p.mouse.up(); await settle(p, 1500) }
 await go('/stays'); const b = await p.locator('[aria-label=Houses]').first().boundingBox(); console.log(touch ? 'finger' : 'mouse', b.y)
 await drag(b.x + 60, b.y + 120, b.x + 180, b.y + 150); console.log('1', await v()); await drag(b.x + 60, b.y + 120, b.x + 180, b.y + 150); console.log('2', await v())
 await p.getByRole('button', { name: /Pier House/ }).last().click(); await settle(p, 1500); console.log('list', await v()); await drag(b.x + 60, b.y + 120, b.x + 180, b.y + 150); console.log('3', await v())
 await p.getByRole('button', { name: 'Zoom in' }).click(); await settle(p, 900); console.log('in', await v()); if (!touch) { await p.mouse.move(b.x + 100, b.y + 150); await p.mouse.wheel(0, 300); await settle(p, 900); console.log('wheel', await v(), await ev(() => scrollY)) }
 await p.screenshot({ path: process.env.DIR + `/map-${touch}.png` }); await p.done() } }
