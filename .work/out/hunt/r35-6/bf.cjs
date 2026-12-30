// App Switcher with real links and `defaultValue`, in a Chromium that keeps the page for Back as every visitor's does (Playwright turns that off, so this one is driven by hand).
const lib = require('../../../tools/lib.cjs'), S = require('../../../tools/scenes.cjs'), cp = require('child_process'), fs = require('fs'), os = require('os'), path = require('path')
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
;(async () => {
  const pw = require(['playwright', 'playwright-core', process.env.PLAYWRIGHT].filter(Boolean).find((n) => { try { require.resolve(n); return true } catch {} }))
  const s = await lib.serve(S.build('main', ['app'])), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bf-'))
  const chrome = cp.spawn(process.env.CHROME || pw.chromium.executablePath(), ['--headless=new', '--no-sandbox', '--mute-audio', '--no-first-run', '--disable-component-update', '--disable-background-networking', '--disable-sync', '--disable-default-apps', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', '--window-size=1000,760', 'about:blank'], { stdio: 'ignore' })
  let port; for (let i = 0; i < 60 && !port; i++) { await wait(250); try { port = fs.readFileSync(dir + '/DevToolsActivePort', 'utf8').split('\n')[0] } catch {} }
  const t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'), ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r))
  let n = 0; const on = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); on.get(d.id)?.(d.result) }
  const send = (method, params = {}) => new Promise((r) => { on.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })) }), run = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result?.value
  const press = async (find) => { const [x, y] = await run(`(()=>{const r=(${find}).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }) }
  const pick = async (name) => { await press(`document.querySelector('[aria-label=Apps]')`); await wait(900); await press(`[...document.querySelectorAll('[data-glass-app]')].find(e=>e.textContent.includes('${name}'))`); await wait(2500); return run('location.href') }
  let failed = 0; const ok = (what, v, x = '') => { if (!v) failed++; console.log(v ? 'PASS' : 'FAIL', what, x) }
  await send('Page.navigate', { url: `${s.url}index.html?d=app/Links` }); await wait(2500); await run(`window.kept=0;addEventListener('pageshow',e=>{if(e.persisted)window.kept++})`)
  ok('Docs is gone to', /page=docs/.test(await pick('Docs'))); await run('history.back()'); await wait(2000)
  ok('back on the page, kept by the browser', (await run('window.kept')) === 1, await run(`JSON.stringify(performance.getEntriesByType('navigation')[0].notRestoredReasons)`))
  const to = await pick('Docs'); ok('Docs can be gone to again', /page=docs/.test(to), to)
  chrome.kill(); await wait(300); fs.rmSync(dir, { recursive: true, force: true }); console.log(failed ? failed + ' FAILED' : 'ALL PASS'); process.exit(failed ? 1 : 0)
})()
