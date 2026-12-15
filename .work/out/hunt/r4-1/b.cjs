const L = (...a) => console.log(...a)
module.exports = async ({ open }) => {
  const fd = (p) => p.evaluate(() => [...new FormData(document.querySelector('form'))].map(([k, v]) => k + '=' + (typeof v === 'string' ? v : 'file')).join('&'))
  const act = (p) => p.evaluate(() => { const a = document.activeElement; return a.tagName + '[' + (a.closest('[data-h]')?.dataset.h ?? '') + ']' + (a.dataset.type ?? a.getAttribute('aria-label') ?? a.textContent.slice(0, 20)) })
  const bad = (p) => p.evaluate(() => [...document.querySelectorAll('[data-h][data-invalid]')].map((f) => f.dataset.h + ':' + ([...f.querySelectorAll('[data-slot=field-error],[data-glass-error]')].map((e) => e.textContent).join('/') || f.innerText.split('\n').pop())).join(' | '))
  // 1 sign-up by keyboard
  let p = await open('forms&f=signup', { nogl: true, width: 520, height: 1000 }), k = p.keyboard
  await p.locator('[data-h=terms] input').first().uncheck({ force: true }).catch(() => {})
  await p.locator('[data-h=name] input').focus(); await k.press('Enter'); await p.waitForTimeout(500)
  L('1 empty submit:', await bad(p), '; focus', await act(p), '; summary', await p.evaluate(() => document.querySelector('form [role=group]')?.innerText.replace(/\n/g, '|')))
  await p.screenshot({ path: __dirname + '/b1.png' })
  await k.type('Nino'); await k.press('Tab'); L(await act(p)); await k.type('nino@'); await k.press('Tab'); await k.type('abc'); await k.press('Tab'); L(await act(p)); await k.press('Tab'); L(await act(p)); await k.press('Tab'); L(await act(p)); await k.type('2025550123'); await k.press('Tab'); L(await act(p)); await k.type('02301990'); await k.press('Tab'); L(await act(p)); await k.press('Tab'); L(await act(p))
  await k.type('geo'); await p.waitForTimeout(150); await k.press('Enter'); await k.type('jap'); await p.waitForTimeout(100); await k.press('Enter'); await p.waitForTimeout(100); await k.press('Escape'); await p.waitForTimeout(300); await k.press('Tab'); L(await act(p)); await k.type('123456'); await k.press('Tab'); L(await act(p)); await k.press('Space'); await k.press('Tab'); await k.press('Tab'); L(await act(p)); await k.press('Enter'); await p.waitForTimeout(500)
  L('2 bad:', await bad(p), '; focus', await act(p)); L(await fd(p))
  await p.screenshot({ path: __dirname + '/b2.png' })
  await k.press('End'); await k.type('x.ge'); await k.press('Tab'); await k.press('End'); await k.type('def123'); await p.waitForTimeout(300); L('3 bad:', await bad(p)); L(await fd(p))
  await k.press('Enter'); await p.waitForTimeout(700); L('4', await bad(p), await act(p), JSON.stringify(await p.evaluate(() => window.sent)))
  await p.evaluate(() => document.querySelector('form').reset()); await p.waitForTimeout(400); L('reset', await fd(p), 'bad', await bad(p)); await p.screenshot({ path: __dirname + '/b3.png' }); await p.close()
  // 2 checkout: loading combobox, submit while it loads
  p = await open('forms&f=checkout', { nogl: true, width: 700, height: 1100 }); k = p.keyboard
  await p.locator('[data-h=city] select').selectOption('georg'); await p.locator('[data-h=card] input').fill('4242'); await p.locator('[data-h=arrive] input').first().focus(); await k.type('122420262:30p'); await p.waitForTimeout(100)
  const c = p.locator('[data-h=country] input[role=combobox]')
  for (const [name, f] of Object.entries({
    'type+Enter+Enter': async () => { await c.focus(); await k.type('Niger'); await k.press('Enter'); await k.press('Enter') },
    'type+pay at once': async () => { await c.focus(); await k.type('niger'); await p.locator('button[type=submit]').click() },
    'type+Tab, type more': async () => { await c.focus(); await k.type('Geo'); await p.waitForTimeout(900); await k.press('Enter') },
    'backspace+Tab': async () => { await c.focus(); await k.type('Georgi'); await k.press('Tab') },
    'fast retype': async () => { await c.focus(); await k.press('Control+a'); await k.type('Fra'); await p.waitForTimeout(300); await k.type('nce'); await p.waitForTimeout(100); await k.press('Tab') },
    'arrow while loading': async () => { await c.focus(); await k.type('ge'); await k.press('ArrowDown'); await k.press('Enter') },
  })) {
    await p.evaluate(() => { window.sent = null; window.count = 0 })
    await f(); const at = [await c.inputValue(), (await fd(p)).split('&')[0], await act(p)]; await p.waitForTimeout(1500)
    L('C', name, '| now', at.join(' '), '| then', await c.inputValue(), (await fd(p)).split('&')[0], 'sent', JSON.stringify(await p.evaluate(() => window.sent)), 'bad', await bad(p), 'exp', await c.getAttribute('aria-expanded'))
    await k.press('Escape'); await p.waitForTimeout(250)
    await c.focus(); await k.press('Control+a'); await k.press('Delete'); await k.press('Escape'); await p.waitForTimeout(900)
  }
  await p.evaluate(() => { window.offline = 1 }); await c.focus(); await k.type('Niger'); await k.press('Tab'); await p.waitForTimeout(1000); L('offline', await c.inputValue(), await fd(p), await p.evaluate(() => document.querySelector('[data-glass-popup]')?.innerText)); await p.close()
}
