module.exports = async ({ open, ok, settle }) => {
  const at = (s) => `barcode-scanner/${s}`
  const w = (p, name) => p.evaluate((n) => window[n], name)
  const count = async (p, name) => ((await w(p, name)) ?? []).length
  const view = (p) => p.locator('[data-scanner-stage]').getAttribute('data-view')
  const until = async (p, is, ms = 4000) => { for (let t = 0; t < ms; t += 40) { if (await is()) return true; await settle(p, 40) } return false }
  const shows = (p, what, ms) => until(p, async () => (await view(p)) === what, ms)
  /** The camera of the test: a canvas. What it is asked for, and what it can do, stand in the window. */
  const camera = (p) => p.evaluate(() => {
    window.asks = []; window.lights = []; window.cameras = ['back', 'front']; window.facing = 'environment'
    const devices = {
      getUserMedia: async (want) => {
        window.asks.push(want)
        if (window.wait) await new Promise((r) => setTimeout(r, window.wait))
        if (want.video.deviceId && !window.cameras.includes(want.video.deviceId.exact)) throw new DOMException('gone', 'OverconstrainedError')
        if (window.refuse) throw new DOMException('no', window.refuse)
        const stream = window.room(), [track] = stream.getVideoTracks()
        window.track = track
        const id = want.video.deviceId?.exact ?? 'back'
        track.getSettings = () => ({ deviceId: id, facingMode: window.facing })
        track.getCapabilities = () => ({ torch: true })
        track.applyConstraints = async (c) => { window.lights.push(c.advanced[0].torch); if (window.dark) throw new Error('dark') }
        return stream
      },
      enumerateDevices: async () => window.cameras.map((deviceId) => ({ kind: 'videoinput', deviceId })),
    }
    Object.defineProperty(navigator, 'mediaDevices', { value: devices, configurable: true })
  })
  const start = (p) => p.getByRole('button', { name: 'Start the camera' }).click()
  const frame = (p) => p.evaluate(() => { const f = document.querySelector('[data-scanner-frame]'); if (!f) return null; const r = f.getBoundingClientRect(), s = document.querySelector('[data-scanner-stage]').getBoundingClientRect(); return { on: f.dataset.scannerFrame, x: r.x - s.x, y: r.y - s.y, w: r.width, h: r.height } })
  const focused = (p) => p.evaluate(() => document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent || '')
  const live = (p) => p.evaluate(() => document.querySelector('video').srcObject !== null)

  // ── From the press to the code ──
  let p = await open(at('Basic'), { nogl: true }); await camera(p)
  ok('nobody is asked before a press', (await count(p, 'asks')) === 0 && (await view(p)) === 'idle')
  await p.evaluate(() => { window.wait = 500 })
  await p.getByRole('button', { name: 'Start the camera' }).focus(); await p.keyboard.press('Enter')
  ok('it waits, and says so', (await shows(p, 'waiting')) && (await p.getByText('Starting the camera').count()) > 0)
  ok('the focus is on what stops it', (await focused(p)) === 'Stop the camera', await focused(p))
  ok('then the picture is there', await shows(p, 'on')); await p.evaluate(() => { window.wait = 0 })
  ok('asked once, for the back, and for no sound', JSON.stringify(await w(p, 'asks')) === JSON.stringify([{ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: { ideal: 'environment' } } }]), JSON.stringify(await w(p, 'asks')))
  await settle(p, 300); let f = await frame(p); ok('the frame waits in the middle', f.on === 'rest' && Math.abs(f.x + f.w / 2 - 192) < 2 && f.y > 8 && f.y + f.h < 288 - 56, JSON.stringify(f))
  await p.evaluate(() => { window.codes = [['4006381333931', 100, 60, 160, 120]] })
  ok('a code ends it', await shows(p, 'done'))
  ok('you are told once, with its kind', JSON.stringify(await w(p, 'codes_read')) === '[{"value":"4006381333931","format":"qr_code","typed":false}]', JSON.stringify(await w(p, 'codes_read')))
  ok('the camera is off', (await count(p, 'stopped')) === 1 && !(await live(p)) && JSON.stringify(await w(p, 'active')) === '[true,false]', JSON.stringify(await w(p, 'active')))
  // 640 × 480 in 384 × 288: 0.6 of it. 14 px around.
  await settle(p, 400); f = await frame(p); ok('the frame is around the code', f.on === 'code' && Math.abs(f.x - 46) < 1.5 && Math.abs(f.y - 22) < 1.5 && Math.abs(f.w - 124) < 1.5 && Math.abs(f.h - 100) < 1.5, JSON.stringify(f))
  ok('its picture stays', await p.evaluate(() => { const c = document.querySelector('canvas'); const r = c.getBoundingClientRect(); return r.width === 384 && c.width === 640 && c.getContext('2d').getImageData(5, 5, 1, 1).data[3] === 255 }))
  ok('it is said', (await p.getByRole('status').textContent()).includes('Code read:') && (await p.getByRole('status').textContent()).includes('4006381333931'))
  ok('the focus is on what begins again', (await focused(p)) === 'Scan again', await focused(p))
  await p.evaluate(() => { window.codes = [] }); await p.keyboard.press('Enter'); ok('and does', (await shows(p, 'on')) && (await count(p, 'asks')) === 2 && (await focused(p)) === 'Stop the camera')
  await p.keyboard.press('Enter'); ok('and stops', (await shows(p, 'idle')) && (await count(p, 'stopped')) === 2 && (await focused(p)) === 'Start the camera', await focused(p))
  // Stopped while the browser still asks.
  await p.evaluate(() => { window.wait = 300 }); await p.keyboard.press('Enter'); await shows(p, 'waiting'); await p.keyboard.press('Enter'); await settle(p, 500)
  ok('stopped before it came: it goes off as it comes', (await view(p)) === 'idle' && (await count(p, 'stopped')) === 3 && !(await live(p)))
  await p.done()

  // ── One after the other ──
  p = await open(at('Many'), { nogl: true }); await camera(p); await start(p); await shows(p, 'on')
  await p.evaluate(() => { window.codes = [['one', 200, 150, 100, 100]] }); await until(p, async () => (await count(p, 'codes_read')) > 0); await settle(p, 600)
  ok('held there it counts once, and the camera stays on', (await count(p, 'codes_read')) === 1 && (await view(p)) === 'on' && (await count(p, 'stopped')) === 0)
  await p.evaluate(() => { window.codes = [['one', 60, 60, 60, 60], ['two', 280, 200, 80, 80], ['', 300, 220, 10, 10]] }); await settle(p, 500)
  const two = (await w(p, 'codes_read')).map((c) => c.value).join(); ok('of two the one in the middle', two === 'one,two', two)
  await p.evaluate(() => { window.codes = [['one', 280, 200, 80, 80], ['two', 60, 60, 60, 60]] }); await settle(p, 500); ok('and none again as they change places', (await count(p, 'codes_read')) === 2)
  await p.evaluate(() => { window.codes = [] }); await settle(p, 250); ok('for a moment the frame waits', (await frame(p)).on === 'code'); ok('then it goes home', await until(p, async () => (await frame(p)).on === 'rest'))
  await settle(p, 1300); await p.evaluate(() => { window.codes = [['one', 280, 200, 80, 80]] }); ok('away and back it counts again', await until(p, async () => (await count(p, 'codes_read')) === 3))
  await p.evaluate(() => { window.codes = [] }); ok('what was read goes after a while', await until(p, async () => (await p.getByRole('status').textContent()) === 'Hold a code in the frame'))
  // An `onScan` that fails once.
  await p.evaluate(() => { window.addEventListener('unhandledrejection', (e) => e.reason.message === 'the page' && e.preventDefault()); window.throws = true; window.codes = [['bad', 280, 200, 80, 80]] }); await until(p, async () => (await count(p, 'codes_read')) === 4)
  await p.evaluate(() => { window.throws = false; window.codes = [['good', 280, 200, 80, 80]] }); ok('a page that fails with one code gets the next', await until(p, async () => (await w(p, 'codes_read')).at(-1).value === 'good')); await p.evaluate(() => { window.codes = [] })
  // Light, another camera, a mirror.
  await p.getByRole('button', { name: 'Light' }).click(); ok('the light is on', (await p.getByRole('button', { name: 'Light' }).getAttribute('aria-pressed')) === 'true' && String(await w(p, 'lights')) === 'true')
  await p.evaluate(() => { window.dark = true }); await p.getByRole('button', { name: 'Light' }).click(); await settle(p, 60); ok('one that does not go off stays on', (await p.getByRole('button', { name: 'Light' }).getAttribute('aria-pressed')) === 'true')
  await p.evaluate(() => { window.facing = 'user' }); await p.getByRole('button', { name: 'Use another camera' }).click(); await until(p, async () => (await count(p, 'asks')) === 2); await shows(p, 'on')
  ok('the other camera, by its name, after the first has gone', (await w(p, 'asks')).at(-1).video.deviceId.exact === 'front' && (await count(p, 'stopped')) === 1)
  await settle(p, 200); await p.evaluate(() => { window.codes = [['left', 40, 60, 160, 120]] }); await settle(p, 700); f = await frame(p)
  ok('one that looks at you is a mirror, and the frame with it', (await p.evaluate(() => getComputedStyle(document.querySelector('video')).scale)) === '-1 1' && Math.abs(f.x - (384 - 200 * 0.6 - 14)) < 1.5, JSON.stringify(f))
  // The camera is pulled out.
  await p.evaluate(() => { window.track.dispatchEvent(new Event('ended')) }); ok('one that goes is said', (await shows(p, 'problem')) && (await p.getByRole('alert').textContent()).includes('No camera found') && String(await w(p, 'problems')) === 'missing')
  await p.evaluate(() => { window.cameras = ['back'] }); await p.getByRole('button', { name: 'Try again' }).click()
  ok('and again asks for the one that is still there', (await shows(p, 'on')) && !(await w(p, 'asks')).at(-1).video.deviceId, JSON.stringify((await w(p, 'asks')).at(-1)))
  await p.done()

  // ── What can go wrong ──
  for (const [name, kind, words] of [['NotAllowedError', 'denied', 'No access to the camera'], ['NotFoundError', 'missing', 'No camera found'], ['NotReadableError', 'missing', 'No camera found']]) {
    p = await open(at('Basic'), { nogl: true }); await camera(p); await p.evaluate((n) => { window.refuse = n }, name); await start(p)
    ok(`${name}: ${kind}`, (await shows(p, 'problem')) && String(await w(p, 'problems')) === kind && (await p.getByRole('alert').textContent()).includes(words) && (await p.getByRole('alert').textContent()).includes('You can type the code instead.') && JSON.stringify(await w(p, 'active')) === '[true,false]')
    await p.evaluate(() => { window.refuse = null }); await p.getByRole('button', { name: 'Try again' }).click(); ok(`${name}: and again`, await shows(p, 'on'))
    await p.done()
  }
  p = await open(at('Basic'), { nogl: true }); await camera(p); await p.evaluate(() => { window.broken = true }); await start(p); ok('a reader that only fails is none', (await shows(p, 'problem')) && String(await w(p, 'problems')) === 'unsupported' && (await count(p, 'stopped')) === 1)
  await p.done()
  p = await open(at('Basic'), { nogl: true }); await p.evaluate(() => Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true })); await start(p); ok('a page without cameras', (await shows(p, 'problem')) && String(await w(p, 'problems')) === 'denied'); await p.done()

  // ── The browser's own reader ──
  p = await open(at('Own'), { nogl: true }); await camera(p); await p.evaluate(() => { delete window.BarcodeDetector }); await start(p)
  ok('without a reader nobody is asked for a camera', (await shows(p, 'problem')) && (await count(p, 'asks')) === 0 && (await p.getByRole('alert').textContent()).includes('This browser cannot read codes'))
  await p.evaluate(() => { window.BarcodeDetector = class { static getSupportedFormats = async () => []; detect = async () => [] } }); await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 200); ok('one that knows no kinds is none', (await view(p)) === 'problem' && (await count(p, 'asks')) === 0)
  await p.evaluate(() => { window.BarcodeDetector = class { constructor(o) { window.kinds = o.formats } static getSupportedFormats = async () => ['qr_code', 'ean_13', 'unknown']; detect = async () => [{ rawValue: 'own', format: 'ean_13', boundingBox: { x: 200, y: 200, width: 90, height: 40 } }] } }); await p.getByRole('button', { name: 'Try again' }).click()
  ok('its own reads', (await shows(p, 'done')) && (await w(p, 'codes_read'))[0].value === 'own' && String(await w(p, 'kinds')) === 'qr_code,ean_13', JSON.stringify(await w(p, 'kinds')))
  await p.done()

  // ── Typed ──
  p = await open(at('InForm'), { nogl: true }); await camera(p)
  const field = p.getByRole('textbox', { name: 'Type the code' }), use = p.getByRole('button', { name: 'Use this code' })
  ok('nothing to use yet', await use.isDisabled()); await field.fill('  12 34 '); await field.press('Enter')
  ok('typed: told, without the room around it, and the form is not sent', JSON.stringify(await w(p, 'codes_read')) === '[{"value":"12 34","format":"unknown","typed":true}]' && !(await w(p, 'sent')) && (await field.inputValue()) === '' && (await view(p)) === 'done', JSON.stringify(await w(p, 'codes_read')))
  ok('no frame and no picture for it', (await frame(p)) === null && (await p.locator('canvas').first().isHidden()))
  await p.getByRole('button', { name: 'Scan again' }).click(); await shows(p, 'on'); await field.fill('77'); await use.click(); ok('typed while it looks: the camera goes off', (await shows(p, 'done')) && (await count(p, 'stopped')) === 1)
  await p.getByRole('button', { name: 'Scan again' }).click(); await shows(p, 'on'); await p.evaluate(() => window.turn(true)); ok('off with its fieldset', (await shows(p, 'idle')) && (await count(p, 'stopped')) === 2 && (await p.getByRole('button', { name: 'Start the camera' }).isDisabled()) && (await field.isDisabled()))
  await p.done()

  // ── Yours to keep ──
  p = await open(at('Kept'), { nogl: true }); await camera(p); await p.evaluate(() => window.set(true)); ok('put on by you', await shows(p, 'on')); await p.evaluate(() => window.set(false)); ok('and off', (await shows(p, 'idle')) && (await count(p, 'stopped')) === 1 && !(await w(p, 'active')))
  await p.evaluate(() => window.set(true)); await shows(p, 'on'); await p.evaluate(() => window.off(true)); ok('disabled: the camera is off', (await until(p, async () => (await count(p, 'stopped')) === 2)) && (await p.getByRole('textbox').isDisabled()))
  await p.done()
  p = await open(at('Stream'), { nogl: true }); await start(p); await shows(p, 'on'); await p.evaluate(() => { window.codes = [['mine', 200, 150, 200, 100]] }); ok('a picture of yours, and a reader that is fetched', await until(p, async () => (await count(p, 'codes_read')) === 1)); await p.getByRole('button', { name: 'Stop the camera' }).click(); await shows(p, 'idle')
  ok('it is not stopped for you', (await count(p, 'stopped')) === 0 && (await count(p, 'asked')) === 1)
  ok('as tall as you say', (await p.locator('[data-scanner-stage]').evaluate((e) => e.offsetHeight)) === 320)
  // (Cut at its sides: what is out of sight does not count.)
  await start(p); await shows(p, 'on'); await settle(p, 1700); const before = await count(p, 'codes_read'); await p.evaluate(() => { window.codes = [['out', 200, 0, 60, 8]] }); await settle(p, 500); ok('a code that is out of sight is none', (await count(p, 'codes_read')) === before)
  await p.done()

  // ── A page that leaves, StrictMode, a dialog ──
  p = await open(at('InDialog'), { nogl: true }); await camera(p); await p.getByRole('button', { name: 'Open' }).click(); ok('in a dialog it is on from the start, and asked for once', (await shows(p, 'on')) && (await count(p, 'asks')) === 1); await p.keyboard.press('Escape'); ok('closed, the camera is off', await until(p, async () => (await count(p, 'stopped')) === 1))
  await p.getByRole('button', { name: 'Open' }).click(); await shows(p, 'on'); await p.evaluate(() => { window.codes = [['in', 280, 200, 80, 80]] }); ok('a code closes it', (await until(p, async () => !(await w(p, 'open')))) && (await count(p, 'codes_read')) === 1 && (await until(p, async () => (await count(p, 'stopped')) === 2)))
  await p.done()

  // ── The glass of the pill has under it what is there now ──
  /** How light the pill is, where it has no words (0 to 255). */
  const pill = async (p) => {
    const b = await p.locator('[data-scanner-stage] [data-glass-host]').last().boundingBox()
    const shot = (await p.screenshot({ clip: { x: b.x + b.width * 0.62, y: b.y + b.height / 2 - 4, width: 20, height: 8 } })).toString('base64')
    return p.evaluate(async (src) => { const i = new Image(); i.src = `data:image/png;base64,${src}`; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) n += d[k + 1]; return Math.round(n / (d.length / 4)) }, shot)
  }
  p = await open(at('InDialog')); await camera(p); await p.evaluate(() => { window.cameras = ['back'] }); await p.getByRole('button', { name: 'Open' }).click(); await shows(p, 'on'); let light = 0
  /** With the glass there, and time for it to have settled. */
  const glass = async (p) => { await until(p, () => p.locator('[data-scanner-stage] [data-glass-host][data-glass-ready]').count(), 6000); await settle(p, 1500); return (light = await pill(p)) }
  ok('in a dialog, which it came into while it was black, it is as light as the camera’s picture', (await glass(p)) > 45, light)
  await p.getByRole('textbox').fill('1'); await p.done()
  p = await open(at('Basic')); await camera(p); await p.evaluate(() => { window.cameras = ['back'] }); await start(p); await shows(p, 'on'); ok('on the page too', (await glass(p)) > 45, light); await p.getByRole('textbox').fill('1'); await p.keyboard.press('Enter'); await shows(p, 'done')
  ok('typed, it is as dark as the stage', (await glass(p)) < 30, light)
  await p.done()
}
