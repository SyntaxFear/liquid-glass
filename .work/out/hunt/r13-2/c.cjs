module.exports = async ({ open }) => { for (const gl of [false, true]) { const h = await open('app', { gl, touch: true, theme: 'dark', notch: true, pg: 'chat' }); const { p } = h
  await h.wait(gl ? 4000 : 1000)
  const row = (t) => p.locator('#rows').getByText(t, { exact: true }), names = () => p.evaluate(() => [...document.querySelectorAll('#rows li')].length + ' ' + document.querySelector('#rows').innerText.includes('Mateo'))
  for (const [who, dx, st, dt] of [['Kwame Mensah', -150, 20, 30], ['Kwame Mensah', -150, 20, 30], ['Ingrid Dahl', -100, 10, 16], ['Farah Aziz', -60, 6, 16]]) { const a = await h.mid(row(who)); await h.flick({ x: 330, y: a.y }, dx, 0, st, dt); await h.wait(1200); console.log(gl, who, dx, await p.evaluate(() => [...document.querySelectorAll('#rows *')].filter((e) => e.style?.translate && e.style.translate !== '0px').map((e) => e.style.translate + ' ' + e.innerText.slice(0, 12)).join(';'))) }
  const a = await h.mid(row('Mateo Silva')); await h.flick({ x: 350, y: a.y }, -320, 0, 20, 40); await h.wait(2000); console.log('archived', await names())
  const u = p.getByRole('button', { name: 'Undo' }).last(); console.log(JSON.stringify(await u.boundingBox())); await h.tap(u); for (const t of [300, 700, 2500]) { await h.wait(t); console.log('undone', await names()) }
  await h.close() } }
