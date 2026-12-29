const path = require('path'), fs = require('fs')
const D = __dirname, ONLY = process.env.ONLY && process.env.ONLY.split(',')
const T = {}
module.exports = async (x) => { for (const k in T) if (!ONLY || ONLY.includes(k)) try { await T[k](x) } catch (e) { x.ok(`${k} ran to the end`, false, e.message.slice(0, 500)) } }
const act = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''} ${a.textContent.slice(0, 40)}` })
T.mail = async ({ open, ok, settle }) => {
  for (const o of [{ nogl: true }, { nogl: true, width: 390, height: 844, touch: true }]) {
    const p = await open('a/Mail', o); const hit = (l) => (o.touch ? l.tap() : l.click())
    await p.getByLabel('Search').fill('march'); await settle(p, 200)
    await hit(p.getByRole('button', { name: /March/ })); await settle(p, 900)
    ok('march shown', /Total 200/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText())
    await hit(p.getByRole('button', { name: 'Send', exact: true })); await settle(p, 600)
    await p.screenshot({ path: `${D}/mail-${o.touch ? 'm' : 'd'}.png` })
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await settle(p, 100)
    await hit(p.getByRole('menuitem', { name: 'By mail' })); await settle(p, 500)
    ok('sent march', /mail Invoice March/.test(await p.locator('#log').innerText()), await p.locator('#log').innerText())
    ok('still open', await p.getByRole('dialog').count() === 1); ok('focus after menu', /Send/.test(await act(p)), await act(p))
    await p.keyboard.press('Escape'); await settle(p, 500); ok('shut', await p.getByRole('dialog').count() === 0); ok('focus on item', /March/.test(await act(p)), await act(p))
    await p.getByLabel('Search').fill(''); await settle(p, 200); await hit(p.getByRole('button', { name: /January/ })); await settle(p, 700)
    ok('january', /Total 0/.test(await p.getByRole('dialog').innerText())); await p.keyboard.press('ArrowRight'); await settle(p, 400); await hit(p.getByRole('button', { name: 'Delete' })); await settle(p, 500)
    ok('after delete: march', /Total 200/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText())
    await p.keyboard.press('ArrowLeft'); await settle(p, 500); ok('left: january', /Total 0/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText())
    await p.keyboard.press('Space'); await settle(p, 600); ok('space', true, `${await act(p)} open ${await p.getByRole('dialog').count()}`); await p.done()
  }
}
T.chosen = async ({ open, ok, settle }) => {
  const p = await open('a/Chosen', { nogl: true }); const f = (name, mimeType, s) => ({ name, mimeType, buffer: Buffer.from(s) })
  await p.locator('#f').setInputFiles([f('a.txt', 'text/plain', 'AAA'), f('b.html', 'text/html', '<script>window.x=1</script>hey')])
  await p.locator('#f').setInputFiles([f('a.txt', 'text/plain', 'other A'), f('empty.txt', 'text/plain', ''), f('d.docx', '', 'PK')]); await settle(p, 300)
  const b = p.locator('main button'); ok('5', await b.count() === 5); await b.nth(2).click(); await settle(p, 600); ok('second a', /other A/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText())
  await p.keyboard.press('ArrowRight'); await settle(p, 500); await p.screenshot({ path: D + '/empty.png' }); await p.keyboard.press('ArrowRight'); await settle(p, 500); ok('docx', /no preview/.test(await p.getByRole('dialog').innerText()), await p.getByRole('dialog').innerText()); await p.done()
}
T.url = async ({ open, ok, settle }) => {
  const p = await open('a/Url', { nogl: true }); await p.getByRole('button', { name: /March/ }).click(); await settle(p, 700)
  ok('march by url', /Total 200/.test(await p.getByRole('dialog').innerText().catch(() => 'none')), `${await p.locator('#at').innerText()}`)
  await p.keyboard.press('ArrowRight'); await settle(p, 400); await p.goBack(); await settle(p, 500); ok('back march', /Total 200/.test(await p.getByRole('dialog').innerText().catch(() => 'none')), await p.locator('#at').innerText())
  await p.goBack(); await settle(p, 700); ok('at', true, await p.locator('#at').innerText()); await p.goBack(); await settle(p, 700); ok('at2', true, await p.locator('#at').innerText() + ' ' + await p.getByRole('dialog').count()); await p.done()
}
T.poster = async ({ open, ok, settle }) => {
  const p = await open('a/Poster', { nogl: true }); const v = () => p.locator('#v').innerText()
  const b = p.locator('main button').first(); ok('btn', true, await b.innerText() + '|' + await b.getAttribute('aria-label')); await b.click(); await settle(p, 700)
  ok('untouched', (await v()).includes('tomato'), await v()); await p.screenshot({ path: D + '/poster.png' })
  const s = p.getByRole('dialog').getByRole('slider'); ok('sliders', true, (await s.evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') + '=' + (x.getAttribute('aria-valuetext') ?? x.value)))).join(' ; '))
  await s.nth(1).focus(); await p.keyboard.press('Enter'); for (let i = 0; i < 5; i++) await p.keyboard.press('ArrowRight'); await settle(p, 200); ok('45%', (await v()).includes('45%'), await v() + ' commits ' + await p.locator('#n').innerText())
  await p.getByRole('dialog').locator('button').evaluateAll((e) => e.map((x) => x.getAttribute('aria-label') || x.textContent)).then((x) => ok('buttons', true, x.join(' | ')))
  await p.keyboard.press('Escape'); await settle(p, 500); const was = await v(); await p.reload(); await settle(p, 1200); ok('second visit', await v() === was, await v()); await p.locator('main button').first().click(); await settle(p, 600); ok('n 0', await p.locator('#n').innerText() === '0'); await p.done()
}
T.gform = async ({ open, ok, settle }) => {
  const p = await open('a/GForm', { nogl: true }); await p.getByRole('button', { name: 'Save' }).click(); ok('fd', true, await p.locator('#d').innerText())
  await p.locator('form button').first().click(); await settle(p, 600); const s = p.getByRole('dialog').getByRole('slider'); await s.first().focus(); await p.keyboard.press('Delete'); await settle(p, 200); await p.keyboard.press('Escape'); await settle(p, 500); await p.getByRole('button', { name: 'Save' }).click(); ok('fd2', true, await p.locator('#d').innerText()); await p.getByRole('button', { name: 'Reset' }).click(); await p.getByRole('button', { name: 'Save' }).click(); ok('fd3', true, await p.locator('#d').innerText()); await p.done()
}
T.gpanels = async ({ open, ok, settle }) => {
  for (const o of [{ }, { theme: 'dark', width: 390, height: 844, touch: true }]) { const p = await open('a/GPanels', o); const s = p.getByRole('slider'); const b = await s.first().boundingBox(); 
    if (o.touch) { await p.touchscreen.tap(b.x + b.width / 2 + 100, b.y + b.height / 2) } else { await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + 60, b.y + 10, { steps: 5 }); await p.mouse.up() }
    await settle(p, 900); ok('v', true, await p.locator('#v').innerText()); await p.screenshot({ path: `${D}/gp-${o.touch ? 'm' : 'd'}.png`, fullPage: true }); await p.done() }
}
T.cinema = async ({ open, ok, settle }) => {
  for (const o of [{ }, { theme: 'dark', width: 390, height: 844, touch: true }]) { const p = await open('a/Cinema', o); const hit = (n) => { const l = p.getByRole('checkbox', { name: n }); return o.touch ? l.tap() : l.click() }
    for (const n of ['C 3', 'C 4', 'C 5', 'C 6', 'D 1']) await hit(new RegExp('^' + n)); await settle(p, 300); ok('four', await p.locator('#s').innerText() === 'C3 C4 C5 C6', await p.locator('#s').innerText()); ok('said', true, await p.locator('[role=status]').first().innerText())
    await p.screenshot({ path: `${D}/cin-${o.touch ? 'm' : 'd'}.png` })
    await p.getByText('Saturday').first().click(); await settle(p, 600); ok('sat', await p.locator('#s').innerText() === 'C5 C6', await p.locator('#s').innerText() + ' / ' + (await p.locator('[role=status]').allInnerTexts()).join('|'))
    await hit(/^C 2/); await hit(/^D 5/); await p.getByRole('button', { name: /Reserve/ }).click(); ok('booked', /sat C5 C6 C2 D5/.test(await p.locator('#o').innerText()), await p.locator('#o').innerText()); await p.reload(); await settle(p, 1200); ok('second visit', true, await p.locator('#s').innerText()); await p.done() }
}
T.plane = async ({ open, ok, settle }) => {
  const p = await open('a/Plane', { nogl: true }); const hit = (n) => p.getByRole('checkbox', { name: n }).click(); await hit(/^A 1/); await p.getByRole('button', { name: /Ben/ }).click(); await settle(p, 200); ok('ben 0', true, await p.locator('#of').innerText()); await hit(/^A 2/); await p.getByRole('button', { name: /Cleo/ }).click(); await hit(/^B 3/); await p.getByRole('button', { name: /Ana/ }).click(); await settle(p, 200); await p.getByRole('button', { name: /Ben/ }).click(); await settle(p, 200)
  ok('each keeps theirs', await p.locator('#of').innerText() === '{"0":["A1"],"1":["A2"],"2":["B3"]}', await p.locator('#of').innerText()); await p.done()
}
const lay = (p) => p.evaluate(() => { const r = [...document.querySelectorAll('[data-n]')].map((e) => { const b = e.getBoundingClientRect(); return [e.dataset.n, b.x | 0, b.y | 0, b.width | 0, b.height | 0] }); let bad = 0; for (const a of r) for (const b of r) if (a !== b && a[1] < b[1] + b[3] - 1 && b[1] < a[1] + a[3] - 1 && a[2] < b[2] + b[4] - 1 && b[2] < a[2] + a[4] - 1) bad++; return { bad, end: Math.max(...r.map((a) => a[2] + a[4])) | 0, foot: document.querySelector('#foot').getBoundingClientRect().y | 0, wide: document.documentElement.scrollWidth, r: r.map((a) => a.join(',')).join(' ') } })
T.notes = async ({ open, ok, settle }) => {
  for (const o of [{ nogl: true }, { theme: 'dark', width: 390, height: 844, touch: true }]) { const p = await open('a/Notes', o); const see = async (s) => { await settle(p, 700); const l = await lay(p); ok(s, !l.bad && l.foot >= l.end - 1 && l.foot < l.end + 40, JSON.stringify(l)) }
    await see('first'); await p.getByRole('button', { name: 'More' }).nth(1).click(); await see('unfolded'); await p.getByRole('button', { name: 'New' }).click(); await see('new'); await p.getByRole('button', { name: 'Delete 3' }).click(); await see('deleted'); ok('focus', true, await act(p)); await p.getByRole('button', { name: 'Filter' }).click(); await see('filter'); await p.getByRole('button', { name: 'Filter' }).click(); await see('all'); await p.setViewportSize({ width: 700, height: 700 }); await see('700'); await p.screenshot({ path: `${D}/not-${o.touch ? 'm' : 'd'}.png` }); await p.done() }
}
T.photos = async ({ open, ok, settle }) => { const p = await open('a/Photos', {}); await settle(p, 500); const l = await lay(p); ok('photos', !l.bad && l.foot >= l.end - 1, JSON.stringify(l)); await p.screenshot({ path: `${D}/pho.png` }); await p.done() }
