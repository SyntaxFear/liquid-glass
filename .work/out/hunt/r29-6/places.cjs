const { jobs, focus } = require('./jobs.cjs')
const more = {
  magnifier: async (p) => { const b = await p.locator('[data-part] [aria-label=Magnify]').boundingBox(); await p.mouse.move(b.x + 40, b.y + 40); await p.mouse.move(b.x + 90, b.y + 60, { steps: 4 }); await p.waitForTimeout(300) },
  dock: async (p) => { await p.locator('[data-glass-dock-tile]').nth(2).click() },
  testimonial: async (p) => { await p.getByRole('button', { name: /Read more|Show less/ }).click(); await p.waitForTimeout(500) },
  product: async (p) => { await p.getByRole('button', { name: /Add/ }).click(); await p.waitForTimeout(600) },
  spotlight: async (p) => { await p.getByRole('button', { name: 'Try' }).click() },
}
module.exports = async ({ open, ok }) => {
  for (const F of (process.env.F || 'Popover').split(',')) for (const s of (process.env.P || 'icon,iconpanel,equalizer,drawing,cascader,recorder,font,keys,like,magnifier,dock,testimonial,product,spotlight').split(',')) {
    const p = await open(`frames/${F}/${s}`, { nogl: true, wait: 900, width: +(process.env.W || 1000), height: 760 })
    const t = (what, good, got) => ok(`${F} ${s}: ${what}`, good, String(got))
    const A = p.locator('input[aria-label=After]'), B = p.locator('input[aria-label=Before]')
    const job = async (n) => { const c = await p.evaluate(() => calls.length); await (jobs[s] ?? more[s])(p, n); await p.waitForTimeout(400); return (await p.evaluate(() => calls.length)) > c || /magn|testi|keys/.test(s) }
    try {
      if (F === 'Collapsible') { await p.getByRole('button', { name: 'More' }).click(); await p.waitForTimeout(500) }
      t('job', await job(0), await focus(p))
      t('frame still there', await A.isVisible(), 'gone')
      await A.click(); await p.keyboard.type('note'); t('after by press', (await A.inputValue()) === 'note', await focus(p))
      await B.click(); const way = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); await p.waitForTimeout(20); const f = await focus(p); way.push(f); if (f.includes('After') || f === 'BODY') break }
      t('Tab', way.at(-1).includes('After'), way.join(' > ')); if (process.env.V) console.log(way.join(' > '))
      const back = []; for (let i = 0; i < 60; i++) { await p.keyboard.press('Shift+Tab'); await p.waitForTimeout(20); const f = await focus(p); back.push(f); if (f.includes('Before') || f === 'BODY') break }
      t('Tab back', back.at(-1).includes('Before'), back.join(' > '))
      if (/icon$|cascader|font|recorder/.test(s)) {
        // open, Escape: only the inner goes
        await p.locator(`[data-part] ${{ icon: 'button[aria-haspopup]', cascader: '[data-cascader-field] button', font: 'input[role=combobox]', recorder: '[data-glass-recorder]' }[s]}`).first().click(); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(700)
        t('Escape shuts the inner only', await A.isVisible(), 'the frame went'); t('focus after Escape', await p.evaluate(() => !!document.activeElement.closest('[data-part]')), await focus(p))
      }
      if (/Popover|Sheet|Side/.test(F)) {
        await B.click(); await p.keyboard.press('Escape'); await p.waitForTimeout(900); t('Escape shuts the frame', !(await A.isVisible().catch(() => false)), 'open'); 
        await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(900); t('again', await job(1), await focus(p)); t('still', await A.isVisible(), 'gone')
      }
      if (/Accordion|Collapsible/.test(F)) {
        const b = p.getByText(F === 'Accordion' ? 'First' : 'More', { exact: true }).first(); await (F === 'Accordion' ? p.getByText('Second', { exact: true }).first() : b).click(); await p.waitForTimeout(700); await b.click(); await p.waitForTimeout(700); t('again', await job(1), await focus(p))
      }
    } catch (e) { t('ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
