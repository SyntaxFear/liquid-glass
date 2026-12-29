const J = JSON.stringify, G = { nogl: true, timeout: 5000 }
const focus = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + ' ' + (a.getAttribute('aria-label') ?? a.textContent.slice(0, 40)) })
const log = (p) => p.evaluate(() => log.splice(0))
const pick = (p, t) => p.locator('label', { hasText: t }).click({ force: true })
const S = __dirname + '/'
const line = async (p, l, a, b) => { const r = await l.boundingBox(); await p.mouse.move(r.x + r.width * a[0], r.y + r.height * a[1]); await p.mouse.down(); await p.mouse.move(r.x + r.width * b[0], r.y + r.height * b[1], { steps: 8 }); await p.mouse.up() }
const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
const T = {
  async songs({ open, ok, settle }) {
    const p = await open('one/Songs', G)
    await pick(p,'Slow train'); await settle(p, 400); ok('voted: 12 of 28', /43%/.test(await p.locator('main').last().innerText()), await p.locator('main').last().innerText())
    await p.getByRole('radio').first().focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); const at = await p.evaluate(() => document.activeElement.closest('[data-poll-answer]').innerText)
    await p.getByText('live', { exact: true }).evaluate((e) => e.click()); await settle(p, 2600); await p.getByText('live', { exact: true }).evaluate((e) => e.click())
    console.log('focus', at.split('\n')[0], '->', await p.evaluate(() => document.activeElement.closest('[data-poll-answer]')?.innerText.split('\n')[0]), J(await log(p)))
    ok('sorted live: one chosen, the same', await p.evaluate(() => [...document.querySelectorAll('[role=radio][aria-checked=true]')].map((e) => e.closest('[data-poll-answer]').innerText.split('\n')[0]).join()) === 'Slow train')
    await p.getByLabel('Another song').fill('Our own'); await p.keyboard.press('Enter'); await settle(p, 500); console.log(await p.locator('main').last().innerText())
    await p.getByText('take back').click(); await settle(p, 400); ok('taken back: no shares', !/%/.test(await p.locator('main').last().innerText())); await pick(p,'Our own'); await settle(p, 300); console.log(J(await log(p)), await p.locator('[role=status]').first().textContent()); await p.done()
  },
  async days({ open, ok, settle }) {
    const p = await open('one/Days', { ...G, width: 390, height: 700, touch: true }); await p.getByText('Which days?').tap(); await settle(p, 700)
    for (const d of ['Monday', 'Wednesday', 'Friday', 'Monday']) await p.locator('label', { hasText: d }).tap({ force: true })
    await settle(p, 400); await p.screenshot({ path: S + 'days.png' }); await p.getByText('Done', { exact: true }).tap(); await settle(p, 600); ok('sent', (await p.locator('[data-sent]').textContent()) === 'Wednesday,Friday', await p.locator('[data-sent]').textContent()); ok('w', (await wide(p)) <= 0); await p.getByText('Which days?').tap(); await settle(p, 600); ok('kept', (await p.locator('[role=checkbox][aria-checked=true]').count()) === 2); await p.done()
  },
  async fetched({ open, ok, settle }) { const p = await open('one/Fetched', { ...G, wait: 100 }); await settle(p, 900); console.log(await p.locator('main').last().innerText()); await pick(p,'No'); await settle(p, 200); console.log(J(await p.locator('[data-poll-answer]').allInnerTexts())); await settle(p, 900); console.log(J(await p.locator('[data-poll-answer]').allInnerTexts())); await p.done() },
  async notebook({ open, ok, settle }) {
    const p = await open('one/Notebook', G), c = p.locator('[data-drawer-no-drag], canvas').first(); const sheet = p.getByRole('application').or(p.locator('[aria-label^="Sheet"],[aria-roledescription]')).first(); console.log(await p.evaluate(() => [...document.querySelectorAll('main [role],main canvas')].map((e) => e.tagName + ' ' + e.getAttribute('role') + ' ' + e.getAttribute('aria-label')).join('; ')))
    const box = p.getByRole('application'); const n = () => p.evaluate(() => pages.map((d) => d?.strokes.length ?? 0).join())
    await line(p, box, [.2, .6], [.6, .8]); await line(p, box, [.2, .8], [.6, .6]); await settle(p, 200); ok('two', (await n()) === '2,0,0', await n())
    await p.getByText('Page 2').click(); await settle(p, 200); await line(p, box, [.3, .6], [.5, .8]); await settle(p, 200); ok('one on 2', (await n()) === '2,1,0', await n())
    const u = p.getByRole('button', { name: 'Undo' }); for (let i = 0; i < 4; i++) if (await u.isEnabled()) { await u.click(); await settle(p, 100); console.log('undo', i, await n()) }
    await p.getByText('Page 1').click(); await settle(p, 200); console.log('page 1', await n(), 'undo on', await u.isEnabled()); if (await u.isEnabled()) { await u.click(); await settle(p, 150); console.log('undo there', await n()) } console.log(J(await log(p))); await p.done()
  },
  async car({ open, ok, settle }) {
    const p = await open('one/Car', { ...G, width: 390, height: 780 }); await p.getByText('Mark a scratch').click(); await settle(p, 700); const box = p.getByRole('application'); await line(p, box, [.3, .3], [.6, .6]); await settle(p, 200); await p.screenshot({ path: S + 'car.png' })
    await p.getByText('Next photo').click(); await settle(p, 300); ok('clear', await p.getByRole('button', { name: 'Clear' }).isDisabled().catch(() => 'menu')); const u = p.getByRole('button', { name: 'Undo' }); console.log('undo after next', await u.isEnabled()); console.log('focus', await focus(p)); await line(p, box, [.3, .3], [.6, .6]); await settle(p, 150); await p.getByText('Next photo').click(); await settle(p, 200); ok('2 pictures', (await p.evaluate(() => saved.length)) === 2); await p.keyboard.press('Escape'); await settle(p, 500); ok('shut', (await p.getByRole('dialog').count()) === 0); await p.done()
  },
  async shop({ open, ok, settle }) {
    const p = await open('one/Shop', { ...G, height: 900 }), add = p.getByRole('button', { name: /Add to cart/ })
    await add.nth(0).click(); await add.nth(1).click(); await add.nth(3).click(); await settle(p, 700); console.log(await p.locator('header').innerText()); await settle(p, 2500); await add.nth(0).click(); await settle(p, 500)
    await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 600); const d = p.getByRole('dialog'); console.log(await d.innerText(), '| focus', await focus(p))
    const q = d.locator('input'); await q.nth(0).click(); await p.keyboard.press('Control+a'); await p.keyboard.type('12'); await settle(p, 200); console.log(J(await log(p))); await p.keyboard.press('Tab'); await settle(p, 900); ok('12 mugs', /\$394\.00/.test(await d.innerText()) || /394/.test(await d.innerText()), await d.innerText())
    await d.getByRole('button', { name: /^Remove Reading/ }).click(); await settle(p, 900); console.log('after remove focus', await focus(p), 'dialogs', await d.count()); await p.screenshot({ path: S + 'shop.png' }); await p.getByRole('button', { name: 'Undo' }).click(); await settle(p, 900); console.log('dialog after undo', await d.count(), J(await p.evaluate(() => items.map((i) => i.id + i.quantity)))); if (!(await d.count())) { await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 600) }
    ok('rows are whole', await d.evaluate((e) => [...e.querySelectorAll('li,[data-glass-item]')].every((r) => r.getBoundingClientRect().height > 40)), J(await d.locator('li').evaluateAll((a) => a.map((r) => r.getBoundingClientRect().height))))
    await p.keyboard.press('Escape'); await settle(p, 400); await p.getByRole('button', { name: 'EUR' }).click(); await settle(p, 900); await p.getByRole('button', { name: /^Cart/ }).click(); await settle(p, 700); console.log(await d.innerText()); await d.getByRole('button', { name: 'Check out' }).click(); await settle(p, 1600); console.log(await d.innerText(), 'focus', await focus(p)); await p.done()
  },
  async seen({ open, ok, settle }) {
    const p = await open('one/Seen', { ...G, width: 390, height: 780, touch: true }); await settle(p, 300); await p.screenshot({ path: S + 'seen.png' }); await p.getByRole('button', { name: 'Quick look' }).first().tap(); await settle(p, 600); ok('dialog', (await p.getByRole('dialog').count()) === 1); await p.getByText('Close', { exact: true }).tap(); await settle(p, 500); await p.getByRole('button', { name: /Add to cart/ }).first().tap(); await settle(p, 200); ok('add', J(await log(p)) === '["add mug"]'); ok('no go', !(await p.evaluate(() => location.hash))); await p.getByText('Enamel mug').first().tap(); ok('goes', (await p.evaluate(() => location.hash)) === '#mug'); ok('w', (await wide(p)) <= 0, await wide(p)); await p.done()
  },
  async steps({ open, ok, settle }) {
    const p = await open('one/Steps', { ...G, wait: 100 }); await p.getByRole('button', { name: /First steps/ }).click(); await settle(p, 400); console.log(await p.getByRole('dialog').innerText()); await settle(p, 1200); console.log(await p.getByRole('dialog').innerText()); await p.getByRole('button', { name: 'Invite' }).click(); await settle(p, 700); console.log('dialogs', await p.getByRole('dialog').count()); await p.getByLabel('Mail').fill('a@b'); await p.getByRole('button', { name: 'Send', exact: true }).click(); await settle(p, 900); console.log('after', await p.getByRole('dialog').count(), 'focus', await focus(p)); console.log(await p.locator('body').innerText()); if (await p.getByRole('button', { name: 'Import' }).count()) { await p.getByRole('button', { name: 'Import' }).click(); await settle(p, 700); console.log(await p.getByRole('dialog').innerText(), await focus(p)) } await p.getByRole('checkbox').nth(1).click(); await settle(p, 500); console.log(J(await log(p))); await p.done()
  },
}
module.exports = async (x) => { for (const k of (process.env.K ?? Object.keys(T).join()).split(',')) try { console.log('##', k); await T[k](x) } catch (e) { x.ok(k + ' ran to the end', false, e.message.slice(0, 500)) } }
