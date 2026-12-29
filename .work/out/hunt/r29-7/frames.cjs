// P=<part,part> FR=<frame,…>: before → the part's job → after by press; Tab through; Escape; close and open again.
const O = __dirname + '/'
const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName} ${e.getAttribute('role') ?? ''} ${e.getAttribute('aria-label') ?? e.textContent?.slice(0, 30) ?? ''}` })
const log = (p) => p.evaluate(() => { const l = window.log.slice(); window.log.length = 0; return l })
const jobs = {
  seat: async (p, s) => { await p.locator('[data-seat=B2]').click(); await s(p, 200) },
  gradient: async (p, s) => { await p.locator(process.env.N === 'form' ? '[data-slot=field]:has-text("The part") button' : '[data-part] button').first().click(); await s(p, 900); await p.getByRole('button', { name: 'Add a color' }).click(); await s(p, 300); await p.keyboard.press('Escape'); await s(p, 700) },
  gradpanel: async (p, s) => { await p.getByRole('button', { name: 'Add a color' }).click(); await s(p, 300) },
  zone: async (p, s) => { await p.locator('input[role=combobox]').click(); await s(p, 400); await p.keyboard.type('tokyo'); await s(p, 600); await p.keyboard.press('Enter'); await s(p, 600) },
  gantt: async (p, s) => { const b = await p.locator('[data-part] rect[data-mark=bar]').nth(1).boundingBox(); await p.mouse.move(b.x + b.width / 2 - 5, b.y + 8); await p.mouse.down(); await p.mouse.move(b.x + b.width / 2 + 60, b.y + 8, { steps: 6 }); await s(p, 200); await p.mouse.up(); await s(p, 500) },
  org: async (p, s) => { await p.locator('[data-card=lena]').click(); await s(p, 400) },
  map: async (p, s) => { await p.locator('[data-part] [data-mark="a"], [data-part] button[aria-label="Lantern Hotel"]').first().click(); await s(p, 700); await p.getByRole('button', { name: 'Book Lantern Hotel' }).click(); await s(p, 200) },
  look: async (p, s) => { await p.getByRole('button', { name: 'Letter.txt' }).first().click(); await s(p, 900); await p.keyboard.press('ArrowRight'); await s(p, 500); if (process.env.PIC) await p.screenshot({ path: O + 'm-look-' + (process.env.THEME ?? 'light') + '.png' }); await p.keyboard.press('Escape'); await s(p, 800) },
  signin: async (p, s) => { await p.getByRole('button', { name: 'Continue with a passkey' }).click(); await s(p, 900) },
  leader: async (p, s) => { await p.getByRole('button', { name: /Priya/ }).click(); await s(p, 700) },
  island: async (p, s) => { await p.locator(process.env.N === 'form' ? '[data-slot=field]:has-text("The part") button' : '[data-part] button').first().click(); await s(p, 900); await p.getByLabel('note timer').fill('x'); await p.keyboard.press('Escape'); await s(p, 900) },
  analog: async () => {}, flip: async () => {},
}
module.exports = async ({ open, ok, settle }) => {
  const size = process.env.PHONE ? { width: 390, height: 780, touch: true } : { width: 1200, height: 800 }
  for (const part of process.env.P.split(',')) for (const frame of (process.env.FR ?? 'bar,sheet,side,dialog,popover,tabs,accordion,fold,carousel,panes,area,table').split(',')) {
    const t = `${part} in ${frame}`; let p
    try {
      p = await open('frames/F', { nogl: !process.env.GL, theme: process.env.THEME ?? 'light', ...size, lang: `en&part=${part}&frame=${frame}`, wait: 600, timeout: 6000 })
      const enter = async () => { if (['sheet', 'side', 'dialog', 'popover', 'accordion', 'fold'].includes(frame)) { await p.getByRole('button', { name: 'Open' }).first().click(); await settle(p, 900) } if (frame === 'tabs') { await p.getByText('Two', { exact: true }).first().click({ force: true }); await settle(p, 500) } if (frame === 'carousel') { await p.getByRole('button', { name: /next/i }).first().click(); await settle(p, 1200) } }
      await enter()
      if (process.env.PIC) await p.screenshot({ path: O + `f-${part}-${frame}.png` })
      await p.getByLabel('before').first().click(); await p.keyboard.type('one'); await settle(p, 150)
      const y0 = await p.evaluate(() => scrollY)
      await jobs[part](p, settle); const l = await log(p), f1 = await foc(p)
      await p.getByLabel('after').first().click(); await settle(p, 500); await p.keyboard.type('two'); await settle(p, 200)
      const v = [await p.getByLabel('before').first().inputValue(), await p.getByLabel('after').first().inputValue()], f2 = await foc(p)
      ok(`${t}: next field keeps the focus`, /after/.test(f2) && v[0] === 'one' && v[1] === 'two', `${f1} → ${f2} ${v} | ${l}`)
      if (!['analog', 'flip'].includes(part)) ok(`${t}: did its job`, l.length > 0, l.join(' | '))
      // Tab from before through it to after
      await p.getByLabel('before').first().focus(); const seen = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('Tab'); await settle(p, 70); const f = await foc(p); seen.push(f); if (/after|BODY/.test(f)) break }
      ok(`${t}: Tab goes through`, /after/.test(seen.at(-1)), seen.join(' > ')); if (process.env.V) console.log(t, l.join(' | '), '\n   ', f1, '\n   ', seen.join(' > '))
      ok(`${t}: page not wider`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await p.evaluate(() => document.documentElement.scrollWidth + ' of ' + innerWidth))
      if (['sheet', 'side', 'dialog', 'popover'].includes(frame)) { await p.keyboard.press('Escape'); await settle(p, 900); ok(`${t}: Escape shuts it`, !(await p.getByLabel('after').count()) || !(await p.getByLabel('after').first().isVisible()), 'still open'); ok(`${t}: focus back`, /Open/.test(await foc(p)), await foc(p)); await enter(); ok(`${t}: opens again`, await p.getByLabel('after').first().isVisible()) }
      if (process.env.PIC) { await p.screenshot({ path: O + `g-${part}-${frame}.png` }) }
    } catch (e) { ok(`${t}: ran`, false, e.message.slice(0, 300) + " … " + e.message.slice(-500)) } finally { await p?.done() }
  }
}
module.exports.jobs = jobs
