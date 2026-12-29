module.exports = async ({ open, ok, settle: s }) => {
  const p = await open('gradoff/Off', { nogl: !process.env.GL, theme: process.env.THEME ?? 'light', width: 900, height: 620 }); await s(p, 500)
  const at = (id) => p.locator('#' + id).evaluate((root) => { const seen = (e) => { let o = 1; for (; e && e !== root.parentElement; e = e.parentElement) o *= +getComputedStyle(e).opacity; return +o.toFixed(2) }; const one = (q) => seen(root.querySelector(q)); return { drop: one('[role=slider]'), angle: one('[role=spinbutton]'), type: one('button[aria-label^=Type]'), bin: one('button[aria-label^=Remove]'), plus: one('button[aria-label^="Add a"]'), preset: seen([...root.querySelectorAll('[role=group] button')].at(-1)) } })
  const [a, b, c] = [await at('fieldset'), await at('own'), await at('on')]
  ok('off by a fieldset looks like off by itself', JSON.stringify(a) === JSON.stringify(b), JSON.stringify(a) + ' own ' + JSON.stringify(b)); ok('on is on', c.drop === 1 && c.angle === 1 && c.plus === 1, JSON.stringify(c)); await p.screenshot({ path: __dirname + `/off${process.env.THEME ?? ''}${process.env.PATCH ? 'P' : ''}.png` }); await p.done()
}
