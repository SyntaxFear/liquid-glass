module.exports = async ({ open }) => {
  const p = await open('Recipe', { theme: 'dark', width: 420, height: 330, wait: 2500 }); const w = (n) => p.waitForTimeout(n)
  const r = () => p.evaluate(() => document.documentElement.lang + ' price "' + document.querySelector('input[inputmode=decimal]').value + '" told ' + window.num + ' date ' + [...document.querySelectorAll('[role=spinbutton]')].map((s) => s.value ?? s.textContent).join('.'))
  console.log(await r()); await p.getByText('Deutsch').click(); await w(700); console.log(await r()); await p.locator('input[inputmode=decimal]').click(); await p.keyboard.press('Control+a'); await p.keyboard.type('12,50'); await p.keyboard.press('Tab'); await w(1200); console.log('typed 12,50 ->', await r()); await p.screenshot({ path: `n3${process.env.PATCH ? '-patched' : ''}.png` })
}
