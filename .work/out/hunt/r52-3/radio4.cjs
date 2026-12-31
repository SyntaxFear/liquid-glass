const { said, F, shot } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('radio/Radio', { width: 1000, height: 760, wait: 3000, timeout: 60000 }), L = console.log
  const b = (n) => p.getByRole('button', { name: n }); const tab = async (n) => { await p.getByRole('tab', { name: n }).or(p.getByRole('radio', { name: n })).first().click(); await settle(p, 1500) }
  await b('Let the phone ring').click(); await settle(p, 1500); await shot(p, 'm1'); await b('Answer').click(); await settle(p, 2000); await b('Answer').click(); await settle(p, 2500); await b('Mute').click(); await b('Raise hand').click(); await settle(p, 1500); await shot(p, 'm2')
  await tab('More'); await p.getByRole('radio', { name: 'Dark' }).click(); await settle(p, 2500); await shot(p, 'm3'); await tab('On air'); await settle(p, 1500); await shot(p, 'm4')
  await p.done()
}
