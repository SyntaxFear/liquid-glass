const H = require('./h.cjs')
module.exports = async (x) => { const { p, M, press, step, L, get, keys, log } = await H.start(x, 'pod/App', process.env.TOUCH ? 'b' : 'a'), { settle } = x
  const row = (n) => p.getByRole('row', { name: n }).first(), hit = async (l, t = 800) => { try { M ? await l.tap() : await l.click(); await settle(p, t) } catch (e) { console.log('!!', e.message.slice(0, 300)) } }
  await step('first'); await hit(row(/^.*Season 2/).getByText('Season 2'), 1200); await step('season 2 fails'); await hit(row(/Season 2/).getByText('Season 2'), 1200); await step('season 2'); await hit(row(/Season 1/).getByText('Season 1'), 1200); await step('season 1 empty')
  await hit(row(/Season 3/).getByRole('checkbox')); await step('3 ticked'); await hit(row(/Bread at five \d/).getByRole('checkbox')); await step('but bread'); await press('button', 'Upload', { t: 500 }); await press('button', /^Delete/, { t: 900 }); await step('sure?'); await press('button', 'Delete', { exact: true, t: 1400, in: p.getByRole('alertdialog') }); await step('deleted')
  await press('button', 'Undo', { t: 1300 }); await step('undone'); await settle(p, 3500); await step('uploaded'); 
  await press('button', /^Delete/, { t: 900 }); await press('button', 'Keep them'); await step('kept'); console.log(await L.tree(p, 'table'))
  await p.done() }
