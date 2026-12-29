const { jobs, focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  for (const s of (process.env.P || 'icon,equalizer,drawing,cascader,recorder,font,like').split(',')) for (const m of (process.env.M || 'plain,sort,remove,busy,dialog,key,toast,refuse').split(',')) {
    const p = await open(`answers/Page/${s}/${m}`, { nogl: true, wait: 700, width: 1000, height: 1100 })
    const t = (what, good, got) => ok(`${s} ${m}: ${what}`, good, String(got))
    try {
      p.setDefaultTimeout(4000)
      await jobs[s](p); await p.waitForTimeout(m === 'busy' ? 900 : 500)
      const f = await focus(p), v = await p.evaluate(() => JSON.stringify([vals, rows.map((r) => [r.id, r.value?.strokes ? 'd' + r.value.strokes.length : r.value])]))
      t('told', await p.evaluate(() => vals.length > 0), v)
      if (m === 'dialog') { t('the dialog is there', await p.getByRole('button', { name: 'No' }).isVisible(), f); await p.getByRole('button', { name: 'No' }).click(); await p.waitForTimeout(700) }
      const g = await focus(p); console.log(s, m, '| focus:', f, '|', g, '|', v.slice(0, 170))
      const pop = await p.evaluate(() => document.querySelectorAll('[popover]:popover-open').length)
      if (m !== 'remove') { await jobs[s](p, 1); await p.waitForTimeout(300); t('twice', await p.evaluate(() => new Set(vals.map((x) => JSON.stringify(x))).size > 1 || vals.length > 1), await p.evaluate(() => JSON.stringify(vals))); if (m === 'dialog') { await p.getByRole('button', { name: 'No' }).click(); await p.waitForTimeout(500) } }
      await p.locator('input[aria-label=After]').click(); await p.keyboard.type('note'); t('goes on', (await p.locator('input[aria-label=After]').inputValue()) === 'note', await focus(p) + pop)
    } catch (e) { t('ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
