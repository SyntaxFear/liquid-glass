process.env.DIR = __dirname
const lib = require('/home/user/liquid-glass/.work/tools/scenes.cjs')
lib.run('main', ['lyr2'], async ({ open, ok, settle }) => {
  let p = await open('lyr2/Song', { nogl: true, width: 390, height: 700 }); const at = () => p.evaluate(() => { const l = document.querySelector('[data-sung]'), b = document.querySelector('ul').parentElement; let x = b; while (!/auto|scroll/.test(getComputedStyle(x).overflowY)) x = x.parentElement; return [l?.innerText, Math.round(x.scrollTop), document.querySelector('audio').currentTime.toFixed(1), scrollY].join(' ') })
  await p.locator('[data-line="4"] button').click(); await settle(p, 500); console.log('pressed 4', await at())
  await p.getByRole('button', { name: /play/i }).first().click(); await settle(p, 2500); console.log('plays', await at())
  await p.locator('[data-sung] button').focus(); await p.keyboard.press('PageDown'); await settle(p, 300); console.log('page down', await at()); await settle(p, 2500); console.log('  2.8 s', await at()); await settle(p, 2600); console.log('  5.4 s', await at()); await p.done()
  for (const theme of ['light', 'dark']) for (const n of ['Bare', 'Text']) { p = await open('lyr2/' + n, { theme, width: 390, height: 520 }); await p.screenshot({ path: __dirname + `/l-${n}-${theme}.png` }); await p.done() }
  p = await open('lyr2/Early', { nogl: true, ssr: true, width: 390, height: 520 }); console.log('hydrated', await p.evaluate(() => document.querySelector('[data-sung]').getBoundingClientRect().top), await p.evaluate(() => window.errs.join())); await p.done()
}, { ssr: true })
