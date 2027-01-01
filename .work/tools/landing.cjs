// The landing page as people use it. node landing.cjs [base url]
const { chromium } = require('playwright')
const base = process.argv[2] || 'http://127.0.0.1:4600'
let bad = 0
const say = (ok, what, more = '') => (ok || bad++, console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : ` ${more}`}`))
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio']
async function open(browser, options = {}, path = '/') {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce', ...options })
  await context.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort())
  const page = await context.newPage()
  page.faults = []
  page.on('pageerror', (e) => page.faults.push(e.message.slice(0, 200)))
  page.on('console', (m) => m.type() === 'error' && !/ERR_FAILED|Failed to load resource/.test(m.text()) && page.faults.push(m.text().slice(0, 200)))
  await page.goto(base + path)
  await page.waitForTimeout(2500)
  return page
}
/** How a canvas looks right now: how much of it is drawn, and its middle colour. */
const seen = (page, at = 0) =>
  page.locator('[data-liquid-canvas]').nth(at).evaluate((c) => {
    const o = new OffscreenCanvas(80, 50).getContext('2d')
    o.drawImage(c, 0, 0, 80, 50)
    const d = o.getImageData(0, 0, 80, 50).data
    let [n, x, r, g, b] = [0, 0, 0, 0, 0]
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) (n++, (x += (i / 4) % 80), (r += d[i]), (g += d[i + 1]), (b += d[i + 2]))
    return { n, x: x / n, r: r / n, g: g / n, b: b / n }
  })
const go = async (page, to, more = 0) => {
  await page.evaluate(([s, o]) => scrollTo({ top: document.querySelector(s).getBoundingClientRect().top + scrollY + o, behavior: 'instant' }), [to, more])
  await page.waitForTimeout(600)
}
const parts = {
  async use(browser) {
    const page = await open(browser)
    let first = await seen(page)
    for (let i = 0; i < 20 && !first.n; i++) (await page.waitForTimeout(300), (first = await seen(page)))
    say(first.n > 150, 'the liquid is there', JSON.stringify(first))
    await go(page, '#play')
    const play = page.locator('#play')
    const one = await seen(page)
    for (const name of ['Drops', 'Ring', 'Wave']) {
      await play.getByRole('radio', { name, exact: true }).click()
      await page.waitForTimeout(400)
      const now = await seen(page)
      say(now.n > 60 && Math.abs(now.n - one.n) > 30, `${name}: another shape`, JSON.stringify([one, now]))
    }
    await play.getByRole('radio', { name: 'Drop', exact: true }).click()
    const before = await seen(page)
    await play.getByRole('slider', { name: 'Colour' }).focus()
    await page.keyboard.press('Home')
    await page.waitForTimeout(600)
    const after = await seen(page)
    say(Math.abs(before.b - after.b) + Math.abs(before.r - after.r) + Math.abs(before.g - after.g) > 25, 'the knob colours it, by keyboard', JSON.stringify([before, after]))
    await play.getByRole('slider', { name: 'Energy' }).focus()
    await page.keyboard.press('End')
    for (let i = 0; i < 15; i++) await play.getByRole('button', { name: i % 2 ? 'Splash' : 'Surprise me' }).click()
    await page.waitForTimeout(500)
    say((await seen(page)).n > 60, 'pressed many times, it is still whole')
    await play.getByRole('switch', { name: 'Lights off' }).click()
    await page.waitForTimeout(1500)
    say((await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark', 'the switch turns the page dark')
    await go(page, '#agents', 200)
    say(await page.locator('header.fixed').evaluate((e) => !!e.closest('[data-theme=dark]:not(html)')), 'the bar is dark over the dark part')
    await page.getByRole('radio', { name: 'OpenCode' }).click()
    say(await page.getByText('opencode.json').first().isVisible(), 'another agent, another setup')
    await page.locator('a[href="#start"]').first().click()
    await page.waitForTimeout(400)
    say(await page.evaluate(() => Math.abs(document.querySelector('#start').getBoundingClientRect().top) < 120), 'the bar goes to a section')
    await page.getByRole('button', { name: 'Is it free?' }).click()
    say(await page.getByText('MIT licence').isVisible(), 'a question opens')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async moving(browser) {
    // With motion: it moves by itself, can be pulled apart, and rests once out of sight.
    const page = await open(browser, { reducedMotion: 'no-preference', viewport: { width: 900, height: 700 } })
    await page.waitForTimeout(3000)
    const box = await page.locator('[data-liquid]').first().boundingBox()
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    const rest = await seen(page)
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + 330, y, { steps: 5 })
    await page.waitForTimeout(3000)
    const pulled = await seen(page)
    say(pulled.x > rest.x + 2, 'pulled, it comes along', JSON.stringify([rest, pulled]))
    await page.mouse.up()
    await page.waitForTimeout(6000)
    const back = await seen(page)
    say(Math.abs(back.x - rest.x) < 3, 'let go, it goes back', JSON.stringify([rest, back]))
    await page.mouse.click(x, y)
    await go(page, '#start')
    await page.waitForTimeout(500)
    const a = await seen(page)
    await page.waitForTimeout(1200)
    const b = await seen(page)
    say(JSON.stringify(a) === JSON.stringify(b), 'out of sight, it stands still')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async touch(browser) {
    const page = await open(browser, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'no-preference' })
    const box = await page.locator('[data-liquid]').first().boundingBox()
    const client = await page.context().newCDPSession(page)
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
    const send = (type, px, py) => client.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: px, y: py }] })
    await send('touchStart', x, y)
    for (let i = 1; i < 9; i++) await send('touchMove', x, y - i * 30)
    await send('touchEnd')
    await page.waitForTimeout(900)
    say((await page.evaluate(() => scrollY)) > 100, 'a finger on the liquid still scrolls the page')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async flat(browser) {
    // No WebGL2 at all.
    const context = await browser.newContext({ viewport: { width: 1280, height: 860 } })
    await context.route((u) => !/^(127\.0\.0\.1|localhost)$/.test(u.hostname), (r) => r.abort())
    await context.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (kind, ...more) { return /webgl/.test(kind) ? null : get.call(this, kind, ...more) }
    })
    const page = await context.newPage()
    const faults = []
    page.on('pageerror', (e) => faults.push(e.message.slice(0, 200)))
    await page.goto(base)
    await page.waitForTimeout(2500)
    say(await page.locator('[data-liquid] > span').first().isVisible(), 'without WebGL2 there is a still ball')
    say(!(await page.getByText('Pull the drop').isVisible()), 'and nobody is told to pull it')
    await page.getByRole('link', { name: 'Play with it' }).click()
    await page.getByRole('button', { name: 'Surprise me' }).click()
    say(!faults.length, 'no errors', faults.join(' | '))
  },
  async ask(browser) {
    const page = await open(browser, { reducedMotion: 'no-preference' })
    await go(page, '#agents', 420)
    const agents = page.locator('#agents')
    for (const [name] of [['Pick a day'], ['Show my sales'], ['Pick a day'], ['Show my sales']]) await agents.getByRole('button', { name }).click()
    await agents.locator('[data-result=chart] [data-live] > *').first().waitFor({ timeout: 20000 }).then(() => say(true, 'asked four times at once, the last one is answered'), () => say(false, 'asked four times at once, the last one is answered'))
    await agents.getByRole('button', { name: 'Confirm a payment' }).click()
    const pay = agents.getByRole('slider', { name: /Slide to pay/ })
    await pay.waitFor({ timeout: 20000 })
    await pay.focus()
    await page.keyboard.press('End')
    say(await agents.getByText('Paid').first().waitFor({ timeout: 6000, state: 'attached' }).then(() => true, () => false), 'the slide pays')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async find(browser) {
    const page = await open(browser)
    await go(page, '#components')
    const set = page.locator('#components')
    const field = set.getByRole('searchbox', { name: 'What do you need?' })
    const names = () => set.getByRole('option').allInnerTexts()
    const at = () => set.locator('[data-piece]').getAttribute('data-piece')
    const all = await names()
    say(all.length > 100, 'every piece is in the list', all.length)
    for (const [need, name] of [['pick a date', 'Date Picker'], ['drop down', 'Dropdown Menu'], ['show the weather', 'Weather Card'], ['find our shop on a map', 'Map'], ['sell a ticket', 'Ticket'], ['calender', 'Calendar']]) {
      await field.fill(need)
      await page.waitForTimeout(900)
      const now = await names()
      say(now.includes(name) && now.length <= 8, `"${need}" finds ${name}`, now.join(' '))
    }
    say(await set.locator('[data-live] > *').count() > 0, 'what was found is live')
    const kept = await at()
    await field.fill('qwxz zzkq')
    await page.waitForTimeout(700)
    say(await set.getByText('Nothing for that yet').first().isVisible() && (await at()) === kept, 'nothing found says so, and what was there stays')
    await set.getByRole('button', { name: 'Clear' }).last().click()
    await page.waitForTimeout(500)
    say((await names()).length === all.length && (await field.inputValue()) === '', 'cleared, the list is back')
    await field.pressSequentially('chart', { delay: 15 })
    for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace')
    await page.waitForTimeout(700)
    say((await names()).length === all.length, 'typed and wiped at once, nothing stays behind')
    await set.getByRole('button', { name: 'Board' }).click()
    await page.waitForTimeout(1500)
    const row = set.getByRole('option', { name: 'Kanban' })
    say((await at()) === 'kanban' && (await row.getAttribute('aria-selected')) === 'true', 'an idea chooses its piece')
    await row.focus()
    await page.waitForTimeout(300)
    const y = await page.evaluate(() => scrollY)
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(1500)
    say((await at()) !== 'kanban' && Math.abs((await page.evaluate(() => scrollY)) - y) < 60, 'the arrow keys go through them, and the page stays', await at())
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async tabs(browser) {
    // Whatever changes its content: nothing under it may jump, frame by frame.
    for (const reducedMotion of process.env.MOTION ? [process.env.MOTION] : ['no-preference', 'reduce']) {
      const page = await open(browser, { reducedMotion, viewport: { width: Number(process.env.WIDTH || 1280), height: 860 } })
      const wide = Number(process.env.WIDTH || 1280) >= 1024
      /** The largest step the element's foot makes from one frame to the next, and the whole way. */
      const run = async (box, press) => {
        await page.evaluate((s) => {
          const el = document.querySelector(s)
          window.way = []
          window.on = true
          const look = () => (window.way.push(el.offsetHeight), window.on && requestAnimationFrame(look))
          look()
        }, box)
        await press()
        await page.waitForTimeout(3500)
        return page.evaluate(() => {
          window.on = false
          const w = window.way
          return { step: Math.max(0, ...w.slice(1).map((h, i) => Math.abs(h - w[i]))), way: Math.max(...w) - Math.min(...w), end: w.at(-1), frames: w.length }
        })
      }
      await go(page, '#components', 300)
      await page.waitForTimeout(1500)
      const pieces = page.locator('#components')
      for (const name of ['Calendar', 'Music', 'Map', 'Weather', 'Board', 'Dock', 'Wheel']) {
        const r = await run('[data-piece]', () => pieces.getByRole('button', { name, exact: true }).click())
        if (reducedMotion === 'reduce') continue
        say(r.way < 30 || r.step < r.way * 0.5, `${name}: the page under it glides`, JSON.stringify(r))
      }
      // The ring of glass: there while one goes over to the other, and gone without a trace.
      await pieces.getByRole('button', { name: 'Board', exact: true }).click()
      const seen = await page.evaluate(async () => {
        let most = [0, 0]
        for (const end = performance.now() + 4500; performance.now() < end; await new Promise(requestAnimationFrame)) {
          const n = document.querySelectorAll('[data-pour]').length
          most = [Math.max(most[0], n), Math.max(most[1], document.documentElement.scrollWidth - innerWidth)]
        }
        return [...most, document.querySelectorAll('[data-pour], [data-left]').length, [...document.querySelectorAll('[data-layer]')].filter((e) => e.style.clipPath || e.style.visibility).length]
      })
      say(seen[0] === (reducedMotion === 'reduce' ? 0 : 1) && !seen[1] && !seen[2] && !seen[3], reducedMotion === 'reduce' ? 'no ring under reduced motion' : 'a ring of glass pours the new one in, and leaves nothing', JSON.stringify(seen))
      await run('[data-piece]', async () => {
        for (const name of ['Calendar', 'Music', 'Board', 'Chart', 'Map', 'Weather', 'Dock', 'Wheel', 'Music']) await pieces.getByRole('button', { name, exact: true }).click()
      })
      say((await page.locator('[data-piece]').getAttribute('data-piece')) === 'audio-player' && (await page.locator('[data-piece] [data-left]').count()) === 0 && (await page.locator('[data-piece] [data-live]').count()) === 1, `pressed fast, the last one stays alone (${reducedMotion})`)
      say(await page.locator('[data-piece] > div:last-child').evaluate((e) => !e.style.height && !e.style.overflow && getComputedStyle(e.lastElementChild).opacity === '1'), 'and it rests at its own height')
      await go(page, '#agents', 1300)
      const tool = async (name) => (wide ? page.getByRole('radio', { name }).click() : page.getByLabel('Your tool').last().selectOption({ label: name }))
      const r = await run('#agents', async () => { await tool('OpenCode'); await page.waitForTimeout(1500); await tool('Claude Code') })
      if (reducedMotion !== 'reduce') say(r.way < 30 || r.step < r.way * 0.5, 'another tool: the page glides', JSON.stringify(r))
      const asked = await run('#agents', () => page.locator('#agents').getByRole('button', { name: 'Pick a day' }).click())
      await page.waitForTimeout(3000)
      if (reducedMotion !== 'reduce') say(asked.step < 40, 'another question: nothing jumps', JSON.stringify(asked))
      say(!page.faults.length, 'no errors', page.faults.join(' | '))
      await page.context().close()
    }
  },
  async slide(browser) {
    const page = await open(browser)
    const slide = page.getByRole('slider', { name: /Slide to start/ })
    await slide.scrollIntoViewIfNeeded()
    await slide.focus()
    await page.keyboard.press('End')
    await page.waitForURL('**/docs', { timeout: 15000 }).then(() => say(true, 'the slide ends in the docs'), () => say(false, 'the slide ends in the docs', page.url()))
    say((await page.locator('header.sticky').count()) === 1, 'the docs have their own bar')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async kinds(browser) {
    const width = Number(process.env.WIDTH || 1280)
    const page = await open(browser, { viewport: { width, height: 860 } })
    await go(page, '#components', 300)
    const set = page.locator('#components')
    const [part, of] = (process.env.SHARD || '0/1').split('/').map(Number)
    const slugs = await set.locator('select').first().locator('option').evaluateAll((all) => all.map((o) => o.value))
    const [empty, wide] = [[], []]
    for (let i = part; i < slugs.length; i += of) {
      if (width < 1024) await set.locator('select').first().selectOption(slugs[i])
      else await set.getByRole('option').nth(i).click()
      const live = set.locator(`[data-piece="${slugs[i]}"] > div > :not([data-left]) [data-live] > *`).first()
      if (!(await live.waitFor({ timeout: 8000, state: 'attached' }).then(() => true, () => false))) { empty.push(slugs[i]); continue }
      await page.waitForTimeout(300)
      if (await live.evaluate((e) => e.getBoundingClientRect().width > e.closest('[data-piece]').clientWidth + 1 || document.documentElement.scrollWidth > innerWidth)) wide.push(slugs[i])
    }
    say(!empty.length, 'every piece is live', empty.join(' '))
    say(!wide.length, 'every piece fits', wide.join(' '))
    say(!page.faults.length, 'no errors', [...new Set(page.faults)].join(' | '))
  },
  async sizes(browser) {
    for (const [width, path, theme] of [[320, '/', 'light'], [390, '/', 'dark'], [768, '/', 'light'], [1024, '/', 'light'], [1920, '/', 'dark']]) {
      const page = await open(browser, { viewport: { width, height: 800 }, colorScheme: theme }, path)
      await go(page, '#agents', 300)
      await page.waitForTimeout(700)
      const over = await page.evaluate(() => {
        const wide = document.documentElement.clientWidth
        const cut = [...document.querySelectorAll('main h1, main h2, main h3, main p, main button, main a')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.no-bar, .sr-only, pre') && (r.left < -1 || r.right > wide + 1) })
        return [document.documentElement.scrollWidth - wide, ...cut.map((e) => e.textContent.slice(0, 30))]
      })
      say(over[0] <= 0 && over.length === 1, `nothing is cut at ${width} px, ${path}`, JSON.stringify(over))
      say(!page.faults.length, `no errors at ${width} px`, page.faults.join(' | '))
      await page.context().close()
    }
  },
  // The files of the page's version are gone (a new one went online), or there is no connection.
  async gone(browser) {
    for (const newer of [true, false]) {
      const page = await open(browser, { viewport: { width: 393, height: 800 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })
      await go(page, '[data-piece]')
      await page.locator('[data-piece] [data-live]').waitFor({ timeout: 30000 })
      let [loads, gone] = [0, true]
      page.on('framenavigated', () => loads++)
      await page.context().route('**/assets/**', (r) => (gone ? r.fulfill({ status: 404, body: '' }) : r.fallback()))
      await page.context().route((u) => u.pathname === '/', async (r) => {
        if (!newer) return r.abort()
        if (r.request().isNavigationRequest()) return (gone = false), r.fallback()
        r.fulfill({ status: 200, contentType: 'text/html', body: '<script src="/assets/index-another.js"></script>' })
      })
      const before = await page.evaluate(() => scrollY)
      await page.locator('select').first().selectOption('chart')
      if (!newer) {
        const again = page.locator('[data-piece] button', { hasText: 'Try again' })
        await again.waitFor({ timeout: 15000 }).catch(() => {})
        say(await again.isVisible(), 'without a connection it says so', '')
        say(!loads, 'and the page is left alone', String(loads))
        gone = false
        await again.click()
      }
      const there = page.locator('[data-piece=chart] [data-live] svg').first()
      await there.waitFor({ timeout: 30000 }).catch(() => {})
      say(await there.isVisible(), newer ? 'after a new version the chart is there' : 'tried again, it is there')
      if (newer) {
        await page.waitForTimeout(1500)
        const after = await page.evaluate(() => scrollY)
        say(loads === 1 && Math.abs(after - before) < 60, 'loaded anew once, at the same place', JSON.stringify({ loads, before, after }))
      }
      await page.context().close()
    }
  },
}
;(async () => {
  const only = process.env.PART ? process.env.PART.split(',') : Object.keys(parts)
  const browser = await chromium.launch({ args })
  for (const name of only) await parts[name](browser).catch((e) => say(false, name, e.message.slice(0, 400)))
  await browser.close()
  console.log(bad ? `${bad} FAILED` : 'ALL PASS')
  process.exit(bad ? 1 : 0)
})()
