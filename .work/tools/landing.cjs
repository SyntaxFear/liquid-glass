// The landing page as people use it. node landing.cjs [base url]   (LANG=tr for Turkish)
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
const parts = {
  async use(browser) {
    const page = await open(browser)
    const drop = page.locator('section [aria-hidden].cursor-grab')
    const from = await drop.boundingBox()
    await page.mouse.move(from.x + 40, from.y + 40)
    await page.mouse.down()
    await page.mouse.move(from.x + 240, from.y + 120, { steps: 8 })
    await page.mouse.up()
    await page.waitForTimeout(300)
    const to = await drop.boundingBox()
    say(Math.abs(to.x - from.x - 200) < 3 && Math.abs(to.y - from.y - 80) < 3, 'the drop goes where it is carried', JSON.stringify([from, to]))
    const hour = page.getByRole('slider', { name: 'Time of day' })
    const before = await hour.getAttribute('aria-valuenow').catch(() => null) ?? await hour.inputValue()
    await hour.focus()
    await page.keyboard.press('End')
    await page.waitForTimeout(300)
    const after = await hour.getAttribute('aria-valuenow').catch(() => null) ?? await hour.inputValue()
    say(before !== after, 'the keyboard turns the hour', `${before} ${after}`)
    const ink = await page.locator('h1').evaluate((e) => getComputedStyle(e.closest('.text-center')).color)
    say(/255/.test(ink), 'the headline is white at night', ink)
    await page.locator('#agents').scrollIntoViewIfNeeded()
    await page.evaluate(() => scrollTo(0, document.querySelector('#agents').getBoundingClientRect().top + scrollY + 200))
    await page.waitForTimeout(400)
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
    const page = await open(browser)
    await page.locator('#components').scrollIntoViewIfNeeded()
    const kinds = page.locator('#components [role=group].flex-wrap > button')
    let empty = []
    const [part, of] = (process.env.SHARD || '0/1').split('/').map(Number)
    for (let i = part; i < (await kinds.count()); i += of) {
      await kinds.nth(i).click()
      const row = page.locator('#components ul.no-bar')
      const wide = await row.evaluate((e) => e.scrollWidth)
      for (let x = 0; x < wide; x += 900) {
        await row.evaluate((e, x) => (e.scrollLeft = x), x)
        await page.waitForTimeout(350)
      }
      await page.waitForTimeout(800)
      empty.push(...(await row.evaluate((e) => [...e.children].filter((li) => !li.querySelector('.arrive')?.childElementCount).map((li) => li.dataset.slug))))
      const wideOnes = await row.evaluate((e) => [...e.children].filter((li) => { const a = li.querySelector('.arrive > *'); return a && a.getBoundingClientRect().width > li.clientWidth + 1 }).map((li) => li.dataset.slug))
      if (wideOnes.length) say(false, 'fits its stage', wideOnes.join(' '))
    }
    say(!empty.length, 'every component of every kind is live', empty.join(' '))
    say(!page.faults.length, 'no errors', [...new Set(page.faults)].join(' | '))
  },
  async sizes(browser) {
    for (const [width, path, theme] of [[320, '/', 'light'], [390, '/tr', 'dark'], [768, '/', 'light'], [1024, '/tr', 'light'], [1920, '/', 'dark']]) {
      const page = await open(browser, { viewport: { width, height: 800 }, colorScheme: theme }, path)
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
}
;(async () => {
  const only = process.env.PART ? process.env.PART.split(',') : Object.keys(parts)
  const browser = await chromium.launch({ args })
  for (const name of only) await parts[name](browser).catch((e) => say(false, name, e.message.slice(0, 400)))
  await browser.close()
  console.log(bad ? `${bad} FAILED` : 'ALL PASS')
  process.exit(bad ? 1 : 0)
})()
