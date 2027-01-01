// The page one is on, in a Navbar: on a dark page without WebGL2 (and before the glass has drawn) as plain as in Tabs; light and with glass as before.
module.exports = async ({ open, ok, settle }) => {
  const of = async (o) => { const p = await open('recipes/App', { width: 1000, height: 760, ...o }); await settle(p, 500); const r = await p.evaluate(() => [...document.querySelectorAll('[data-glass-highlight]')].filter((e) => e.closest('header, nav')).map((e) => getComputedStyle(e).backgroundColor)); await require('./h.cjs').pic(p, 'b1' + (o.theme ?? '') + (o.nogl ? 'n' : '')); await p.done(); return r[0] }
  const dark = await of({ nogl: true, theme: 'dark' }); ok('dark, no WebGL2: as strong as in Tabs', /0\.34/.test(dark), dark)
  const light = await of({ nogl: true, theme: 'light' }); ok('light, no WebGL2', /0\.075/.test(light), light)
  const glass = await of({ theme: 'dark' }); ok('dark glass', /0\.34/.test(glass), glass)
}
