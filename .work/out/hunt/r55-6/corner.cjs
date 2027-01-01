module.exports = async ({ open, ok, settle }) => {
  for (const how of ['mouse', 'finger', 'keyboard']) {
    const T = how === 'finger', p = await open('corner/Door', { nogl: true, touch: T, width: T ? 390 : 900, height: 844 }), go = (l) => (T ? l.tap() : l.click())
    const t = (s) => p.locator(`[data-${s}]`).textContent()
    await go(p.getByRole('button', { name: '7', exact: true })); await go(p.getByRole('button', { name: 'No PIN' })); await settle(p, 700)
    { const n = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] [data-glass-key]')].filter((e) => e.tabIndex === 0).length); ok(`${how}: Tab reaches the pad in the dialog`, n === 1, `${n} stops`) }
    const d = p.getByRole('dialog')
    if (how === 'keyboard') { await d.locator('[data-glass-key="1"]').focus(); await p.keyboard.type('55512345') } else for (const k of '55512345') await go(d.locator(`[data-glass-key="${k}"]`))
    await settle(p, 300)
    ok(`${how}: the number is written`, (await t('phone')) === '55512345', await t('phone'))
    ok(`${how}: nothing of it goes into the PIN`, (await t('pin')) === '7' && (await t('sent')) === '', `PIN ${await t('pin')}, sent ${await t('sent')}`)
    await go(p.getByRole('button', { name: 'Call me' })); await settle(p, 600); await go(p.getByRole('button', { name: '9', exact: true })); ok(`${how}: the PIN goes on`, (await t('pin')) === '79', await t('pin'))
    await p.done()
  }
}
