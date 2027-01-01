const L = require('./lib.cjs')
module.exports = async ({ open, ok }) => {
  const p = await open('clear/App', { nogl: true }), t = () => p.evaluate(() => [...document.querySelectorAll('[data-slot*=error],form p,form [role=alert]')].filter((e) => e.checkVisibility({ opacityProperty: true }) && e.getBoundingClientRect().height > 2).map((e) => e.textContent).join('|') + ' :: ' + document.querySelector('form').innerText.replace(/\n/g, '/')), s = async (w) => console.log(w, await t()), B = (n) => p.getByRole('button', { name: n })
  await p.getByLabel('Plate').click(); await p.keyboard.type('12345678'); await p.getByLabel('Name').click(); await p.keyboard.type('Mara'); await B('Send').click(); await p.waitForTimeout(1500); await s('typed, sent, emptied'); await L.shot(p, 'cl1')
  await B('fill').click(); await p.waitForTimeout(600); await s('filled by the page'); await B(/Send|Sent/).click(); await p.waitForTimeout(1500); await s('sent again'); console.log(await p.getByText(/^sent/).innerText())
  await B(/Send|Sent/).click(); await p.waitForTimeout(900); await s('too early'); await B('fill').click(); await p.waitForTimeout(600); await s('filled'); await B(/Send|Sent/).click(); await p.waitForTimeout(1500); await s('sent'); await L.shot(p, 'cl2'); console.log(await p.getByText(/^sent/).innerText())
  await p.done()
}
