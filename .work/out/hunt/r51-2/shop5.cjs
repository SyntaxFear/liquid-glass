const { focus, pic, show, masonry } = require('./lib.cjs'), J = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  let p = await open('shop/Shop', { width: 1280, height: 800 })
  const b = (n) => p.getByRole('button', typeof n === 'string' ? { name: n, exact: true } : { name: n })
  await b(/^Apps/).click(); await settle(p, 5000); await pic(p, 'g1'); await p.keyboard.press('Escape'); await settle(p, 1000); 
  await b(/^Account/).click(); for (const t of [300, 700, 2000, 3000]) { await settle(p, t); console.log(t, J(await p.evaluate(() => { const m = document.querySelector('[role=menu]'); const o = []; for (let e = m; e && e !== document.body; e = e.parentElement) o.push([e.scrollTop, e.clientHeight, e.scrollHeight, getComputedStyle(e).overflowY, Math.round(e.getBoundingClientRect().top)]); for (const e of m.querySelectorAll('*')) if (e.scrollTop) o.push(['in', e.scrollTop, e.clientHeight, e.scrollHeight]); return o }))) } await pic(p, 'g3')
}
