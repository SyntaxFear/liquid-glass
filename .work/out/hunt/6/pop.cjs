const c = require('./collect.js'), fs = require('fs')
const all = 'select dropdown-menu menu menubar context-menu combobox multi-select phone-input date-picker date-range-picker time-picker color-picker emoji-picker hover-card popover popconfirm dialog sheet tour navigation-menu split-button filters breadcrumb command toolbar tooltip input-group voice-input message questionnaire toast rich-text-editor lightbox action-bar tags-input floating-action-button event-calendar'.split(' ')
module.exports = async ({ open }) => { const T = Date.now(), theme = process.env.THEME, res = {}; const it = all.filter((_, i) => i % 2 == +process.env.PART)
  const one = async () => { for (let d; (d = it.shift());) { if (Date.now()-T > 78000) { console.log('SKIPPED', d); continue }
    try { const p = await open(d==='command' ? 'glass-command-dialog' : `glass-${d}-basic`, { theme, nogl: true, reduced: true }); p.setDefaultTimeout(4000)
      const S = p.locator('[data-stage]')
      if (d === 'context-menu') await S.locator('> *').first().click({ button: 'right' }).catch(()=>{})
      else if (/combobox|multi-select|tags/.test(d)) { await S.locator('input').first().click(); await p.keyboard.press('ArrowDown') }
      else if (/hover-card/.test(d)) await S.locator('a').first().hover()
      else if (/tooltip|floating/.test(d)) { await S.locator('button').first().hover(); d !== 'tooltip' && await S.locator('button').first().click() }
      else if (/input-group|voice/.test(d)) {}
      else if (d === 'event-calendar') await p.locator('[data-event-calendar-event],[data-event]').first().click().catch(()=>{})
      else { const h = S.locator('[aria-haspopup]:visible'); await ((await h.count()) ? h.first() : S.locator('button:visible').first()).click() }
      await p.waitForTimeout(700)
      const n = await p.evaluate(() => document.querySelectorAll('[data-glass-popup],[role=dialog],[role=tooltip]').length)
      res[d] = await p.evaluate(c); res[d+'|x'] = await p.evaluate(c, theme === 'light' ? 'dark' : 'light'); if (!n) console.log('nothing open?', d); await p.context().close() } catch (e) { console.log(d, e.message.slice(0, 160)) } } }
  await Promise.all([one(), one(), one()]); fs.writeFileSync(`${__dirname}/p-${theme}-${process.env.PART}.json`, JSON.stringify(res)) }
