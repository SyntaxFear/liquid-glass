module.exports = async ({ open, ok, settle }) => {
  const O = process.env.ONLY, on = (n) => !O || O.split(',').includes(n)
  const g = (p, n) => p.evaluate((n) => window[n] ?? [], n)
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a.getAttribute('aria-label') || a.textContent.slice(0, 30) || a.tagName })
  const cam = (p) => p.evaluate(() => { window.asks = []; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async (q) => { window.asks.push(q); const s = window.room(), [t] = s.getVideoTracks(); t.getSettings = () => ({ deviceId: q.video.deviceId?.exact ?? 'a', facingMode: 'user' }); return s }, enumerateDevices: async () => ['a', 'b'].map((deviceId) => ({ kind: 'videoinput', deviceId })) } }) })
  let p
  if (on('scan')) {
    p = await open('a/ScanNative', { nogl: true, reduced: true }); await cam(p)
    await p.evaluate(() => { window.made = []; window.BarcodeDetector = class { constructor(o) { window.made.push(o) } static async getSupportedFormats() { return ['qr_code', 'ean_13', 'unknown'] } async detect() { return (window.codes ?? []).map((v) => ({ rawValue: v, format: 'ean_13', boundingBox: { x: 200, y: 100, width: 200, height: 100 } })) } } })
    ok('native attrs', await p.evaluate(() => { const e = document.querySelector('#sc'); return e.dataset.x === '1' && e.style.marginTop === '3px' }))
    await p.getByRole('button', { name: 'Start the camera' }).click(); await settle(p, 500)
    ok('formats to the browser reader', JSON.stringify(await g(p, 'made')) === '[{"formats":["ean_13"]}]', JSON.stringify(await g(p, 'made')))
    const a = (await g(p, 'asks'))[0]; ok('facing and constraints', a.video.facingMode.ideal === 'user' && a.video.frameRate === 15, JSON.stringify(a))
    await p.getByRole('button', { name: 'Use another camera' }).click(); await settle(p, 500); ok('other camera', (await g(p, 'asks'))[1].video.deviceId.exact === 'b')
    await p.evaluate(() => { window.codes = ['4006381333931'] })
    let first; for (let i = 0; i < 40 && !first; i++) { first = await p.evaluate(() => { const f = document.querySelector('[data-scanner-frame=code]'); return f ? JSON.stringify(f.getBoundingClientRect()) : null }); if (!first) await settle(p, 20) }
    await settle(p, 500); ok('reduced: the frame at once', first === await p.evaluate(() => JSON.stringify(document.querySelector('[data-scanner-frame=code]').getBoundingClientRect())), first)
    ok('read once', (await g(p, 'read')).length === 1); await p.done()

    p = await open('a/ScanLazy', { nogl: true }); await cam(p)
    ok('loaded only at Start', (await g(p, 'loaded')).length === 0); await p.getByRole('button', { name: 'Start the camera' }).click(); await settle(p, 400); ok('then loaded', (await g(p, 'loaded')).length === 1)
    await p.evaluate(() => { window.codes = ['A'] }); await settle(p, 2500); ok('stays: once', (await g(p, 'read')).length === 1)
    await p.evaluate(() => { window.codes = [] }); await settle(p, 1000); await p.evaluate(() => { window.codes = ['A'] }); await settle(p, 400); ok('away 1 s: not again', (await g(p, 'read')).length === 1)
    await p.evaluate(() => { window.codes = [] }); await settle(p, 1750); await p.evaluate(() => { window.codes = ['A'] }); await settle(p, 400); ok('away 1.75 s: again', (await g(p, 'read')).length === 2)
    await p.getByPlaceholder('Type the code').fill('A'); await p.keyboard.press('Enter'); await p.keyboard.type('A'); await p.keyboard.press('Enter'); ok('typed twice: twice, still on', (await g(p, 'read')).length === 4 && await p.locator('[data-view=on]').count() === 1)
    ok('h-80 is all of it', await p.evaluate(() => document.querySelector('[data-glass-scanner]').getBoundingClientRect().height === 320)); await p.done()

    p = await open('a/ScanForm', { nogl: true }); await cam(p)
    const txt = () => p.evaluate(() => document.querySelector('[data-glass-scanner]').innerText.replace(/\s+/g, ' ') + '|' + [...document.querySelectorAll('[data-glass-scanner] [aria-label]')].map((e) => e.ariaLabel) )
    const s = [await txt()]; await p.getByRole('button', { name: 'A4' }).click(); await settle(p, 400); s.push(await txt()); await p.evaluate(() => { window.codes = ['X1'] }); await settle(p, 500); s.push(await txt()); ok('labels', true, s.join(' // ')); 
    ok('no English left', !/scan|camera|code|light/i.test(s.join()), s.join())
    await p.getByPlaceholder('B3').fill('Q'); await p.keyboard.press('Enter'); ok('Enter: used, not sent', (await g(p, 'sent')).length === 0 && (await g(p, 'read')).at(-1).typed === true && (await g(p, 'read')).at(-1).format === 'unknown')
    await p.evaluate(() => { window.codes = [] }); await p.getByRole('button', { name: 'A8' }).click(); await settle(p, 400); await p.evaluate(() => window.off(true)); await settle(p, 200)
    ok('disabled: off, nothing enabled', await p.evaluate(() => !document.querySelector('video').srcObject && !document.querySelector('[data-glass-scanner] :is(button,input):enabled')), await txt()); await p.done()
  }
  if (on('pile')) {
    p = await open('a/Pile', { nogl: true }); const said = () => p.locator('[aria-live]').first().textContent()
    const box = async () => p.locator('h3:visible').first().boundingBox()
    const top = () => p.evaluate(() => document.querySelector('#pile [role=group]:not([inert]) h3')?.textContent)
    const drag = async (dx, steps, up = true) => { const b = await p.evaluate(() => { const r = document.querySelector('#pile [role=group]:not([inert])').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + 100 } }); await p.mouse.move(b.x, b.y); await p.mouse.down(); for (let i = 1; i <= steps; i++) { await p.mouse.move(b.x + dx * i / steps, b.y); await settle(p, 16) } if (up) await p.mouse.up() }
    ok('words', (await said()) === '1 von 5' && await p.getByRole('button', { name: 'Weiter' }).count() === 1 && await p.getByRole('button', { name: 'Zurück' }).count() === 1, await said())
    ok('room and corners', await p.evaluate(() => { const c = document.querySelector('#pile [data-glass-host]'); const s = getComputedStyle(c); return s.padding + s.borderRadius }) === '32px12px', await p.evaluate(() => { const s = getComputedStyle(document.querySelector('#pile [data-glass-host]')); return s.padding + s.borderRadius }))
    await drag(130, 5); await settle(p, 700); ok('flick right: next', (await top()) === 'Tip 1', await top())
    await drag(-130, 5); await settle(p, 700); ok('flick left: next', (await top()) === 'Tip 2', await top())
    await drag(40, 25); await settle(p, 700); ok('slow and short: back', (await top()) === 'Tip 2', await top())
    await drag(150, 10, false); await p.keyboard.press('Escape'); await settle(p, 100); await p.mouse.up(); await settle(p, 600); ok('Escape lays it back', (await top()) === 'Tip 2', await top())
    ok('drags press nothing', (await g(p, 'press')).length === 0); await p.getByRole('button', { name: 'B2' }).click(); ok('a press presses', (await g(p, 'press')).join() === '2')
    await p.getByRole('button', { name: 'B2' }).focus(); await p.keyboard.press('ArrowRight'); await settle(p, 500); ok('focus goes along', await p.evaluate(() => document.querySelector('#pile [role=group]:not([inert])').contains(document.activeElement)), await act(p))
    await p.keyboard.press('Home'); await settle(p, 500); ok('Home', (await top()) === 'Tip 0'); await p.keyboard.press('End'); await settle(p, 500); ok('End', (await top()) === 'Tip 4' && (await said()) === '5 von 5'); await p.keyboard.press('ArrowLeft'); await settle(p, 500); ok('Left', (await top()) === 'Tip 3')
    const n = (await g(p, 'v')).length; await p.evaluate(() => window.set([9, 8, 3, 4])); await settle(p, 400); ok('others before it: the same on top, not told', (await top()) === 'Tip 3' && (await g(p, 'v')).length === n && (await said()) === '3 von 4', await top() + await said())
    await p.evaluate(() => window.set([9, 8, 4])); await settle(p, 400); ok('taken out: the next', (await top()) === 'Tip 4', await top())
    await p.evaluate(() => window.set([])); await settle(p, 400); ok('empty', await p.getByText('Nichts').count() === 1); await p.done()
    p = await open('a/Many', { nogl: true }); ok('three in the page, begins at 3', await p.locator('[data-card]').count() === 3 && (await p.locator('[aria-live]').first().textContent()) === '4 of 200'); await p.done()
    p = await open('a/Loop', { nogl: true, dir: 'rtl' }); await p.keyboard.press('Tab'); ok('the pile is the stop', await p.evaluate(() => document.activeElement.getAttribute('aria-label')) === '1 of 4', await act(p)); await p.keyboard.press('ArrowRight'); await settle(p, 500); await p.keyboard.press('ArrowLeft'); await settle(p, 500); await p.keyboard.press('ArrowLeft'); ok('rtl and round', (await g(p, 'v')).join() === '3,0,1', (await g(p, 'v')).join()); ok('no buttons', await p.locator('button').count() === 0); await p.done()
    p = await open('a/Kept', { nogl: true }); await p.getByLabel('note').first().click(); await p.keyboard.type('ab'); await p.keyboard.press('ArrowLeft'); ok('a field keeps its arrows', (await g(p, 'v')).length === 0); await p.getByRole('button', { name: 'Next card' }).click(); await settle(p, 500); ok('value yours', (await g(p, 'v')).join() === '2' && await p.locator('[aria-live]').first().textContent() === '3 of 4'); await p.done()
    p = await open('a/Page', { nogl: true, touch: true, width: 390 }); const c = await p.context().newCDPSession(p); const sw = async (x0, y0, x1, y1) => { await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] }); for (let i = 1; i <= 8; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * i / 8, y: y0 + (y1 - y0) * i / 8 }] }); await settle(p, 16) } await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }) }
    await sw(150, 300, 260, 305); await settle(p, 600); ok('finger: next', await p.locator('[aria-live]').first().textContent() === '2 of 4'); await sw(150, 320, 155, 200); await settle(p, 500); ok('finger up: the page scrolls', await p.evaluate(() => scrollY) > 60 && await p.locator('[aria-live]').first().textContent() === '2 of 4', String(await p.evaluate(() => scrollY))); ok('no wider', await p.evaluate(() => document.documentElement.scrollWidth) === 390); await p.done()
  }
  if (on('feed')) {
    p = await open('a/Feed', { nogl: true }); const body = () => p.locator('#feed').innerText()
    let t = await body(); ok('two named, others a number', /Ana, Bo,? and 2 others did 1/.test(t.replace(/\s+/g, ' ')), t.slice(0, 200)); ok('New said', await p.evaluate(() => /New/.test(document.querySelector('#feed article').textContent)))
    const o = p.getByRole('button', { name: '2 others' }); ok('says folded', await o.getAttribute('aria-expanded') === 'false'); await o.click(); await settle(p, 400); ok('unfolds all four', await o.getAttribute('aria-expanded') === 'true' && await p.locator('#feed article').first().locator('li').count() === 4)
    await p.mouse.wheel(0, 500); await settle(p, 400); const y = () => p.evaluate(() => [...document.querySelectorAll('article')].find((a) => a.textContent.includes('Old 3')).getBoundingClientRect().y); const y0 = await y(); await p.evaluate(() => window.feed(2)); await settle(p, 300)
    ok('nothing moves', Math.abs(await y() - y0) < 0.6, `${y0} ${await y()}`); const b = p.getByRole('button', { name: '2 new' }); const r = await b.boundingBox(); ok('the button in sight', r && r.y > 0 && r.y < 100, JSON.stringify(r)); ok('announced', (await p.locator('#feed [role=status]').first().textContent()).includes('2 new'))
    await b.click(); await settle(p, 400); ok('focus on the newest', await p.evaluate(() => document.activeElement === document.querySelector('#feed article')) && !(await b.count())); await p.getByRole('button', { name: 'Load more' }).click(); await settle(p, 600); ok('older: simply there', (await body()).includes('Zed') && !/\d new/.test(await body())); await p.done()
    p = await open('a/FeedLate', { nogl: true }); t = await p.locator('section').innerText(); ok('fetched later: nothing waits', !/\d+ new/.test(t) && /ago/.test(t), t.slice(0, 200)); ok('lg: 17 and 40', await p.evaluate(() => getComputedStyle(document.querySelector('article p')).fontSize) === '17px'); await p.done()
    p = await open('a/FeedTime', { nogl: true, lang: 'en' }); t = (await p.locator('section').innerText()).replace(/\s+/g, ' '); ok('German', /Ana Beridze, B und C haben 1 Fotos/.test(t) && /08:02/.test(t), t); await p.locator('time').first().hover(); await settle(p, 900); ok('whole date in a tooltip', /2026/.test(await p.locator('[role=tooltip], [data-slot*=tooltip]').allInnerTexts().then((x) => x.join())), (await p.locator('[role=tooltip], [data-slot*=tooltip]').allInnerTexts()).join()); await p.done()
  }
}
