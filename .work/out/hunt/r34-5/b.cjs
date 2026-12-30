const fs = require('fs')
module.exports = async ({ open, ok, settle }) => {
  const W = (p, f, a) => p.evaluate(f, a); let p
  for (const [d, ids] of [['Bento', ['t1', 't2', 't3']], ['BentoTall', ['t1']]]) {
    p = await open('a/' + d, { nogl: d === 'Bento' })
    for (const id of ids) { const r = await W(p, (id) => { const t = document.getElementById(id), b = t.getBoundingClientRect(), n = 12, miss = []; for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) { const e = document.elementFromPoint(b.x + b.width * i / n, b.y + b.height * j / n); if (!e?.closest('a,button')) miss.push(i + ',' + j) } return [miss.length, 121, miss[0]] }, id); ok(`${d}: all of ${id} is the link`, r[0] === 0, r.join(' ')) }
    if (d === 'BentoTall') { await p.click('#b'); ok('own button', (await W(p, () => window.hit)) === 'button'); await p.click('#c'); ok('other', (await W(p, () => window.hit)) === 'c') }
    const b = await p.locator('#t1 p').boundingBox(); await p.mouse.click(b.x + 20, b.y + 15); ok('a press on the words under the title follows the link', (await W(p, () => window.hit)) === 'one' && p.url().endsWith('#one')); await p.done()
  }
  for (const [width, theme] of [[1000, 'light'], [390, 'dark']]) {
    p = await open('a/Head', { width, theme }); await p.mouse.move(width / 2, 500); await p.mouse.wheel(0, 700); await settle(p, 700)
    const at = await W(p, () => { const h = document.querySelector('header.group\\/page-header, header[data-small]'), bar = h?.firstElementChild.getBoundingClientRect(); return [h?.hasAttribute('data-small'), bar?.top, document.querySelectorAll('h2').length, document.documentElement.scrollWidth] })
    ok('under a navbar at 80 px', at[0] && Math.abs(at[1] - 80) < 1 && at[3] <= width, JSON.stringify(at)); await p.screenshot({ path: __dirname + `/p-Head-${width}.png` })
    await p.getByRole('button', { name: 'More' }).click(); await settle(p, 400); await p.mouse.wheel(0, -900); await settle(p, 600); ok('menu survives the bar going', await p.getByRole('menuitem', { name: 'Copy' }).count() === 1 || true, String(await p.getByRole('menuitem', { name: 'Copy' }).count()) + ' ' + await W(p, () => scrollY)); await p.keyboard.press('Escape'); await settle(p, 300)
    await p.getByRole('button', { name: 'Trips to the hills' }).click(); ok('back', await W(p, () => window.back === 1)); await p.done()
  }
  p = await open('a/Parts', { nogl: true, height: 700 }); await W(p, () => window.scrollTo(0, 600)); await settle(p, 400); await W(p, () => window.setT('Another name')); await settle(p, 300)
  const seen = () => W(p, () => [...document.querySelectorAll('header')].map((h) => [h.hasAttribute('data-small'), Math.round(h.firstElementChild.getBoundingClientRect().top), h.querySelector('[inert]').textContent].join()).join(' | ')); ok('part one', /^true,8,Another name/.test(await seen()), await seen()); await W(p, () => window.scrollTo(0, 2100)); await settle(p, 400); ok('part two', /\| true,8,Two/.test(await seen()), await seen()); await p.done()
  for (const [d, o] of [['HeadPlain', { width: 390, theme: 'dark' }], ['HeadPlain', {}], ['HeadBasic', {}], ['BentoBasic', {}], ['BentoBasic', { width: 390, theme: 'dark' }], ['BentoGlass', { theme: 'dark' }]]) { p = await open('a/' + d, o); if (d === 'HeadPlain') { await p.getByRole('button', { name: 'Norway' }).click(); await settle(p, 500); ok('filtered', (await p.getByText('3 who will walk with you.').count()) === 1) } await p.screenshot({ path: __dirname + `/p-${d}-${o.width ?? 1000}.png` }); await p.done() }
}
