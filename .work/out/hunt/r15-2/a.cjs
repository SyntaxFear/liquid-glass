const only = process.env.ONLY?.split(',')
module.exports = async ({ open }) => {
  const want = (n) => !only || only.includes(n)
  if (want('forms')) for (const k of [...(process.env.K ?? 'select,combobox,multi,listbox,phone,tags').split(',')]) for (const how of [...(process.env.H ?? 'page,main,sheet').split(',')]) for (const abs of [0, 1]) {
    const p = await open('Forms', { nogl: true, at: `${k}.${how}`, wait: how === 'sheet' ? 1200 : 500 })
    if (abs) await p.evaluate(() => { for (const e of document.querySelectorAll('[data-slot$="-form-input"][aria-hidden=true]')) e.style.setProperty('position', 'absolute', 'important') })
    await p.locator('[data-send]').scrollIntoViewIfNeeded(); await p.waitForTimeout(150); await p.locator('[data-send]').click(); await p.waitForTimeout(900)
    const v = await p.evaluate(() => { const r = document.querySelector('[data-f]').getBoundingClientRect(), i = document.querySelector('[data-slot$="-form-input"]'), a = document.activeElement; return { top: Math.round(r.top), seen: r.top >= 0 && r.bottom <= innerHeight, focus: a.dataset.slot || a.tagName, hid: i && [i.dataset.slot, getComputedStyle(i).position, Math.round(i.getBoundingClientRect().top)].join(' '), sent: window.sent ?? 0 } })
    console.log(k, how, abs ? 'abs  ' : 'fixed', JSON.stringify(v)); if (k === 'select' && how === 'page') await p.screenshot({ path: `${__dirname}/req-${abs}.png` }); await p.context().close()
  }
  let p
  if (want('mount')) { p = await open('Mount', { nogl: true }); await p.getByText('go').click(); await p.waitForTimeout(1500); console.log('mount', await p.evaluate(() => JSON.stringify([window.log, document.querySelector('[data-touch]').textContent]))); await p.context().close() }
  if (want('cal')) { p = await open('Cal', { nogl: true }); console.log('cal tab stops', await p.evaluate(() => [...document.querySelectorAll('[data-value]')].filter((e) => e.tabIndex === 0).map((e) => e.dataset.value).join())); await p.context().close() }
  if (want('linked')) { p = await open('Linked', { nogl: true }); const s = () => p.evaluate(() => document.querySelector('.w-96').innerText.replace(/\s+/g, ' ').slice(-120) + ' | circles ' + document.querySelectorAll('[data-glass-host]').length); console.log('0', await s()); await p.getByText('tue', { exact: true }).click(); await p.waitForTimeout(700); console.log('tue', await s()); await p.getByText('off', { exact: true }).click(); await p.waitForTimeout(900); console.log('off', await s()); await p.screenshot({ path: `${__dirname}/linked${process.env.OLD ? '-old' : ''}.png` }); await p.context().close() }
  if (want('acc')) { p = await open('Acc', { nogl: true }); console.log(await p.evaluate(() => [...document.querySelectorAll('[data-w]')].map((w) => w.dataset.w + ': ' + [...w.querySelectorAll('[data-t]')].map((e) => { const r = e.getBoundingClientRect(); return `${e.textContent.slice(0, 13)} ${Math.round(r.width)}x${Math.round(r.height)}` }).join(' ; ')).join('\n'))); await p.screenshot({ path: `${__dirname}/acc${process.env.OLD ? '-old' : ''}.png`, fullPage: true }); await p.context().close() }
}
