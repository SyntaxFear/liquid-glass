// an error at the foot, numbers, forms, menus, ranges, lightbox
const seen = (p) => p.evaluate(() => { const e = [...document.querySelectorAll('[data-shown] [role=alert],[data-shown] [data-slot="field-error"],[data-shown]')].pop(); if (!e) return 'no message'; const r = e.getBoundingClientRect(); const box = e.closest('[data-box]')?.getBoundingClientRect(); const foot = document.querySelector('footer')?.getBoundingClientRect().top; return `message ${Math.round(r.top)}-${Math.round(r.bottom)}; box ends ${box ? Math.round(box.bottom) : '-'}; outer ends ${Math.round(document.querySelector('[data-outer]')?.getBoundingClientRect().bottom ?? 0)}; window ${innerHeight}; foot ${foot ? Math.round(foot) : '-'}; page ${Math.round(scrollY)}` })
module.exports = async ({ open }) => {
  const only = process.env.ONLY?.split(','); const part = async (n, f) => { if (only && !only.includes(n)) return; try { await f() } catch (e) { console.log(n, 'THREW', e.message.slice(0, 300)) } }
  let p; const w = (ms) => p.waitForTimeout(ms), G = (k) => p.evaluate((k) => JSON.stringify(window[k]), k)
  await part('foot', async () => {
    for (const reduced of [false, true]) for (const d of ['InDialog', 'InSheet', 'Nested', 'Sticky']) {
      p = await open(d, { reduced, width: 900, height: 600 })
      if (/^In/.test(d)) { await p.getByText('Open', { exact: true }).click(); await w(1200) }
      const i = p.locator('[data-id=last] input'); await i.focus(); await w(500); await p.keyboard.type('a'); await w(200)
      const y = await p.evaluate(() => scrollY); await p.keyboard.press('Enter'); await w(1300); console.log('foot', d, reduced ? 'reduced' : '', 'page before', y, await seen(p)); if (!reduced) await p.screenshot({ path: `${__dirname}/foot-${d}-${process.argv[2]}.png` }); await p.context().close()
    }
  })
  await part('num', async () => {
    p = await open('Num'); const vals = () => p.evaluate(() => [...document.querySelectorAll('input:not([type=hidden])')].map((i) => i.value).join(' | ')), hid = () => p.evaluate(() => document.querySelector('input[name=u]')?.value)
    console.log('num en', await vals(), 'told', await G('n'), await G('un'))
    for (const l of ['de', 'tr', 'ka', 'en_US', '', 'fr', 'ar', 'en']) { await p.evaluate((l) => { document.documentElement.lang = l }, l); await w(400); console.log('num', l || '(none)', await vals(), 'form', await hid(), 'told', await G('n'), await G('un'), 'value', await G('said')) }
    await p.evaluate(() => { document.documentElement.lang = 'de' }); await w(300)
    for (const [n, k] of [[0, 'said'], [1, 'u']]) { const i = p.locator('input:not([type=hidden])').nth(n); await i.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('1.250,5'); await p.keyboard.press('Tab'); await w(300); console.log('num typed de 1.250,5', n, await G(k), await vals()); await i.click(); await p.keyboard.press('ArrowUp'); await w(300); console.log('  up', await G(k), await vals()) }
    // changed while someone writes
    const i = p.locator('input:not([type=hidden])').first(); await i.click(); await p.keyboard.press('Control+A'); await p.keyboard.type('77,5'); await p.evaluate(() => { document.documentElement.lang = 'en' }); await w(300); console.log('num changed mid-typing', await vals()); await p.keyboard.press('Tab'); await w(300); console.log('  then', await vals(), await G('said')); await p.context().close()
  })
  await part('form', async () => {
    p = await open('ActOk'); await p.locator('input').click(); await p.keyboard.type(' K'); const b = p.locator('button[type=submit]'); await b.click(); await w(300); console.log('ActOk pending', JSON.stringify(await b.innerText()), 'off', await b.evaluate((e) => e.disabled + '/' + e.getAttribute('aria-disabled'))); await p.locator('input').press('Enter'); await w(1500); console.log('  after', JSON.stringify(await b.innerText()), 'calls', await G('calls'), await p.locator('input').inputValue(), 'focus', await p.evaluate(() => document.activeElement.tagName)); await b.click(); await w(1500); console.log('  again calls', await G('calls'), JSON.stringify(await b.innerText())); await p.context().close()
    p = await open('ActFail'); await p.locator('button[type=submit]').click(); await w(300); console.log('ActFail', JSON.stringify(await p.locator('button[type=submit]').innerText())); await w(1700); console.log('  after', JSON.stringify(await p.locator('form').innerText())); await p.locator('input').click(); await p.keyboard.type('x'); await p.keyboard.press('Enter'); await w(2000); console.log('  again', await G('calls'), JSON.stringify(await p.locator('form').innerText()), await p.locator('input').inputValue()); await p.context().close()
    p = await open('Plain'); await p.locator('button[type=submit]').first().click(); await w(300); console.log('Plain', JSON.stringify(await p.locator('form').innerText())); await w(500); console.log('  still', JSON.stringify(await p.locator('form').innerText())); await w(1400); console.log('  after', JSON.stringify(await p.locator('form').innerText()), await G('calls'), await p.evaluate(() => [...document.querySelectorAll('input,textarea')].map((i) => i.name + '=' + i.value).join(' '))); await p.context().close()
    p = await open('OnSubmit'); await p.locator('button[type=submit]').click(); await w(300); console.log('OnSubmit', JSON.stringify(await p.locator('button[type=submit]').innerText())); await w(1500); console.log('  after', JSON.stringify(await p.locator('form').innerText()), await p.evaluate(() => document.activeElement.name)); await p.context().close()
  })
  await part('menu', async () => {
    const items = () => p.evaluate(() => [...document.querySelectorAll('[role=menuitem]')].map((e) => e.textContent).join(',') || '-'), foc = () => p.evaluate(() => document.activeElement.tagName + ':' + document.activeElement.textContent.slice(0, 12))
    const at = async (t) => { const r = await p.getByText(t, { exact: true }).first().boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2) }
    for (const t of ['M1', 'D1']) {
      p = await open('Menus'); await at(t); await w(700); console.log(t, 'open', await items()); await p.evaluate(() => window.off(true)); await w(700); console.log('  trigger off while open', await items(), 'focus', await foc()); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); await w(600); console.log('  escape', await items(), 'focus', await foc()); await at(t); await w(500); console.log('  press while off', await items()); await p.evaluate(() => window.off(false)); await w(300); await at(t); await w(700); console.log('  on again', await items())
      await p.locator('[role=menuitem]').first().click(); await w(600); console.log('  chosen, busy', await items(), 'focus', await foc()); await w(900); console.log('  busy over: focus', await foc()); await at(t); await w(600); console.log('  opens', await items()); await p.context().close()
    }
    for (const t of ['M2', 'D2']) { p = await open('Menus'); await at(t); await w(500); console.log(t, 'off', await items()); await p.evaluate(() => window.late(false)); await w(300); await at(t); await w(600); console.log('  on', await items()); await p.keyboard.press('Escape'); await w(500); await p.keyboard.press('Enter'); await w(500); console.log('  keys', await items()); await p.context().close() }
    p = await open('Menus'); await at('FS'); await w(600); console.log('FS (disabled fieldset)', await items()); await p.context().close()
  })
  await part('range', async () => {
    const day = (d) => p.locator(`[data-value="2027-05-${String(d).padStart(2, '0')}"]`).first()
    const run = async (d, how, days, pre) => { p = await open(d, how === 'touch' ? { touch: true, width: 390, height: 844 } : {}); if (pre) await pre(); for (const x of days) { if (how === 'keys') { await day(x).focus(); await p.keyboard.press('Enter') } else if (how === 'touch') await day(x).tap({ force: true }); else await day(x).click({ force: true }); await w(400) } console.log('range', d, how, days.join(','), '->', await G('range'), 'told', await G('told'), 'preview', await p.evaluate(() => [...document.querySelectorAll('[data-preview]')].map((e) => e.dataset.value.slice(8)).join(',')), 'pane', await p.evaluate(() => document.querySelectorAll('[data-open][role=dialog]').length)); await p.context().close() }
    for (const how of ['mouse', 'touch', 'keys']) { await run('RMax', how, [3, 20, 22]); await run('RMax', how, [20, 3, 5]); await run('RMin', how, [10, 11, 14]); await run('RMin', how, [10, 1, 12]); await run('RMin', how, [10, 25, 27]); await run('RMin', how, [10, 25, 28]); await run('RTaken', how, [10, 12, 11]); await run('RTaken', how, [10, 14, 16]) }
    const pre = async () => { await p.getByRole('button', { name: 'Choose the dates' }).click(); await w(900) }
    for (const how of ['mouse', 'touch', 'keys']) for (const d of ['RPickBare', 'RPick']) { await run(d, how, [3, 20], pre); await run(d, how, [3, 20, 22], pre) }
  })
  await part('box', async () => {
    p = await open('Box', { nogl: false }); await p.locator('img').first().click(); await p.waitForSelector('[data-lightbox-video] video', { timeout: 20000 }); await w(1500); console.log('video', await p.evaluate(() => { const v = document.querySelector('[data-lightbox-video] video'); return v ? JSON.stringify([v.clientWidth, v.clientHeight]) : 'none' })); const t = Date.now(); await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('[data-lightbox-video]'), null, { timeout: 6000 }).catch(() => {}); console.log('closed after', Date.now() - t); await p.context().close()
  })
}
