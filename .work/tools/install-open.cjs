// (For install.sh.) node install-open.cjs <project>: the pages install-check.cjs wrote (app/t: every example on a page of the server's, and
// aschild-page.tsx) in a browser, from `next start` (the build is there) and from `next dev`, at `localhost`. No page error, no console
// error (a hydration message is one), no overlay, nothing empty; and on the asChild page every element of the page's own is where it belongs.
// No glass is drawn (WebGL is off): this is about React. Nothing but this machine can be reached (lib.cjs' launch).
const L = require('./lib.cjs'), fs = require('fs'), path = require('path'), cp = require('child_process'), net = require('net')
const P = path.resolve(process.argv[2]), src = fs.existsSync(path.join(P, 'src')) ? path.join(P, 'src') : P, pages = process.env.ONLY_PAGES?.split(',') ?? fs.readdirSync(path.join(src, 'app/t')).sort(), wrong = [], took = []
// Next.js of a year ago (16.1.1 with React 19.2.3) now and then gives a server page's `useId` another number in the browser, in `next dev`, also on a page without a file of the kit: with OLD=1 a message that is about nothing but such ids is let go. Today's does not.
const excused = {}, onlyIds = (text) => { const lines = text.split('\n').filter((l) => /^[+-] {2,}/.test(l)); return !!process.env.OLD && /^A tree hydrated/.test(text) && lines.length > 0 && lines.every((l) => /^[+-] +(id|for|htmlFor|name|aria-[a-z]+)="[^"]*_R_\w+_[^"]*"$/.test(l)) }
const no = (m) => { wrong.push(m); console.log(m) }
const port = () => new Promise((ok) => { const s = net.createServer().listen(0, () => { const { port } = s.address(); s.close(() => ok(port)) }) })
// (In a group of its own: Next.js starts others, and they go with it.)
const up = async (mode) => {
  const at = await port(), log = fs.openSync(path.join(P, `${mode}.log`), 'w'), child = cp.spawn(process.execPath, ['node_modules/next/dist/bin/next', mode, '-p', String(at)], { cwd: P, detached: true, stdio: ['ignore', log, log], env: { ...process.env, NODE_ENV: undefined } })
  const down = () => { try { process.kill(-child.pid, 'SIGKILL') } catch {} }; process.on('exit', down); for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(1))
  for (let i = 0; i < 300; i++) { if (await new Promise((ok) => { const c = net.connect(at, 'localhost', () => (c.end(), ok(true))); c.on('error', () => ok(false)) })) return { url: `http://localhost:${at}`, down }; await new Promise((r) => setTimeout(r, 200)) }
  down(); throw new Error(`next ${mode} does not start, see ${mode}.log`)
}
/** What the page says of itself. */
const look = () => {
  const portal = [...document.querySelectorAll('nextjs-portal')].map((x) => x.shadowRoot).filter(Boolean), said = portal.flatMap((r) => [...r.querySelectorAll('[data-nextjs-dialog], [data-next-badge][data-error="true"]')]).map((x) => x.textContent.trim() || 'an error')
  const demos = [...document.querySelectorAll('[data-demo]')], out = said.length ? [`overlay: ${said.join(' ').slice(0, 400)}`] : []
  if (!demos.length) out.push('no example on the page')
  for (const d of demos) {
    if (!d.childElementCount) out.push(`${d.dataset.demo} is empty`)
    if (d.dataset.mine && d.querySelectorAll('.mine').length !== +d.dataset.mine) out.push(`${d.dataset.demo}: ${d.querySelectorAll('.mine').length} of the page's own elements, not ${d.dataset.mine}`)
  }
  const at = (name) => document.querySelector(`[data-demo="${name}"]`)
  if (at('button-group')) {
    const hosts = at('button-group').querySelectorAll('[data-glass-host]').length; if (hosts !== 2) out.push(`button-group: ${hosts} bodies of glass, not 2`)
    const holes = [...at('avatar-group').querySelectorAll('[data-people]')].map((g) => (g.innerHTML.match(/radial-gradient/g) ?? []).length); if (!holes[1] || holes[0] !== holes[1]) out.push(`avatar-group: ${holes[0]} holes in links, ${holes[1]} without`)
  }
  return out
}
;(async () => {
  const b = await L.launch()
  for (const mode of ['start', 'dev']) {
    const t0 = Date.now(), s = await up(mode)
    try {
      const c = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
      await c.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a) } })
      for (const page of pages) {
        const p = await c.newPage(), said = new Set()
        p.on('pageerror', (e) => said.add(`page error: ${e.message.slice(0, 400)}`))
        // (A picture from elsewhere that was not let through is no fault.)
        p.on('console', (m) => {
          if (m.type() !== 'error' || /net::ERR_|Failed to load resource/.test(m.text())) return
          if (onlyIds(m.text())) return void (excused[page] = true)
          said.add(`console: ${m.text().replace(/^(A tree hydrated)[^]*?hydration-mismatch/, '$1 with other attributes').slice(0, 1200)}`)
        })
        try {
          await p.goto(`${s.url}/t/${page}`, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(700)
          for (const m of await p.evaluate(look)) if (!(excused[page] && /^overlay: \d+ Issues?$/.test(m))) said.add(m)
          // What is in a menu is only made as it opens.
          if (page === 'aschild' && !said.size)
            for (const name of ['menu', 'dropdown-menu', 'breadcrumb-folded']) { await p.click(`[data-demo="${name}"] button`); await p.waitForSelector('[role="menu"] [data-late], [role="menu"][data-late], [role="menuitem"][data-late]', { timeout: 5000 }).catch(() => said.add(`${name}: what is in it does not come`)); await p.keyboard.press('Escape'); await p.waitForTimeout(400) }
        } catch (e) { said.add(e.message.slice(0, 300)) }
        for (const m of said) no(`next ${mode} /t/${page}: ${m.replace(/\s+/g, ' ')}`)
        if (process.env.PICTURE && page === 'aschild') await p.screenshot({ path: `${process.env.PICTURE}-${mode}.png` })
        await p.close()
      }
      await c.close()
    } finally { s.down() }
    took.push(`${mode} ${Math.round((Date.now() - t0) / 1000)} s`)
  }
  await b.close()
  console.log(wrong.length ? `${wrong.length} wrong: ${wrong[0].slice(0, 240)}` : `${pages.length} pages opened (${took.join(', ')}${Object.keys(excused).length ? `; ids of old React's own differ on ${Object.keys(excused).join(', ')}` : ''})`); process.exit(wrong.length ? 1 : 0)
})().catch((e) => { console.log(e.message); process.exit(1) })
