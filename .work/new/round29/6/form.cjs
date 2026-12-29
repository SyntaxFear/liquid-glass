const { jobs, focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  const F = process.env.F || 'Form', phone = process.env.W
  for (const s of (process.env.P || 'icon,iconpanel,equalizer,drawing,cascader,recorder,font,keys,like').split(',')) {
    const p = await open(`frames/${F}/${s}`, { nogl: true, wait: 900, width: +(phone || 1000), height: 760 })
    const t = (what, good, got) => ok(`${F} ${s}: ${what}`, good, String(got))
    try {
      const req = !/equalizer|like/.test(s), A = p.locator('input[name=after]'), Send = p.getByRole('button', { name: 'Send' })
      const missing = () => p.evaluate(() => document.body.innerText.includes('It is missing.'))
      if (req) {
        await Send.click(); await p.waitForTimeout(400)
        t('empty: message', await missing(), 'none'); const f = await focus(p)
        t('empty: focus on the part', await p.evaluate(() => !!document.activeElement.closest('[data-part]')), f)
        t('nothing sent', await p.evaluate(() => sent.length === 0), 'sent')
      }
      const want = await jobs[s](p); await p.waitForTimeout(400)
      if (req) t('message goes', !(await missing()), 'still there')
      await A.click(); await p.keyboard.type('note'); await p.waitForTimeout(200)
      t('next field by press', (await A.inputValue()) === 'note', await A.inputValue() + ' / ' + await focus(p))
      await p.locator('input[name=before]').click(); await p.keyboard.type('one'); t('before by press', (await p.locator('input[name=before]').inputValue()) === 'one', await focus(p))
      const way = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(20); const f = await focus(p); way.push(f); if (f.includes('after')) break; if (f === 'BODY') break }
      t('Tab gets to the next', way.at(-1).includes('after'), way.join(' > ')); if (process.env.V) t('way', false, way.join(' > '))
      const back = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(20); const f = await focus(p); back.push(f); if (f.includes('before') || f === 'BODY') break }
      t('Tab back', back.at(-1).includes('before'), back.join(' > '))
      await Send.click(); await p.waitForTimeout(700)
      const v = await p.evaluate(() => sent.at(-1)); const str = JSON.stringify(v?.part) ?? ''
      if (want) t('sent is what is seen', want.test(Array.isArray(v?.part) ? v.part.join() : String(v?.part)), str.slice(0, 80))
      t('server message', await p.evaluate(() => document.body.innerText.includes('The server says no.')), 'none')
      t('focus after server error', await p.evaluate(() => !!document.activeElement.closest('[data-part]')) || s === 'like', await focus(p))
      await jobs[s](p, 1); await p.waitForTimeout(400)
      t('server message goes', !(await p.evaluate(() => document.body.innerText.includes('The server says no.'))) || s === 'like', 'still')
      await Send.click(); await p.waitForTimeout(700)
      t('sent twice', await p.evaluate(() => sent.length === 2), await p.evaluate(() => sent.length))
      t('says Sent', await p.evaluate(() => document.body.innerText.includes('Sent.')), 'no')
      await p.getByRole('button', { name: 'Reset' }).click(); await p.waitForTimeout(500)
      t('reset empties', await p.evaluate(() => { const d = new FormData(document.querySelector('form')); return [...d.getAll('part')].every((x) => !x || x === '0') }), await p.evaluate(() => JSON.stringify([...new FormData(document.querySelector('form')).getAll('part')]).slice(0, 80)))
      await p.evaluate(() => off(true)); await p.waitForTimeout(200)
      const n = await p.evaluate(() => calls.length)
      p.setDefaultTimeout(700); await jobs[s](p).catch(() => {}); await p.waitForTimeout(200)
      t('disabled by the fieldset', (await p.evaluate(() => calls.length)) === n, 'it changed')
    } catch (e) { t('ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
