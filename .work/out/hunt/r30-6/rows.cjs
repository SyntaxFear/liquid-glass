// In real glass: where in a row of a popover does a press reach it?
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY ?? 'Bell,Items,List,Leaders').split(',')) for (const nogl of process.env.GL ? [false] : [false, true]) {
    const p = await open('rows/' + s, { nogl, width: 620, height: 560 })
    await p.getByRole('button').first().click(); await settle(p, nogl ? 1200 : 4000)
    const got = await p.evaluate(() => {
      const row = document.querySelector('[data-glass-item-press]').closest('[data-glass-item-row],li,div.isolate'), r = row.getBoundingClientRect(), press = row.querySelector('[data-glass-item-press]') ?? row.querySelector('button,a')
      const at = (x, y) => press.contains(document.elementFromPoint(x, y))
      let n = 0, hit = 0
      for (let i = 1; i < 20; i++) for (let j = 1; j < 10; j++) { n++; if (at(r.x + (r.width * i) / 20, r.y + (r.height * j) / 10)) hit++ }
      return { hit: Math.round((hit / n) * 100), translate: getComputedStyle(press).translate, item: press.hasAttribute('data-glass-item') ? 'press' : [...row.querySelectorAll('[data-glass-item]')].map((e) => e.tagName).join() || (row.hasAttribute('data-glass-item') ? 'row' : 'none'), words: [r.x + r.width / 2, r.y + r.height - 14] }
    })
    ok(`${s} ${nogl ? 'plain' : 'glass'}: nearly all of the row can be pressed`, got.hit > 60, JSON.stringify(got))
    await p.mouse.click(...got.words); await settle(p, 500); ok(`${s} ${nogl ? 'plain' : 'glass'}: a press on the words under the title`, (await p.evaluate(() => window.calls.length || +!!location.hash)) === 1, JSON.stringify(await p.evaluate(() => window.calls)))
    await p.done()
  }
}
