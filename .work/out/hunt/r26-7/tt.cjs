const O = '/home/user/liquid-glass/.work/out/hunt/r26-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('tt/Hours', { height: 700, nogl: true }); const say = async (n) => console.log(n, await p.textContent('#sum'), await p.evaluate(() => [localStorage.on, localStorage.open, document.activeElement?.dataset?.glassRow ?? document.activeElement?.tagName].join(' ')))
  await p.screenshot({ path: O + 'u1.png' })
  const box = (n) => p.locator(`tr:has-text("${n}")`).last().getByRole('checkbox')
  await box('Design').click(); await say('design'); await p.locator('tr:has-text("App")').first().click(); await settle(p, 700); await say('open app')
  await box('Android').click(); await say('android'); await p.screenshot({ path: O + 'u2.png' })
  await p.fill('input[placeholder]', 'home'); await settle(p, 600); await p.screenshot({ path: O + 'u3.png' }); await box('Home page').click(); await say('home off under search')
  await p.fill('input[placeholder]', 'zz'); await settle(p, 500); await p.screenshot({ path: O + 'u4.png' }); await p.fill('input[placeholder]', ''); await settle(p, 500); await say('cleared')
  await p.reload(); await settle(p, 1200); await say('reload'); await p.screenshot({ path: O + 'u5.png' })
  await p.focus('tr[tabindex="0"]'); for (const k of ['ArrowLeft', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'Space']) { await p.keyboard.press(k); await settle(p, 350) } await say('keys'); await p.screenshot({ path: O + 'u6.png' })
  await p.done()
  p = await open('tt/Hours', { width: 390, height: 844, touch: true, theme: 'dark' }); await p.locator('tr:has-text("App")').first().tap(); await settle(p, 700); await p.locator('tr:has-text("iPhone")').getByRole('checkbox').tap(); await settle(p, 400); await say('phone'); await p.screenshot({ path: O + 'u7.png' }); await p.done()
  p = await open('tt/Trees', { width: 390, height: 1100, touch: true, nogl: true }); await p.locator('tr:has-text("Photos")').tap(); await settle(p, 1800); await p.screenshot({ path: O + 'u8.png', fullPage: true }); await p.done()
}
