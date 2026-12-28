// Language Switcher: every language in itself, the nearest one of the list for any tag, a value or links.
module.exports = async ({ open, ok, settle }) => {
  const button = (p) => p.locator('#root button').first()
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[role=menu] [role^=menuitem]')].map((r) => [...r.querySelectorAll('span[lang],span.font-normal')].map((s) => s.textContent).join('|')))
  const on = (p) => p.evaluate(() => [...document.querySelectorAll('[role=menu] [aria-checked=true],[role=menu] [aria-current]')].map((r) => r.querySelector('span[lang]').lang).join())
  const said = (p) => p.evaluate(() => JSON.stringify(window.said ?? []))
  const shut = (p) => p.evaluate(() => !document.querySelector('[role=menu]'))
  const label = (p) => button(p).getAttribute('aria-label')
  const nogl = true
  const parts = [
    async (p) => {
      p = await open('language-switcher/Basic', { nogl }); ok('the button says the language', (await label(p)) === 'Language, Deutsch' && (await button(p).textContent()) === 'Deutsch', await label(p))
      ok('and is 40 px', (await button(p).evaluate((b) => b.offsetHeight)) === 40); await button(p).click(); await settle(p, 500)
      ok('each in itself, and quietly in the page’s language', (await rows(p)).join() === 'English,Deutsch|German,ქართული|Georgian,العربية|Arabic', (await rows(p)).join()); ok('marked', (await on(p)) === 'de', await on(p))
      await p.keyboard.type('en'); await settle(p, 100); await p.keyboard.press('Enter'); await settle(p, 600); ok('typed and taken: shut, said once, the focus on the button', (await shut(p)) && (await said(p)) === '["en"]' && (await label(p)) === 'Language, English' && (await button(p).evaluate((b) => b === document.activeElement)), await said(p))
      await button(p).click(); await settle(p, 400); await p.getByRole('menuitemradio', { name: 'English' }).click(); await settle(p, 500); ok('the same again: shut, nothing said', (await shut(p)) && (await said(p)) === '["en"]', await said(p))
      await button(p).click(); await settle(p, 400); await p.getByRole('menuitemradio', { name: /ქართული/ }).click(); await settle(p, 500); ok('Georgian keeps its letters', (await button(p).textContent()) === 'ქართული'); await p.keyboard.press('ArrowDown'); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 400); ok('↓ opens, Escape shuts', (await shut(p)) && (await said(p)) === '["en","ka"]'); await p.done()
      p = await open('language-switcher/Many', { nogl }); await button(p).click(); await settle(p, 600); ok('seventy: the one it is in is in sight', await p.evaluate(() => { const r = document.querySelector('[role=menu] [aria-checked=true]').getBoundingClientRect(), m = document.querySelector('[role=menu]').getBoundingClientRect(); return r.top >= m.top && r.bottom <= m.bottom && m.bottom <= innerHeight })); ok('each has its name', (await rows(p)).every((r) => /^[^|]{2,}(\|.{3,})?$/.test(r)), (await rows(p)).join()); await p.done()
    },
    async (p) => {
      p = await open('language-switcher/Nearest', { nogl }); const bad = await p.evaluate(() => [...document.querySelectorAll('[data-place] button')].map((b) => [b.id.slice(2), b.textContent, b.getAttribute('aria-label')]).filter(([want, got]) => want !== got)); ok('any tag finds the nearest, and none that is not there', !bad.length, JSON.stringify(bad)); await p.done()
      p = await open('language-switcher/Page', { nogl }); ok('nothing said: the page’s own language', (await label(p)) === 'Language, English'); await p.evaluate(() => (document.documentElement.lang = 'de-CH')); await settle(p, 200); ok('and it follows it', (await label(p)) === 'Language, Deutsch', await label(p)); await button(p).click(); await settle(p, 400); ok('the quiet names in it as well', (await rows(p)).join().startsWith('English|Englisch,Deutsch,'), (await rows(p)).join()); await p.done()
      p = await open('language-switcher/Links', { nogl }); await button(p).click(); await settle(p, 400); const links = await p.evaluate(() => [...document.querySelectorAll('[role=menu] a')].map((a) => [a.getAttribute('href'), a.hreflang, a.getAttribute('aria-current') ?? ''].join(' ')).join()); ok('real links, the current one marked', links === '#en en true,#de de ,#ka ka ,#ar ar ', links)
      await p.keyboard.type('deu'); await p.keyboard.press('Enter'); await settle(p, 500); ok('followed by the keys, and said', (await p.evaluate(() => location.hash)) === '#de' && (await said(p)) === '["de"]' && (await label(p)) === 'Language, Deutsch', await said(p))
      await button(p).click(); await settle(p, 400); await p.getByRole('menuitem', { name: /Arabic/ }).click(); await settle(p, 500); ok('and by a press', (await p.evaluate(() => location.hash)) === '#ar' && (await on(p)) === ''); await p.done()
      p = await open('language-switcher/Refusing', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('menuitemradio', { name: /English/ }).click(); await settle(p, 500); ok('refused: it stays', (await label(p)) === 'Language, Deutsch' && (await said(p)) === '["en"]'); await button(p).click(); await settle(p, 400); ok('and the mark with it', (await on(p)) === 'de', await on(p)); await p.done()
      p = await open('language-switcher/Late', { nogl }); await button(p).click(); await settle(p, 400); await p.getByRole('menuitemradio', { name: /English/ }).click(); await settle(p, 500); ok('80 ms late: it comes', (await label(p)) === 'Language, English'); await p.done()
    },
    async (p) => {
      p = await open('language-switcher/Looks', { nogl, width: 1600 }); const sizes = await p.evaluate(() => [...document.querySelectorAll('[data-place] button')].map((b) => { const r = b.getBoundingClientRect(); return [b.getAttribute('aria-label').split(',')[0], r.height, b.textContent, r.width === r.height].join('|') })); const px = { sm: 32, md: 40, lg: 48 }
      ok('sizes, codes and globes', sizes.length === 18 && sizes.every((s) => { const [n, h, t, round] = s.split('|'), [size, , d] = n.split(' '); return +h === px[size] && t === { name: 'Deutsch', code: 'PT-BR', icon: '' }[d] && round === String(d === 'icon') }), sizes.join(' ')); await p.done()
      p = await open('language-switcher/Changing', { nogl }); await button(p).click(); await settle(p, 400); ok('the same twice is there once', (await rows(p)).length === 2); await p.evaluate(() => window.only(['fr', 'ja'])); await settle(p, 200); ok('others while it is open: its own gone, none marked', (await rows(p)).join() === 'Français|French,日本語|Japanese' && (await on(p)) === '' && (await label(p)) === 'Language', (await rows(p)).join()); await p.done()
      p = await open('language-switcher/Off', { nogl }); await button(p).click({ force: true }); await settle(p, 300); ok('off', await shut(p)); await p.done()
      p = await open('language-switcher/Many', { nogl, touch: true, width: 320 }); await button(p).tap(); await settle(p, 500); ok('320 px: it fits', await p.evaluate(() => { const r = document.querySelector('[role=menu]').getBoundingClientRect(); return r.left >= 0 && r.right <= 320 })); await p.getByRole('menuitemradio', { name: /Slovenščina/ }).tap(); await settle(p, 500); ok('a finger', (await said(p)) === '["sl"]'); await p.done()
      p = await open('language-switcher/Basic', { nogl, in: 'Dialog' }); await p.getByRole('button', { name: 'Language, Deutsch' }).click(); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 400); ok('in a dialog the first Escape shuts the menu alone', (await shut(p)) && (await p.getByRole('dialog').count()) > 0); await p.done()
    },
  ]
  await Promise.all([0, 1].map(async () => { for (let f; (f = parts.shift()); ) await f() }))
}
