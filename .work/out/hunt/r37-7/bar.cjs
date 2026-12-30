// A bell with something unread at the end of the bar, on a computer: the links stay in sight.
module.exports = async ({ open, ok, settle }) => {
  const see = (p) => p.evaluate(() => { const row = document.querySelector('nav [data-glass-navbar-link]')?.closest('div.grid, [class*=grid]') ; const m = document.querySelector('button[aria-label=Menu]'); const r = [...document.querySelectorAll('[aria-label^=Notifications]')][0].closest('[data-folded], .grid'); return { links: [...document.querySelectorAll('[data-glass-navbar-link]')].filter((a) => a.checkVisibility()).length, menu: !!m?.checkVisibility() } })
  for (const s of (process.env.S ?? 'Bell Small Large Many Before').split(' ')) for (const o of [{ width: 1200 }, { width: 1200, dir: 'rtl' }, { width: 800 }, { width: 390, touch: true }]) {
    const p = await open(`bar/${s}`, { nogl: true, height: 700, wait: 700, ...o }); const n = `${s} ${o.width}${o.dir ?? ''}`, a = await see(p); await p.evaluate(() => window.setNews((l) => [{ id: 'z', title: 'Now' }, ...l])); await settle(p, 400); const b = await see(p)
    const ex = await p.evaluate(() => { const r = document.querySelector('header [class*=grid], nav [class*=grid]'); let el = document.querySelector('[aria-label^=Notifications]'); while (el && el.scrollWidth <= el.clientWidth) el = el.parentElement; return el ? `${el.scrollWidth}>${el.clientWidth} ${el.className.slice?.(0, 30)}` : 'fits' })
    if (o.width > 500) ok(`${n}: links in sight`, a.links === 3 && !a.menu && b.links === 3, JSON.stringify([a, b]) + ' ' + ex); else ok(`${n}: folded, no wider`, a.menu && await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), JSON.stringify(a)); await p.done()
  }
}
