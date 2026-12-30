module.exports = async ({ open, ok, settle }) => {
  const log = (p) => p.evaluate(() => window.log.splice(0).join(' '))
  let p = await open('twice/Over', { nogl: true, height: 900 })
  for (const [name, k, role] of [['Dialog', 'dialog', 'button'], ['Sheet', 'sheet', 'button'], ['Popover', 'popover', 'button'], ['Menu', 'menu', 'menuitem']]) {
    const b = p.getByRole('button', { name, exact: true })
    for (let i = 0; i < 2; i++) { await b.click(); await settle(p, 700); await p.getByRole(role, { name: 'Done', exact: true }).last().click(); await settle(p, 800) }
    const l = await log(p); ok(`${name}: opened and done, twice`, l === (k === 'menu' ? `menu:true item:done menu:false menu:true item:done menu:false` : `${k}:true ${k}:false ${k}:true ${k}:false`) , l)
    // Again while it still goes, and Escape on the way in.
    await b.click(); await settle(p, 90); await p.keyboard.press('Escape'); await settle(p, 90); await b.click({ timeout: 4000 }).catch(() => ok(name + ': pressed on its way out', false)); await settle(p, 1000)
    const l2 = await log(p), there = await p.getByRole(role, { name: 'Done', exact: true }).last().isVisible().catch(() => false); ok(`${name}: shut and opened at once`, there === l2.endsWith('true'), l2 + ' seen ' + there); console.log('   ', l2); if (there) { await p.keyboard.press('Escape'); await settle(p, 800) } await log(p)
    await b.dblclick(); await settle(p, 1000); const l3 = await log(p); const t3 = await p.getByRole(role, { name: 'Done', exact: true }).last().isVisible().catch(() => false); ok(`${name}: double click: state and picture agree`, t3 === l3.endsWith('true'), l3 + ' seen ' + t3); if (t3) { await p.keyboard.press('Escape'); await settle(p, 800) } await log(p)
    ok(`${name}: the page can be pressed after`, await p.evaluate(() => !document.querySelector('[inert]') && getComputedStyle(document.body).overflow !== 'hidden' && getComputedStyle(document.documentElement).overflow !== 'hidden'))
  }
  await p.getByRole('button', { name: 'Banner', exact: true }).dblclick(); await settle(p, 900); ok('banner back after a double click', await p.getByText('News today').isVisible())
  await p.getByRole('button', { name: /dismiss|close/i }).first().click(); await settle(p, 700); await p.getByRole('button', { name: 'Banner', exact: true }).click(); await settle(p, 900); ok('banner back, once told', (await log(p)) === 'banner:false' && (await p.getByText('News today').isVisible()))
  const nx = p.getByRole('button', { name: 'Next' }); await nx.dblclick(); await settle(p, 500); await p.getByRole('button', { name: /Previous|Back/ }).click(); await settle(p, 400); await nx.click(); const st = await log(p); ok('stepper', st === 'step:B step:C step:B step:C', st)
  await p.getByRole('button', { name: /Remove Ana/ }).click(); await settle(p, 500); await p.evaluate(() => window.rows((r) => ['Ana', ...r])); await settle(p, 500); await p.getByRole('button', { name: /Remove Ana/ }).click(); await settle(p, 500); let l = await log(p); ok('chip away, back, away', l === 'chip:Ana chip:Ana', l)
  await p.evaluate(() => window.rows([])); await settle(p, 500); await p.evaluate(() => window.rows(['Kofi'])); await settle(p, 700); await p.evaluate(() => window.rows(['Kofi', 'Mei', 'Omar', 'Ana'])); await settle(p, 900); ok('rows, events back', await p.getByText('Event Ana').isVisible() && await p.getByText('Row Ana').isVisible()); await p.getByText('Row Ana').click(); l = await log(p); ok('row pressed once', l === 'row:Ana', l)
  const tb = p.getByRole('button', { name: 'Toast', exact: true }); await tb.dblclick(); await settle(p, 1500); ok('two toasts', (await p.locator('[data-glass-toast]').count()) === 2); await p.done()

  p = await open('twice/Two', { nogl: true, height: 950 })
  for (const again of ['first', 'put back']) for (const n of ['1', '2']) {
    const r = p.locator(`[data-n="${n}"]`), exp = async (what, want) => { const g = await log(p); ok(`${again} ${n}: ${what}`, g === want, g) }
    const pick = async (nm) => { await r.getByRole('combobox').first().click(); await settle(p, 600); await p.getByRole('option', { name: nm }).last().click(); await settle(p, 600) }
    await pick('Express'); await pick('Standard'); await pick('Express'); await exp('select', `${n}select:b ${n}select:a ${n}select:b`)
    for (const k of ['checkbox', 'switch']) { const s = r.getByRole(k); await s.click(); await s.click(); await s.click(); if (n === '1') await s.click(); const w = k === 'checkbox' ? 'check' : 'switch'; await exp(k, [true, false, true, ...(n === '1' ? [false] : [])].map((v) => `${n}${w}:${v}`).join(' ')) }
    const radios = r.getByRole('radio'); console.log('   radio now', await radios.evaluateAll((e) => e.map((x) => x.getAttribute('aria-checked')).join()))
    await radios.nth(0).click(); await radios.nth(1).click(); await radios.nth(1).click(); const g = await log(p); ok(`${again} ${n}: radio`, g === (n === '1' ? '1radio:a 1radio:b' : '2radio:b'), g)
    await r.getByRole('tab', { name: 'Express' }).or(r.getByRole('radio', { name: 'Express' })).last().dblclick(); await exp('tabs', `${n}tabs:b`)
    const tr = r.getByRole('button', { name: /Open/ }); await tr.dblclick(); await settle(p, 500); await tr.click(); await settle(p, 500); await exp('accordion', `${n}acc:["q"] ${n}acc:[] ${n}acc:["q"]`)
    const inp = r.getByLabel('Name ' + n); await inp.fill('Ana'); await r.getByRole('button', { name: /Clear/ }).last().click(); await inp.fill('Bo'); await exp('input', `${n}input:Ana ${n}input: ${n}input:Bo`); await settle(p, 300)
    const box = r.getByLabel('City ' + n); await box.fill('Exp'); await settle(p, 500); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 500); await exp('combobox', `${n}combo:b`); ok('  its word', (await box.inputValue()) === 'Express')
    // The chosen one is renamed, taken away, back.
    await p.evaluate((n) => window['opts' + n](), n); await settle(p, 400); const t1 = await r.getByRole('combobox').first().innerText(); ok(`${n}: another name for the chosen`, /Next day/.test(t1), t1 + ' | ' + (await box.inputValue()))
    await p.evaluate((n) => window['none' + n](true), n); await settle(p, 300); await p.evaluate((n) => window['none' + n](false), n); await settle(p, 400); const t2 = await r.getByRole('combobox').first().innerText(); ok(`${n}: nothing, then all: the chosen is there`, /Express/.test(t2), t2 + ' | ' + (await box.inputValue())); console.log('   told', await log(p))
    if (n === '2') { await p.evaluate(() => window.put(false)); await settle(p, 200); await p.evaluate(() => window.put(true)); await settle(p, 600) }
  }
  await p.done()
}
