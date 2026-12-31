const H = require('./h.cjs')
module.exports = async (x) => { const { p, press, step, L, get, M, keys, log } = await H.start(x, 'fest/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  await step('first'); await press('button', 'My wristband', { t: 1200 }); await step('dialog, cookies open')
  await p.keyboard.press('Escape'); await settle(p, 800); await step('esc')
  await press('button', /Choose/, { t: 1000 }); await step('choose'); await press('switch', /Films/); await press('button', /Save/, { t: 1200 }); await step('saved')
  await press('button', 'Vote'); await step('voted'); await press('button', 'Next card'); await press('button', 'Vote', { t: 1500 }); await step('moved my vote'); await press('button', /Moss|Zero|Nana/, { in: p.getByRole('region', { name: 'Votes' }) , t: 1500 }); await step('vote in the list')
  await press('button', 'My wristband', { t: 1200 }); await press('textbox', 'Name on it')
  for (const k of ['f', 'o', 'x']) await press('button', k, { exact: true, t: 150 }); await step('fox?'); await press('button', 'Make it', { t: 900 }); await step('too early')
  await press('combobox', /Where from/); for (const k of ['g', 'e', 'o']) await press('button', new RegExp('^' + k + '$', 'i'), { t: 250 }); await settle(p, 400); await step('geo'); await press('option', /^.*Georgia/, { t: 700 }); await step('georgia')
  await press('button', 'Make it', { t: 1600 }); await step('refused'); await press('button', 'delete', { t: 200 }).catch(() => 0); console.log(await L.tree(p, '[role=dialog]'))
  await p.done() }
