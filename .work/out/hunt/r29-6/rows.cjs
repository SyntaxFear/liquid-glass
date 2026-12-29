const { jobs, focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  for (const F of (process.env.F || 'Data,Sort').split(',')) for (const s of (process.env.P || 'icon,equalizer,drawing,cascader,recorder,font,like').split(',')) {
    const [f, whole] = F.split('+')
    const p = await open(`rows/${f}/${s}/${whole ?? ''}`, { nogl: true, wait: 700, width: 1000, height: 1100 })
    const t = (what, good, got) => ok(`${F} ${s}: ${what}`, good, String(got))
    try {
      p.setDefaultTimeout(5000)
      await jobs[s](p); await p.waitForTimeout(400)
      const c = await p.evaluate(() => JSON.stringify([calls, window.items, outer])); t('done', c.length > 8, c); t('order', !/items/.test('') && (await p.evaluate(() => !window.items || items === 'abc')), c)
      console.log(F, s, await focus(p), c.slice(0, 120))
      await p.locator('input[aria-label=After]').click(); await p.keyboard.type('note'); t('goes on', (await p.locator('input[aria-label=After]').inputValue()) === 'note', await focus(p))
      if (f === 'Data') { // sort, then the value is still there and works
        await p.getByRole('button', { name: /^Name/ }).first().click(); await p.waitForTimeout(500); await jobs[s](p, 1); await p.waitForTimeout(400); t('after sorting', await p.evaluate((n) => calls.length > n, JSON.parse(c)[0].length), 'nothing')
        await p.locator('input[aria-label=Filter], input[placeholder=Filter]').first().fill('gar'); await p.waitForTimeout(500); t('filtered', (await p.locator('[data-part]').count()) === 1, '')
      }
    } catch (e) { t('ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
