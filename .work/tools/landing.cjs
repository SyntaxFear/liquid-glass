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
  // The opening's controls, and what the page is for.
  async opening(browser) {
    const page = await open(browser)
    const hour = page.getByRole('slider', { name: 'Time of day' })
    const value = async () => Number((await hour.getAttribute('aria-valuenow').catch(() => null)) ?? (await hour.inputValue()))
    const tab = (name) => page.locator('main > section').first().getByRole('tab', { name })
    await tab('Sunset').click()
    await page.waitForTimeout(500)
    say(Math.abs((await value()) - 19.4) < 0.1, 'Sunset takes the hour there', await value())
    for (const name of ['Night', 'Sunrise', 'Day', 'Night', 'Sunrise']) await tab(name).click()
    await page.waitForTimeout(500)
    say(Math.abs((await value()) - 6.4) < 0.1 && (await tab('Sunrise').getAttribute('aria-selected')) === 'true', 'pressed fast, the last one counts', await value())
    await hour.focus()
    await page.keyboard.press('End')
    await page.waitForTimeout(300)
    say((await tab('Night').getAttribute('aria-selected')) === 'true', 'the slider takes the bar along')
    await page.getByRole('button', { name: 'In °C' }).click()
    say(await page.getByRole('button', { name: 'In °F' }).isVisible(), 'the degrees change')
    const people = page.locator('main > section').nth(1)
    for (const [who, to] of [['Just looking', '#make'], ['I design', '#components'], ['I build', '#start'], ['I use AI', '#agents']]) {
      await people.getByRole('radio', { name: who }).click()
      await page.waitForTimeout(250)
      const link = people.locator('a[href^="#"]')
      say((await link.getAttribute('href')) === to && (await page.locator(to).count()) === 1, `${who} is shown where to go`)
    }
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async moving(browser) {
    // With motion: turned round on the way, and left while it moves.
    const page = await open(browser, { reducedMotion: 'no-preference' })
    const tab = (name) => page.locator('main > section').first().getByRole('tab', { name })
    await tab('Night').click()
    await page.waitForTimeout(200)
    await tab('Day').click()
    await page.waitForTimeout(3500)
    const at = await page.getByRole('slider', { name: 'Time of day' }).evaluate((e) => e.getAttribute('aria-valuenow') ?? e.value)
    say(Math.abs(at - 13) < 0.1 && (await tab('Day').getAttribute('aria-selected')) === 'true', 'turned round half way, it ends at the last one', at)
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async make(browser) {
    const page = await open(browser)
    await page.locator('#make').scrollIntoViewIfNeeded()
    const make = page.locator('#make')
    const pick = (name) => make.getByRole('radio', { name, exact: true }).click()
    await make.getByRole('radio', { name: 'Button', exact: true }).waitFor()
    const code = () => make.locator('pre').innerText()
    say(/<GlassCard/.test(await code()) && /surface="clear"/.test(await code()), 'the code is that of the first piece', await code())
    await pick('Button')
    await pick('Coloured')
    await pick('SM')
    say(/<GlassButton/.test(await code()) && /size="sm"/.test(await code()) && /bg-\[#0071e3\] text-white/.test(await code()), 'the code follows every change', await code())
    const words = make.getByRole('textbox', { name: 'Words' })
    await words.fill('<b>{a} & "b"</b>')
    const piece = make.getByRole('group').locator('[data-slot=button]')
    say((await piece.innerText()) === '<b>{a} & "b"</b>' && (await code()).includes('{"<b>{a} & \\"b\\"</b>"}'), 'odd words stay words, in the code too', await code())
    await words.fill('W'.repeat(60))
    const [own, stage] = [await piece.boundingBox(), await make.getByRole('group').first().boundingBox()]
    say(own.x >= stage.x && own.x + own.width <= stage.x + stage.width && (await words.inputValue()).length === 24, 'long words stay on the stage', JSON.stringify([own, stage]))
    await words.fill('   ')
    say((await piece.innerText()) === 'Press me', 'no words are its own words again')
    const shape = make.locator('[data-shape]').first()
    const from = await shape.boundingBox()
    await page.mouse.move(from.x + 20 + from.width / 4, from.y + 20 + from.height / 4)
    await page.mouse.down()
    await page.mouse.move(from.x - 2000, from.y - 2000, { steps: 6 })
    await page.mouse.up()
    const to = await shape.boundingBox()
    say(to.x < from.x && to.x + to.width > stage.x + 10 && to.y + to.height > stage.y + 10, 'a shape cannot be lost', JSON.stringify([to, stage]))
    for (let i = 0; i < 12; i++) await make.getByRole('button', { name: 'Surprise me' }).click()
    await make.getByRole('button', { name: 'Start over' }).click()
    say(/<GlassCard/.test(await code()) && /surface="clear"/.test(await code()), 'Start over is the beginning')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async order(browser) {
    const page = await open(browser)
    const order = page.locator('#order')
    await order.scrollIntoViewIfNeeded()
    const more = order.getByRole('button', { name: 'One more' })
    await more.waitFor()
    const total = () => order.locator('p', { hasText: 'Total' }).innerText()
    const has = async (sum) => order.getByText(sum, { exact: true }).count()
    say((await has('€4.50')) > 0, 'a medium latte is €4.50', await total())
    for (let i = 0; i < 14; i++) await more.click({ force: true })
    say((await has('€40.50')) > 0, 'nine is the most', await total())
    const field = order.getByRole('spinbutton').or(order.locator('input[aria-label="How many"]')).first()
    await field.fill('')
    await field.blur()
    await page.waitForTimeout(200)
    say(!/NaN|€0/.test(await total()), 'no number is still an order', await total())
    await field.fill('2')
    await field.blur()
    await order.getByRole('radio', { name: /Matcha/ }).click()
    await order.getByRole('radio', { name: 'Large' }).click()
    await order.getByRole('switch').click()
    say((await has('€13.00')) > 0, 'two large matchas with oat milk are €13', await total())
    const slide = order.getByRole('slider', { name: /Slide to order/ })
    await slide.focus()
    await page.keyboard.press('End')
    await page.getByText('2 × Matcha, large, oat milk').first().waitFor({ timeout: 6000 }).then(() => say(true, 'the order comes in'), () => say(false, 'the order comes in'))
    say(await order.getByText('That is all six.', { exact: false }).isVisible(), 'all six pieces are ticked')
    await page.getByRole('button', { name: 'Undo' }).click()
    say(await page.getByText('Order cancelled').first().waitFor({ timeout: 3000 }).then(() => true, () => false), 'it can be taken back')
    say(!page.faults.length, 'no errors', page.faults.join(' | '))
  },
  async find(browser) {
    for (const [path, ask, names] of [['/', 'What do you need?', { 'pick a date': 'date-picker', 'drop down': 'dropdown-menu', calender: 'calendar' }], ['/tr', 'Neye ihtiyacın var?', { 'TARİH SEÇ': 'date-picker', yildiz: 'rating', 'şifre': 'password-input' }]]) {
      const page = await open(browser, {}, path)
      const set = page.locator('#components')
      await set.scrollIntoViewIfNeeded()
      const field = set.getByRole('searchbox', { name: ask })
      const slugs = () => set.locator('ul.no-bar > li').evaluateAll((all) => all.map((e) => e.dataset.slug))
      const kind = await slugs()
      for (const [need, slug] of Object.entries(names)) {
        await field.fill(need)
        await page.waitForTimeout(900)
        const now = await slugs()
        say(now.includes(slug) && now.length <= 8, `"${need}" finds ${slug}`, now.join(' '))
      }
      await page.waitForTimeout(1500)
      say(await set.locator('ul.no-bar .arrive > *').count() > 0, 'what was found is live')
      await field.fill('qwxz zzkq')
      await page.waitForTimeout(700)
      say(await set.locator('[data-none]').isVisible(), 'nothing found says so')
      await set.locator('[data-none] button').click()
      await page.waitForTimeout(400)
      say((await slugs()).join() === kind.join() && (await field.inputValue()) === '', 'cleared, the kind is back')
      await field.pressSequentially('chart', { delay: 15 })
      for (let i = 0; i < 5; i++) await page.keyboard.press('Backspace')
      await page.waitForTimeout(700)
      say((await slugs()).join() === kind.join(), 'typed and wiped at once, nothing stays behind')
      say(!page.faults.length, `no errors ${path}`, page.faults.join(' | '))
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
      // (Two parts come only as they are near.)
      for (const part of ['#make', '#order']) {
        await page.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), part)
        await page.locator(`${part} .arrive`).first().waitFor()
      }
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
}
;(async () => {
  const only = process.env.PART ? process.env.PART.split(',') : Object.keys(parts)
  const browser = await chromium.launch({ args })
  for (const name of only) await parts[name](browser).catch((e) => say(false, name, e.message.slice(0, 400)))
  await browser.close()
  console.log(bad ? `${bad} FAILED` : 'ALL PASS')
  process.exit(bad ? 1 : 0)
})()
