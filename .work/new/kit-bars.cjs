// Every bar of the kit that stays while the page goes by, on a page that keeps room free for what is jumped to
// (`scroll-pt-20`): what is in the bar is seen, so a focus in it does not move the page.
module.exports = async ({ open, ok, settle }) => {
  for (const scene of ['Navbar', 'NavbarFixed', 'NavbarInBox', 'PageHeader', 'PageHeaderUnder', 'Pill', 'Beside', 'BesideLow', 'Sidebar', 'SidebarGlass', 'Banner', 'BannerFoot', 'ActionBar', 'TabBar', 'Floating']) {
    const p = await open(`kit-bars/${scene}`, { nogl: true, width: 900, height: 700 })
    await p.evaluate(() => (document.getElementById('box') ?? document.scrollingElement).scrollTo(0, 1500)); await settle(p, 400)
    const at = await p.evaluate(async () => {
      const box = document.getElementById('box') ?? document.scrollingElement, was = box.scrollTop, all = [], hidden = []
      for (const el of document.querySelectorAll('[data-bar] :is(a[href],button)')) { if (!el.getClientRects().length || el.closest('[inert]') || getComputedStyle(el).position === 'absolute') continue; el.focus(); await new Promise((r) => setTimeout(r, 60)); all.push(Math.round(box.scrollTop - was)); const r = el.getBoundingClientRect(); for (let a = el.parentElement; a; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowY) && a.scrollHeight > a.clientHeight) { const b = a.getBoundingClientRect(); if (r.top < b.top - 1 || r.bottom > b.bottom + 1) hidden.push(el.textContent) } document.activeElement.blur() }
      return { all, hidden }
    })
    if (scene !== 'BesideLow') ok(`${scene}: a focus in it does not move the page`, at.all.length > 0 && at.all.every((n) => n === 0), JSON.stringify(at.all)); ok(`${scene}: and it is seen`, at.hidden.length === 0, at.hidden.join()); await p.done()
  }
  let p = await open('kit-bars/NavbarStatic', { nogl: true, width: 900, height: 500 }); await p.evaluate(() => scrollTo(0, 1500)); await settle(p, 200); await p.evaluate(() => document.querySelector('[data-bar] button').focus()); await settle(p, 200); ok('one that goes with the page: the page goes back to it', await p.evaluate(() => scrollY) < 30, String(await p.evaluate(() => scrollY))); await p.done()
  p = await open('kit-bars/Navbar', { nogl: true, width: 900, height: 500 }); await p.evaluate(() => scrollTo(0, 1500)); await settle(p, 200); await p.evaluate(() => document.querySelector('#part-2 + a').focus()); await settle(p, 300); ok('what is on the page still stops clear of the bar', await p.evaluate(() => document.querySelector('#part-2 + a').getBoundingClientRect().top) >= 64, String(await p.evaluate(() => document.querySelector('#part-2 + a').getBoundingClientRect().top))); await p.done()
  p = await open('kit-bars/Trail', { nogl: true, width: 320 }); await settle(p, 400); const wide = await p.evaluate(() => document.documentElement.scrollWidth); ok('a trail as the way back, 320 px', wide <= 320, String(wide)); await p.done()
}
