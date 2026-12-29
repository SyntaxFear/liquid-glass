const D = __dirname
module.exports = async ({ open, ok, settle }) => {
  for (const theme of (process.env.THEME ?? 'light').split(',')) {
    let p, w
    p = await open('one/Pass', { theme, width: 390, height: 460, touch: true }); await p.getByRole('button', { name: 'Renew' }).tap(); await settle(p, 1000); await p.getByRole('textbox').first().tap(); await p.keyboard.type('4242424242424242' + '01', { delay: 10 }); await settle(p, 500); await p.screenshot({ path: `${D}/p-pass-${theme}.png` }); await p.done()
    p = await open('one/Class', { theme, width: 620, height: 460 }); w = await p.locator('[data-word]', { hasText: 'music' }).boundingBox(); await p.mouse.move(w.x + 20, w.y + 8); await settle(p, 900); await p.screenshot({ path: `${D}/p-class-${theme}.png` }); await p.done()
    p = await open('one/Chapters', { theme, width: 620, height: 460 }); await settle(p, 500); await p.evaluate(() => scrollTo(0, 500)); await settle(p, 700); await p.screenshot({ path: `${D}/p-chap-${theme}.png` }); await p.done()
    p = await open('one/Lessons', { theme, width: 390, height: 780 }); await p.locator('[data-glass-item-press]').nth(1).click(); await settle(p, 800); await p.screenshot({ path: `${D}/p-less-${theme}.png` }); await p.done()
  }
}
