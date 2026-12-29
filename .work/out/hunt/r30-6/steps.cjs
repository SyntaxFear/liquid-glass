const part = (p) => p.locator('[data-part]')
const mid = async (l) => { const b = await l.boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2, b] }
const J = JSON.stringify
const chart = (label, tag) => async ({ p, pic, ok, calls, settle, focus }) => {
  const g = part(p).locator(`[aria-label="${label}"][tabindex="0"]`).first(); await g.scrollIntoViewIfNeeded(); await pic('rest'); await calls()
  const b = await g.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 }); await pic('read'); let c = await calls(); ok('read', c.some(([n, v]) => n === tag && v), J(c.at(-1)))
  await p.mouse.move(b.x + b.width - 6, b.y + b.height - 6, { steps: 3 }); await pic('at the corner')
  await p.mouse.move(3, 3); await settle(500); await g.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await pic('keys')
  await p.keyboard.press('Escape'); await settle(300); ok('Escape puts the lens away, frame stays', (await calls()).at(-1)?.[1] === null && await part(p).count() === 1); await pic('away')
}
module.exports = {
  async joystick({ p, pic, ok, settle, calls }) {
    const s = part(p).getByRole('slider'); await s.scrollIntoViewIfNeeded(); await pic('rest')
    const [x, y] = await mid(s); await calls(); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y - 30, { steps: 3 }); await pic('held')
    let c = await calls(); ok('told while held', c.length && c.at(-1)[1].x > 0.5, J(c.at(-1)))
    await p.keyboard.press('Escape'); await settle(200); c = await calls(); ok('Escape lets go, frame stays', c.at(-1)?.[1].x === 0 && await part(p).count() === 1, J(c))
    await p.mouse.up(); await s.focus(); await p.keyboard.down('ArrowLeft'); await pic('key'); await p.keyboard.up('ArrowLeft'); await settle(100); c = await calls(); ok('key', c[0]?.[1].x === -1 && c.at(-1)[1].x === 0, J(c))
  },
  async virtual({ p, pic, ok, settle, calls, focus }) {
    const l = part(p).getByRole('list'); await l.scrollIntoViewIfNeeded(); await pic('rest'); const box = part(p).locator('[data-slot=scroll-area-viewport]').first(); const [x, y] = await mid(box)
    await p.mouse.move(x, y); await p.mouse.wheel(0, 3000); await pic('scrolled')
    const r = part(p).locator('li[data-index]').filter({ hasText: /Guest/ }); const seen = await p.evaluate(() => { const v = document.querySelector('[data-part] [data-slot=scroll-area-viewport]').getBoundingClientRect(); const t = document.elementFromPoint(v.x + v.width / 2, v.y + v.height / 2)?.closest('li')?.dataset.index; return t }); ok('rows are there', +seen > 40, seen)
    await p.mouse.click(x, y); await settle(150); const c = await calls(); ok('a press is that row', c.some(([n, v]) => n === 'row' && v === +seen + 1), J(c)); await p.keyboard.press('End'); await pic('end'); ok('End', await part(p).getByText('Guest 5000').count() === 1)
  },
  async wheel({ p, pic, ok, settle, calls }) {
    const h = part(p).getByRole('listbox', { name: 'Hours' }); await h.scrollIntoViewIfNeeded(); await settle(1500); await pic('rest'); await calls()
    const [x, y] = await mid(h); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y - 50, { steps: 4 }); await pic('dragged'); await p.mouse.up(); await settle(1500); await pic('landed'); let c = await calls(); ok('told once', c.filter(([n]) => n === 'h').length === 1, J(c))
    await part(p).getByRole('listbox', { name: 'Minutes' }).focus(); await p.keyboard.press('ArrowDown'); await pic('key'); c = await calls(); ok('key', c.length === 1 && c[0][1] === 35, J(c))
  },
  async apps({ p, pic, ok, settle, calls, focus, frame, gl }) {
    const b = part(p).getByRole('button', { name: 'Apps' }); await b.scrollIntoViewIfNeeded(); await pic('rest'); await b.click(); await settle(gl ? 150 : 80); await pic('middle', false); await settle(600); await pic('open'); ok('focus on the open one', (await focus()).includes('Plan'), await focus())
    await p.keyboard.press('ArrowLeft'); await pic('arrow'); await p.keyboard.press('Escape'); await settle(900); await pic('Escape'); ok('one level', (await part(p).count()) === 1 && (await focus()) === 'Apps', await focus())
    await b.click(); await settle(800); await p.getByRole('button', { name: 'Draw' }).click(); await settle(900); const c = await calls(); ok('chosen', c.some(([n, v]) => n === 'app' && v === 'draw') && (await focus()) === 'Apps', J(c) + await focus())
  },
  async address({ p, pic, ok, settle, calls, focus }) {
    const s = part(p).getByLabel('Street address'); await s.scrollIntoViewIfNeeded(); await pic('rest'); await s.click(); await p.keyboard.type('548', { delay: 30 }); await p.getByRole('option').first().waitFor(); await settle(700); await pic('list'); await p.getByRole('option').nth(1).click(); await settle(700); await pic('filled')
    ok('filled', (await part(p).getByLabel('City').inputValue()) === 'Reno' && (await part(p).getByLabel('State').inputValue()) === 'Nevada', await part(p).getByLabel('State').inputValue())
    await part(p).getByLabel('State').click(); await settle(700); await pic('states'); await p.keyboard.press('Escape'); await settle(500); ok('Escape one level', await part(p).count() === 1)
    await part(p).getByLabel('Country').first().click(); await settle(900); await pic('countries'); await p.keyboard.press('Escape'); await settle(600); ok('Escape one level', await part(p).count() === 1); await pic('after')
  },
  heatmap: chart('Guests', 'cell'),
  days: chart('Runs', 'day'),
  async download({ p, pic, ok, settle, calls, focus }) {
    const bs = part(p).getByRole('button'); await bs.first().scrollIntoViewIfNeeded(); await pic('rest'); await p.evaluate(() => { window.hold = 1; window.slow = 5 }); await bs.first().click(); await settle(900); await pic('runs'); await p.evaluate(() => { window.hold = 0 }); await settle(900); await pic('there'); let c = await calls(); ok('there', c.filter(([n]) => n === 'down').length === 1, J(c))
    await bs.nth(1).click(); await settle(300); await pic('soft runs'); await settle(900); await pic('failed'); c = await calls(); ok('failed', c.filter(([n]) => n === 'downerr').length === 1 && await part(p).count() === 1, J(c))
  },
  async bell({ p, pic, ok, settle, calls, focus }) {
    const b = part(p).getByRole('button', { name: /^Notifications/ }); await b.scrollIntoViewIfNeeded(); await pic('rest'); await b.click(); await settle(80); await pic('middle', false); await settle(900); await pic('open')
    const pane = p.locator('[data-glass-notifications]'); await pane.getByRole('button', { name: /^More/ }).first().click(); await settle(700); await pic('menu'); await p.keyboard.press('Escape'); await settle(600); ok('Escape: menu alone', await pane.count() === 1 && await p.getByRole('menu').count() === 0, String(await p.getByRole('menu').count()))
    await pane.getByRole('button', { name: /^More/ }).first().click(); await settle(600); await p.getByRole('menuitem', { name: 'Clear' }).click(); await settle(900); await pic('one gone'); let c = await calls(); ok('five left', c.at(-1)?.[1] === 5 && await pane.count() === 1 && (await focus()) !== 'BODY', J(c) + await focus())
    await p.keyboard.press('Escape'); await settle(900); await pic('Escape'); ok('one level', await pane.count() === 0 && await part(p).count() === 1 && /^Notif/.test(await focus()), await focus())
  },
  async center({ p, pic, ok, settle, calls, focus }) {
    const pane = part(p).locator('[data-glass-notifications]'); await pane.scrollIntoViewIfNeeded(); await pic('rest'); await pane.getByRole('button', { name: /^More/ }).first().click(); await settle(700); await pic('menu'); await p.getByRole('menuitem', { name: 'Clear' }).click(); await settle(900); await pic('one gone'); ok('focus', (await focus()) !== 'BODY', await focus())
    await pane.getByRole('button', { name: 'Clear Mail' }).click(); await settle(700); await pic('group gone'); ok('focus', (await focus()) !== 'BODY', await focus()); await pane.getByRole('button', { name: 'Clear', exact: true }).first().click(); await settle(900); await pic('none'); ok('none', (await calls()).at(-1)[1] === 0)
  },
  async theme({ p, pic, ok, settle, calls, focus }) {
    const r = part(p).getByRole('radio', { name: 'Dark' }); await r.scrollIntoViewIfNeeded(); await pic('rest'); await part(p).getByText('Dark').first().count(); await r.click({ force: true }); await settle(900); await pic('dark'); let c = await calls(); ok('dark', c.at(-1)?.[1] === 'dark' && await p.evaluate(() => document.documentElement.dataset.theme) === 'dark', J(c))
    await part(p).getByRole('button', { name: /Switch/ }).click(); await settle(900); await pic('compact: light'); ok('light', await p.evaluate(() => document.documentElement.dataset.theme) === 'light' && await part(p).count() === 1)
  },
  async lyrics({ p, pic, ok, settle, calls, focus }) {
    const l = part(p).getByRole('list'); await l.scrollIntoViewIfNeeded(); await pic('rest'); await p.evaluate(() => window.lyr(33)); await settle(900); await pic('further'); await part(p).getByRole('button', { name: /number 8 / }).click(); await settle(900); await pic('pressed'); const c = await calls(); ok('pressed', c.at(-1)?.[1] === 28, J(c)); await p.keyboard.press('ArrowDown'); await pic('key')
  },
  async month({ p, pic, ok, settle, calls, focus }) {
    const b = part(p).getByRole('button', { name: /Month/ }); await b.scrollIntoViewIfNeeded(); await pic('rest'); await b.click(); await settle(100); await pic('middle', false); await settle(900); await pic('open'); await p.getByRole('button', { name: '2026', exact: true }).click(); await settle(600); await pic('years'); await p.keyboard.press('Escape'); await settle(600); ok('years to months', await p.getByRole('gridcell').count() > 0); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(900); await pic('chosen'); const c = await calls(); ok('chosen', c.length === 1 && c[0][1] === '2026-09' && await part(p).count() === 1 && /Month/.test(await focus()), J(c) + await focus())
  },
  async org({ p, pic, ok, settle, calls, focus }) {
    const t = part(p).getByRole('tree'); await t.scrollIntoViewIfNeeded(); await settle(700); await pic('rest'); await part(p).locator('[data-card=mateo]').click(); await settle(600); await pic('chosen'); ok('chosen', (await calls()).at(-1)?.[1] === 'mateo'); await p.keyboard.press('ArrowLeft'); await settle(700); await pic('folded'); await p.keyboard.press('ArrowRight'); await settle(700); await pic('open again')
  },
  async analog({ p, pic, settle }) { await pic('rest'); await p.evaluate(() => window.clock(Date.UTC(2026, 9, 16, 14, 5, 30))); await settle(600); await pic('other time') },
  async flip({ p, pic, settle }) { await pic('rest'); await p.evaluate(() => window.clock(Date.UTC(2026, 9, 16, 14, 5, 30))); await settle(200); await pic('falls', false); await settle(900); await pic('other time') },
  async leader({ p, pic, ok, settle, calls, focus }) {
    const r = part(p).getByRole('button', { name: 'Mateo Silva' }); await r.scrollIntoViewIfNeeded(); await pic('rest'); await r.focus(); await p.evaluate(() => window.lead((x) => x.map((o) => o.id === 'ma' ? { ...o, score: 1200 } : o))); await settle(120); await pic('on the way', false); await settle(900); await pic('first'); ok('focus along', /Mateo/.test(await focus()), await focus()); await p.keyboard.press('Enter'); ok('pressed', (await calls()).length === 1)
  },
}
module.exports.centerbare = module.exports.center
