// A1: a form's refused field whose first button is disabled (the first hour of a day is taken). Fails now, passes with patches.cjs.  bash run.sh small a1
const { focus } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  const p = await open('small/Booked', { nogl: true, width: 900, height: 900 })
  const line = (t) => p.getByRole('button', { name: t })
  await line('Book').click(); await settle(p, 700)
  await line('Book').focus(); await line(/When: Choose/).click(); await settle(p, 400)
  let f = await focus(p); ok('nothing chosen: a press on "When: Choose an hour." in the summary goes to the hours', f.includes('option'), f)
  await p.getByRole('option', { name: '9:00' }).click(); await line('Book').click(); await settle(p, 1700)
  f = await focus(p); ok('refused by the server: the focus is in the hours', f.includes('option'), f)
  await line('Book').focus(); await line(/When: Some/).click(); await settle(p, 400); f = await focus(p); ok('its line in the summary goes there', f.includes('option'), f)
  await p.done()
}
