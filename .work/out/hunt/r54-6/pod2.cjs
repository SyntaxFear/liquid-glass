const H = require('./h.cjs')
module.exports = async (x) => { const { p, M, press, step, L, get, keys, log } = await H.start(x, 'pod/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  const nav = async (n) => { if (M) await press('button', /sidebar/i, { t: 900 }); await press('button', new RegExp('^' + n), { t: 1100 }) }
  await press('button', 'Upload', { t: 300 }); await nav('Listening'); await step('listening, uploading')
  const s = await p.getByRole('slider').first().boundingBox(); const at = [s.x + s.width * .8, s.y + s.height * .45]; if (M) await p.touchscreen.tap(...at); else { await p.mouse.move(at[0] - 40, at[1]); await p.mouse.move(...at, { steps: 4 }) } await settle(p, 700); await step('read')
  if (M) await press('button', /^Open /, { t: 900 }); else { await p.getByRole('slider').first().focus(); await keys('End', 'ArrowLeft', 300); await step('by keys'); await keys('Tab', 300); await step('tab to button') }
  if (!M) { await nav('Episodes'); await press('combobox', /Open an episode|Which/); await press('option', 'Salt', { t: 1000 }) }
  await step('one episode'); await press('button', 'Clear voice', { t: 900 }); await step('clear'); await press('button', 'Next one', { t: 900 }); await step('next: flat?'); await p.evaluate(() => scrollTo({ top: 260, behavior: 'instant' })); await settle(p, 600); await step('scrolled')
  await press('button', 'Next one', { t: 900 }); await step('next, in the bar'); await press('button', /^(Episodes|Listening)$/, { t: 900, in: p.locator('header').first() }); await step('back')
  await nav('Statement'); await step('money'); await press('button', /^Month/); await press('gridcell', /July/, { t: 1000 }); await step('july'); await press('button', /^Month/); await press('button', 'Clear', { t: 1000 }); await step('none'); await press('button', /^Apply/, { t: 1000 }); await press('button', /^Offer it/, { t: 900 }); await step('not sent'); await press('button', /A spot in/, { t: 1000 }); await step('offered')
  await press('combobox', /Not heard/); await step('countries'); await press('option', /Belgium/); await press('option', /Georgia/); await step('two'); await p.keyboard.press('Escape'); await settle(p, 500); await step('two shown')
  await nav('Letters'); await press('button', 'Answer', { exact: true, t: 900 }); await press('button', 'Answer', { exact: true, t: 900 }); await press('button', 'Answer', { exact: true, t: 900 }); await step('all answered')
  await p.done() }
