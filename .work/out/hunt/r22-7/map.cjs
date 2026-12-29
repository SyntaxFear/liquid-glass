const marks = (p) => p.locator('[data-mark]').evaluateAll((all) => all.map((el) => { const b = el.getBoundingClientRect(), m = el.closest('[data-glass-map]').getBoundingClientRect(); return { name: el.getAttribute('aria-label'), x: Math.round(b.x + b.width / 2 - m.x), y: Math.round(b.y + b.height / 2 - m.y), h: m.height, w: m.width } }))
module.exports = async ({ open, ok }) => {
  const q = { nogl: true, wait: 700 }
  let p = await open('map/Switch', q)
  const srcs = () => p.locator('[data-glass-map] img').evaluateAll((a) => a.map((i) => /224422/.test(i.src) ? 'sat' : 'str').join())
  let before = await srcs(); await p.getByText('Satellite').click(); await p.waitForTimeout(800)
  ok('another tiles function lays the other ground', /sat/.test(await srcs()) && !/str/.test(await srcs()), before + ' -> ' + (await srcs()))
  await p.done()
  p = await open('map/Inline', q); let a = await p.evaluate(() => window.asked), first = await p.locator('[data-glass-map] img').first().elementHandle()
  await p.getByText('Again').click(); await p.waitForTimeout(300)
  ok('a function written in the render lays nothing anew', await first.evaluate((e) => e.isConnected), a); await p.done()
  p = await open('map/FitMount', { ...q, wait: 1500 }); let m = await marks(p)
  ok('fit in the first effect shows both', m.filter((x) => /Old|Park/.test(x.name)).length === 2 && !m.some((x) => /Vienna/.test(x.name) && x.x > 0 && x.x < x.w), JSON.stringify(m)); await p.done()
  p = await open('map/GoMount', { ...q, wait: 1500 }); m = await marks(p)
  let v = m.find((x) => /Vienna/.test(x.name)); ok('goTo in the first effect goes there', v && Math.abs(v.x - v.w / 2) < 5 && m.filter((x)=>/Old/.test(x.name)).length === 0, JSON.stringify(m)); await p.done()
  p = await open('map/Late', q); await p.getByText('Load').click(); await p.waitForTimeout(900); m = await marks(p)
  ok('late places are seen', m.length === 2 && m.every((x) => x.x > 0 && x.x < x.w && x.y > 0 && x.y < x.h), JSON.stringify(m))
  await p.getByText('None').click(); await p.waitForTimeout(400); ok('emptied', (await marks(p)).length === 0); await p.done()
  p = await open('map/Spot', q); await p.locator('[data-mark]').first().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(900)
  const act = () => p.evaluate(() => document.activeElement.tagName + ':' + (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent).slice(0, 40))
  console.log('after enter', await act()); await p.waitForTimeout(500); let has = await p.getByRole('button', { name: 'Lawyer' }).count(); console.log('list', has, await p.locator('[data-glass-map]').innerText())
  await p.getByRole('button', { name: 'Lawyer' }).last().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(700); console.log('after pick', await act()); 
  ok('the focus is not lost picking from the list', !/^BODY/.test(await act()), await act())
  await p.keyboard.press('Escape'); await p.waitForTimeout(400); ok('Escape closes', (await p.locator('[data-glass-map] [role=region]:not([inert])').count()) === 0); await p.done()
  p = await open('map/Form', { ...q, width: 420 }); 
  for (const b of await p.locator('[data-glass-map] button:visible').all()) { await b.click({ timeout: 1500 }).catch((e) => console.log('click', e.message.slice(0, 80))) ; await p.waitForTimeout(100) }
  ok('nothing in it sends the form', !(await p.evaluate(() => window.sent)), await p.evaluate(() => window.sent)); await p.locator('input[name=x]').press('Enter'); ok('and it sends nothing', (await p.evaluate(() => window.data)) === 1); 
  ok('no wider than the page', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.done()
}
