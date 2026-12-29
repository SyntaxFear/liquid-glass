const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('tz/Profile', { height: 900, nogl: true, wait: 1500 })
  const f = (n) => p.locator('[role=combobox]').nth(n), vals = () => p.locator('[role=combobox]').evaluateAll((a) => a.map((e) => e.value).join(' | '))
  console.log(await vals())
  for (const q of ['new y', 'san fran', 'georgia', 'tbil', 'pst', 'ist', 'edt', 'germany', '+5:30', 'gmt+4', 'kiev', 'usa', 'uk', 'moscow time', 'bangalore', 'sao', 'los angeles', 'turkey', 'hawaii', 'israel', 'mumbai, india', 'new york city', 'eastern time', 'london uk', 'US/Pacific', 'zz']) {
    await f(2).fill(q); await settle(p, 170); console.log(q, '→', (await p.locator('[role=option]').evaluateAll((a) => a.slice(0, 4).map((e) => e.innerText.replace(/\n/g, ' ')))).join(' ; '))
  }
  await p.screenshot({ path: O + 'a1.png' })
  await f(2).fill(''); await p.keyboard.press('Escape'); await settle(p, 300)
  await p.click('text=Save'); await settle(p, 600); console.log('done?', await p.textContent('#done')); await p.screenshot({ path: O + 'a2.png' })
  await f(2).fill('rio de'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 300)
  await f(0).click(); await settle(p, 500); await p.screenshot({ path: O + 'a3.png' }); await f(0).fill('lisb'); await settle(p, 200); await p.keyboard.press('Enter'); await settle(p, 300)
  await p.click('text=Save'); await settle(p, 500); console.log('done', await p.textContent('#done'), await vals())
  await p.click('text=Reset'); await settle(p, 400); console.log('reset', await vals())
  await p.reload(); await settle(p, 1500); console.log('second', await vals()); await p.done()
  p = await open('tz/Profile', { width: 390, height: 844, touch: true, theme: 'dark', wait: 1500 }); await f(0).tap(); await settle(p, 1200); await p.screenshot({ path: O + 'a4.png' }); await p.done()
  p = await open('tz/Usage', { width: 1000, height: 1000, nogl: true, wait: 1500 }); await p.screenshot({ path: O + 'a5.png' }); await p.done()
  p = await open('tz/Few', { nogl: true, lang: 'de' }); await f(0).click(); await settle(p, 500); await p.screenshot({ path: O + 'a6.png' }); await p.done()
}
