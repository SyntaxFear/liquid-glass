const K = require('./kit.cjs')
module.exports = async ({ open }) => {
  const p = await open('Signup', { theme: 'light', nogl: true, height: 900 }), k = p.keyboard, w = (n) => p.waitForTimeout(n), j = (n, x) => console.log(n, JSON.stringify(x))
  const t = async (n = 1) => { for (let i = 0; i < n; i++) await k.press('Tab') }
  const to = async (name) => { for (let i = 0; i < 12; i++) { if (await p.evaluate((n) => document.activeElement.closest('[data-slot=field]')?.dataset.name === n, name)) return; await k.press('Tab') } console.log('NEVER REACHED', name) }
  await to('name'); await k.press('Enter'); await w(700); j('enter in an empty form', [(await K.pills(p)).length, await K.focus(p)])
  await k.type('Mina'); await to('email'); await k.type('m@x.ge'); await to('password'); await k.type('abcdefgh1'); await to('phone'); await t(1); await k.type('555123456')
  await to('birthday'); await k.type('05041996'); await to('city'); await k.type('Oslo'); await w(400); await k.press('Enter'); await w(500)
  await to('language'); await k.press('Enter'); await w(900); await k.press('ArrowDown'); await k.press('Enter'); await w(900); j('lang focus', await K.focus(p))
  await to('plan'); await k.press('Space'); await to('heard'); await k.press('Space'); await w(400); j('after space on radios', await K.pills(p))
  await to('photo'); await to('code'); await k.type('1234'); await to('news'); await k.press('Space'); await to('terms'); await k.press('Space'); await w(500); j('left', await K.pills(p))
  await t(); j('on', await K.focus(p)); await k.press('Enter'); await w(200); await k.press('Enter'); await k.press('Space'); await w(1200)
  j('sent', await p.evaluate(() => [window.calls, window.sent])); j('focus', await K.focus(p)); j('pills', await K.pills(p))
  await t(); j('on', await K.focus(p)); await k.press('Enter'); await w(700); j('reset', [await K.focus(p), await p.evaluate(() => [...new FormData(document.querySelector('form')).keys()].join())])
}
