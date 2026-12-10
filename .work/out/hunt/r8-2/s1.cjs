const K = require('./kit.cjs')
module.exports = async ({ open }) => {
  const p = await open('Signup', { theme: 'dark', nogl: true, height: 900 })
  await K.listen(p)
  const j = (n, x) => console.log(n, JSON.stringify(x, null, 0))
  await K.ax(p)
  const go = p.getByRole('button', { name: /Creat/ })
  await go.click(); await p.waitForTimeout(900)
  j('fail 1 focus', await K.focus(p)); j('pills', await K.pills(p)); j('live', await K.live(p))
  await p.screenshot({ path: 's1-fail.png', fullPage: true })
  console.log('AX after fail'); await K.ax(p)
  await go.click(); await p.waitForTimeout(900); j('fail 2 focus', await K.focus(p)); j('pills', (await K.pills(p)).length)
  // by keys alone from here
  const k = p.keyboard
  await k.type('Mina'); await k.press('Tab'); j('tab', await K.focus(p))
  await k.press('Tab'); j('tab', await K.focus(p))
  await k.type('mina'); await k.press('Tab'); await p.waitForTimeout(600); j('pills', await K.pills(p))
}
