module.exports = async ({ open, ok }) => {
  let p = await open('Opt', { nogl: true, height: 1000 })
  const S = () => p.evaluate(() => { const g = (k) => document.querySelector(`[data-x=${k}]`); return JSON.stringify({ state: document.querySelector('[data-state]').textContent, date: g('date').innerText.replace(/\s+/g, ' ').trim(), range: g('range').innerText.replace(/\s+/g, ' ').trim(), time: g('time').innerText.replace(/\s+/g, ' ').trim(), combo: g('combo').querySelector('input').value, react: [...g('react').querySelectorAll('[aria-pressed=true]')].map((e) => e.innerText || e.ariaLabel).join(), rate: g('rate').innerText.trim() + g('rate').querySelectorAll('[aria-checked=true],[data-checked]').length, form: [...new FormData(document.querySelector('form'))].map((x) => x.join('=')).join(' ') }) })
  p.setDefaultTimeout(6000)
  const one = async (k, run) => { await run().catch((e) => console.log('  ', k, e.message.split('\n')[0])); await p.waitForTimeout(700); const v = JSON.parse(await S()), i = ['date','range','time','combo','react','rate'].indexOf(k), st = JSON.parse(v.state)[i]; const form = v.form.split(' ').filter((x) => x.startsWith(k + '=')).join(); ok(`${k}: cleared by its own hand, with \`?? undefined\``, st === null && (k === 'react' ? v.react === '' : !/=[^,]/.test(form)), `state ${JSON.stringify(st)} | form ${form} | shown ${v[k]}`) }
  const pane = (k) => async () => { await p.locator(`[data-x=${k}] button`).last().click(); await p.waitForTimeout(900); await p.locator('[data-glass-popup] button, [role=dialog] button').filter({ hasText: /^Clear$/ }).last().click(); await p.waitForTimeout(500); await p.keyboard.press('Escape') }
  await one('date', pane('date')); await one('range', pane('range')); await one('time', pane('time'))
  await one('combo', async () => { await p.locator('[data-x=combo] [aria-label^=Clear]').first().click() })
  await one('react', () => p.locator('[data-x=react] button').first().click())
  await one('rate', async () => { const r = await p.locator('[data-x=rate] [role=slider], [data-x=rate] [role=radiogroup], [data-x=rate] [data-slot=rating]').first().boundingBox(); await p.mouse.click(r.x + r.width * 0.7, r.y + r.height / 2) }); console.log(JSON.stringify(await p.evaluate(() => window.said)))
  await p.screenshot({ path: __dirname + '/opt-' + process.argv[2] + (process.env.PATCH ? '-fix' : '') + '.png' })
  await p.context().close()
  p = await open('Fresh', { nogl: true }); await p.locator('button').first().click(); await p.waitForTimeout(500); console.log('fresh', await p.locator('button').first().innerText(), p.errs.length); await p.context().close()
}
