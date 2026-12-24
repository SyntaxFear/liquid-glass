const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { const h = await open('stay', { pg: 'home', theme: 'dark' }), { click, b, key, step, p } = mk(h), day = (n) => p.getByRole('gridcell', { name: n }).last()
  await click(day(/January 12/)); await click(day(/January 16/)); await click(p.getByRole('checkbox').last())
  await step('book by keys', async () => { await b('Book it').focus(); await key('Enter') }); await step('2', () => key('2')); await step('3', () => key('3')); await step('Enter', () => key('Enter')); await step('4', () => key('4')); await step('note Enter', async () => { await p.keyboard.type('Hi'); await key('Enter') }); await step('Enter', () => key('Enter')); await h.wait(1500); await step('there?', () => {}); await h.shot('t3-trips')
  await step('move: calendar', () => click(p.getByRole('button', { name: /Come|date/i }).last())); await h.shot('t3-cal'); await step('Jan 14', () => click(day(/January 14/))); await h.shot('t3-moved')
  await step('tickets', () => click(b('Tickets'))); await step('other', () => click(b('More options'))); await h.shot('t3-split'); await step('mail', () => click(p.getByRole('menuitem', { name: 'Send by mail' }))); await h.shot('t3-toasts')
  await step('pile', () => click(p.getByRole('region', { name: 'Notifications' }).getByRole('listitem').first())); await h.shot('t3-pile'); await step('Clear', () => click(b('Clear')))
  await step('cancel', () => click(b('Cancel the trip'))); await h.shot('t3-ask'); await step('yes', () => click(b('Cancel the trip'))); await h.shot('t3-gone'); await step('undo', () => click(b('Undo'))); await h.shot('t3-undone')
  console.log(h.errs.join('|')); await h.close() }
