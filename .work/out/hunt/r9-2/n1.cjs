module.exports = async ({ open }) => {
  for (const how of ['fresh', 'switched']) {
    const p = await open('Num', { theme: 'dark', nogl: true, lang: how === 'fresh' ? 'de' : 'en' }); const w = (n) => p.waitForTimeout(n)
    if (how === 'switched') { await p.evaluate(() => { document.documentElement.lang = 'de' }); await w(600) }
    const r = () => p.evaluate(() => [...document.querySelectorAll('input[aria-label]')].map((e) => e.value).join('  ') + '  told ' + JSON.stringify(window.num))
    console.log(how, await r())
    for (const l of ['ctl', 'own']) { await p.getByLabel(l).click(); await p.keyboard.press('Control+a'); await p.keyboard.type('1,5'); await p.keyboard.press('Tab'); await w(300) }
    console.log('  typed 1,5 ->', await r()); await p.screenshot({ path: `n1-${how}.png`, clip: { x: 0, y: 0, width: 320, height: 190 } }); await p.context().close()
  }
  for (const at of ['iso', 'day', 'dfns', 'sql', 'empty', 'bad']) { const p = await open('Dates', { theme: 'dark', nogl: true, at, wait: 700 }); const got = await p.evaluate(() => ({ ...Object.fromEntries([...document.querySelectorAll('[data-try]')].map((e) => [e.dataset.try, e.dataset.try === 'cal' ? (e.querySelector('[data-selected],[aria-selected=true]')?.textContent ?? '-') : [...e.querySelectorAll('[role=spinbutton]')].map((s) => s.value ?? s.textContent).join('/')])) })).catch((e) => e.message.slice(0, 100)); console.log(at, JSON.stringify(got)); await p.context().close() }
}
