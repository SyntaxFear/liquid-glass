// The light of a press while what was pressed is carried: how light the panel is where the press was
const fs=require('fs')
module.exports = async ({ open }) => { const T = process.env.PATCH ? 'fix' : 'main'
  for (const what of ['event', 'event-mouse', 'item']) { const h = await open('app', { gl: true, touch: what !== 'event-mouse', width: 390, height: 844, theme: 'dark', pg: what === 'item' ? 'chat' : 'plan' }); const { p } = h; await h.wait(2000)
  if (what !== 'item') { await p.getByText('Days', { exact: true }).last().click(); await h.wait(3000) }
  const q = what === 'item' ? { x: 330, y: (await h.mid(p.locator('#rows').getByText('Ana Beridze', { exact: true }))).y } : await h.mid(p.getByText('Lunch with Priya').last())
  if (what === 'event-mouse') { await p.mouse.move(q.x, q.y); await p.mouse.down(); for (let i = 1; i <= 14; i++) { await p.mouse.move(q.x, q.y - 9 * i); await h.wait(50) } }
  else { await h.T('touchStart', [q]); await h.wait(what === 'item' ? 60 : 700); for (let i = 1; i <= 14; i++) { await h.T('touchMove', [{ x: q.x - (what === 'item' ? 10 * i : 0), y: q.y - (what === 'item' ? 0 : 9 * i) }]); await h.wait(50) } }
  await h.wait(3000); await h.shot(`g-${T}-${what}`)
  await h.close() }
  const h = await open('app', { gl: true, touch: true, theme: 'dark', pg: 'chat' }); await h.wait(1500); await h.shot(`g-${T}-tabs`); await h.close() }
