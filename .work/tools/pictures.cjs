/* The README's pictures and the one links are shown with, made from the built site:
     pnpm build && pnpm preview --port 4600 &
     node .work/tools/pictures.cjs <hero|share|switch> [light|dark] [base]      -> /tmp/pics
   The switch is stepped by hand, a thirtieth of a second at a time, so a slow machine draws it as smooth as a fast one. */
const { chromium } = require('playwright')
const fs = require('fs'), { execFileSync } = require('child_process')
const [, , what, theme = 'light', base = 'http://127.0.0.1:4600'] = process.argv
const OUT = '/tmp/pics'
const webp = (code, ...args) => execFileSync('python3', ['-c', code, ...args])
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio'] })
  const size = { hero: [1280, 760, 1.5], share: [1200, 630, 1], switch: [1100, 720, 1] }[what]
  const context = await browser.newContext({ viewport: { width: size[0], height: size[1] }, deviceScaleFactor: size[2], colorScheme: theme })
  await context.route((u) => !u.href.startsWith(base) && !/^(data|blob):|^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u.href), (r) => r.abort())
  const p = await context.newPage()
  if (what === 'switch') await p.clock.install()
  await p.goto(base); await p.waitForLoadState('load'); await p.evaluate(() => document.fonts.ready)
  if (!(await p.evaluate(() => [...document.fonts].some((f) => f.family.includes('Geist') && f.status === 'loaded')))) throw Error('the site\'s own type did not load')
  if (what !== 'switch') {
    await p.waitForFunction(() => document.querySelector('[data-liquid-canvas]')?.style.opacity === '1', null, { timeout: 90000 }); await p.waitForTimeout(Number(process.env.WAIT || 9000))
    await p.screenshot({ path: `${OUT}/${what}-${theme}.png` })
    if (what === 'hero') webp('import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=90,method=6)', `${OUT}/hero-${theme}.png`, `${OUT}/hero-${theme}.webp`)
    else webp('import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGB").save(sys.argv[2],quality=90)', `${OUT}/share-${theme}.png`, `${OUT}/share.jpg`)
    return browser.close()
  }
  await p.evaluate(() => { let e = document.querySelector('[aria-label="Light or dark"]'); while (e && !/fixed|sticky/.test(getComputedStyle(e).position)) e = e.parentElement; e.style.visibility = 'hidden' }); await p.waitForTimeout(3000)
  const idea = (name) => p.locator('#components').getByRole('button', { name, exact: true })
  await idea('Wheel').scrollIntoViewIfNeeded(); await p.waitForTimeout(1500)
  await idea('Wheel').evaluate((e) => window.scrollBy({ top: e.getBoundingClientRect().top - 104, behavior: 'instant' })); await p.waitForTimeout(1500)
  await idea('Wheel').click(); await p.waitForTimeout(6000); await p.mouse.move(2, 400)
  await p.clock.pauseAt(new Date(Date.now() + 60000))
  // What CSS and the Web Animations move goes by the same clock.
  const step = async (ms) => {
    await p.clock.runFor(ms)
    await p.evaluate((ms) => { for (const a of document.getAnimations()) { if (a.timeline !== document.timeline) continue; if (a.playState === 'running') { a.pause(); a.__mine = 1 } if (!a.__mine) continue; const end = a.effect?.getComputedTiming().endTime ?? 0; const at = Number(a.currentTime ?? 0) + ms; if (at >= end && Number.isFinite(end)) a.finish(); else a.currentTime = at } }, ms)
    await p.waitForTimeout(40)
  }
  for (let i = 0; i < 20; i++) await step(33)
  const shots = []; let last = null
  const shoot = async (ms) => { const b = await p.screenshot(); if (last && b.equals(last)) shots.at(-1)[1] += ms; else { const f = `${OUT}/f-${theme}-${String(shots.length).padStart(3, '0')}.png`; fs.writeFileSync(f, b); shots.push([f, ms]); last = b } }
  await shoot(33)
  for (const name of ['Map', 'Weather', 'Wheel']) {
    await idea(name).evaluate((e) => e.click()); await p.waitForTimeout(500)
    for (let i = 0; i < (name === 'Wheel' ? 62 : 36); i++) { await step(33); await shoot(33) }
    shots.at(-1)[1] += 1000
  }
  fs.writeFileSync(`${OUT}/f-${theme}.json`, JSON.stringify(shots))
  webp('import sys,json\nfrom PIL import Image\ns=json.load(open(sys.argv[1]))\nf=[Image.open(x[0]).convert("RGB") for x in s]\nf[0].save(sys.argv[2],save_all=True,append_images=f[1:],duration=[x[1] for x in s],loop=0,quality=55,method=6)', `${OUT}/f-${theme}.json`, `${OUT}/switch-${theme}.webp`)
  console.log(shots.length, 'frames', shots.map((s) => s[1]).join(' '))
  await browser.close()
})()
