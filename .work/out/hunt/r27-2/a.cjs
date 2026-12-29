const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName}|${a.getAttribute('aria-label') ?? ''}|${a.textContent.slice(0, 40)}` })
  let p = await open('a/Form', { nogl: true, height: 500 })
  await p.evaluate(() => { window.fail = true })
  await p.getByRole('button', { name: 'Pay' }).click(); await settle(p, 200)
  console.log('pending focus', await foc(p), await p.evaluate(() => scrollY))
  await settle(p, 900); console.log('error focus', await foc(p))
  await p.getByRole('button', { name: 'Try again' }).click(); await settle(p, 200); console.log('again', await foc(p))
  await settle(p, 900); console.log('done', await foc(p)); await p.screenshot({ path: D + '/form.png' }); await p.done()
  p = await open('a/InDialog', { nogl: true }); await p.getByRole('button', { name: 'Pay' }).click(); await settle(p, 700); console.log('dlg', await foc(p)); await p.getByRole('button', { name: 'Go on' }).click(); await settle(p, 500); console.log('dlg after', await foc(p)); await p.screenshot({ path: D + '/dlg.png' }); await p.done()

  p = await open('a/Pick', { nogl: true })
  console.log('heights', await p.evaluate(() => [...document.querySelectorAll('form>div:first-child>*')].map((e) => e.getBoundingClientRect().height + '@' + e.getBoundingClientRect().top)))
  await p.click('[data-send]'); await settle(p, 300); console.log('required', await foc(p), await p.textContent('form'))
  await p.click('[data-load]')
  await p.getByRole('button', { name: /Folder icon/ }).click(); await settle(p, 700); console.log('open', await foc(p))
  await p.keyboard.type('shopping'); await settle(p, 200); await p.screenshot({ path: D + '/pick.png' }); await p.keyboard.press('Enter'); await settle(p, 600); console.log('taken by enter', await foc(p))
  await p.click('[data-send]'); await settle(p, 200); console.log('sent', await p.textContent('[data-sent]'))
  await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 600); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); await settle(p, 600)
  console.log('log', await p.textContent('[data-log]'), await foc(p))
  await p.getByRole('button', { name: /^Icon/ }).click(); await settle(p, 600); await p.getByRole('button', { name: 'Remove icon' }).click(); await settle(p, 600); console.log('log', await p.textContent('[data-log]'), await foc(p))
  await p.click('[data-reset]'); await settle(p, 200); await p.click('[data-send]'); await settle(p, 200); console.log('after reset', await p.textContent('[data-sent]'), await p.textContent('form'))
  await p.getByRole('button', { name: /Change|Other/ }).click(); await settle(p, 600); await p.keyboard.type('vol'); await p.keyboard.press('Escape'); await settle(p, 200); console.log('esc1', await foc(p)); await p.keyboard.press('Escape'); await settle(p, 500); console.log('esc2', await foc(p)); await p.done()
  p = await open('a/PickDialog', { nogl: true, touch: true, width: 390, height: 700 }); await p.getByRole('button', { name: 'Icon' }).tap(); await settle(p, 700); await p.screenshot({ path: D + '/pickd.png' }); await p.getByRole('gridcell').nth(2).tap().catch(() => console.log('no gridcell')); await settle(p, 600); console.log('phone', await foc(p), await p.getByRole('dialog').count()); await p.done()
  p = await open('a/Panel1', { nogl: true }); await settle(p, 300); await p.screenshot({ path: D + '/panel.png' }); await p.done()

  p = await open('a/Clock', { nogl: true })
  const t = () => p.evaluate(() => [...document.querySelectorAll('[data-a],[data-b],[data-c]')].map((e) => e.querySelector('time')?.textContent + ' ' + [...e.querySelectorAll('[data-flip-plate]')].map((x) => x.textContent).join('/')))
  console.log(await t()); for (let i = 0; i < 3; i++) { await p.click('[data-tick]'); await settle(p, 100) } await settle(p, 800); console.log(await t())
  await p.click('[data-z]'); await settle(p, 200); await p.screenshot({ path: D + '/clock.png' }); await settle(p, 700); await p.click('[data-h]'); await settle(p, 800); console.log(await t()); await p.done()

  for (const o of [{ width: 390, height: 1100, theme: 'dark' }, { width: 1000, height: 1100 }]) { p = await open('a/Tickets', o); await settle(p, 400); await p.screenshot({ path: `${D}/ticket${o.width}.png` }); await p.getByRole('button', { name: 'Use' }).click(); await settle(p, 500); console.log('ticket', await foc(p), await p.evaluate(() => [...document.querySelectorAll('[role=status]')].map((e) => e.textContent).join('|')), await p.evaluate(() => document.documentElement.scrollWidth)); await p.done() }
}
