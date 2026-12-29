// D=<demo,…> W=Dialog|Sheet|Form : each demo in it on a phone; a picture, wide or not, and in a form every button pressed sends nothing
const O = __dirname + '/'
const innerW = +(process.env.WIDE ?? 390)
module.exports = async ({ open, ok, settle: s }) => {
  for (const d of process.env.D.split(',')) for (const f of process.env.W.split(',')) {
    const p = await open('docs/' + f, { nogl: !process.env.GL, theme: process.env.THEME ?? 'light', width: +(process.env.WIDE ?? 390), height: 780, touch: !process.env.WIDE, lang: 'en&demo=' + d, wait: 600, timeout: 6000 })
    if (f !== 'Form') { await p.getByRole('button', { name: 'Open' }).first().click(); await s(p, 1100) }
    const w = await p.evaluate(() => { const r = document.querySelector('[role=dialog]') ?? document.querySelector('form'); const b = r.getBoundingClientRect(); return { page: document.documentElement.scrollWidth, inner: [r, ...r.querySelectorAll('*')].filter((e) => { const x = e.getBoundingClientRect(); return e.offsetParent && x.width > 2 && (x.right > innerWidth + 1 || x.left < -1) && !e.closest('[aria-hidden],svg,[data-row],.overflow-x-auto') }).length } })
    if (w.page > innerW) console.log(await p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > 391).slice(0, 8).map((e) => e.tagName + ' ' + (e.getAttribute('data-slot') ?? '') + ' ' + String(e.className?.baseVal ?? e.className).slice(0, 90) + JSON.stringify(e.getBoundingClientRect())).join('\n')))
    ok(`${d} in ${f}: fits`, w.page <= (+(process.env.WIDE ?? 390)) && !w.inner, JSON.stringify(w))
    await p.screenshot({ path: O + `d-${f}-${d}.png` })
    if (f === 'Form') { for (const b of await p.locator('form button:not([type=submit])').all()) { try { await b.click({ timeout: 700, force: true }); await s(p, 250); await p.keyboard.press('Escape'); await s(p, 150) } catch {} if (await p.evaluate(() => window.sent)) break } ok(`${d} in a form: no press sends it`, !(await p.evaluate(() => window.sent)), 'sent') }
    await p.done()
  }
}
