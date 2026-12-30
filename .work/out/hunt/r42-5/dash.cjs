const D = __dirname
module.exports = async ({ open, ok }) => {
  const wide = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (!process.env.PIC) for (const phone of [false, true]) {
    const t = phone ? 'phone: ' : ''
    const p = await open('dash/Board', phone ? { nogl: true, width: 390, height: 800, touch: true } : { nogl: true, width: 1200, height: 900 })
    await p.waitForTimeout(1300)
    const meter = p.locator('[data-c=storage]')
    ok(t + 'page no wider', (await wide(p)) <= 0, await wide(p))
    ok(t + 'other kept', /Other/.test(await meter.innerText()), '')
    await p.getByRole('button', { name: 'Delete videos' }).click(); await p.waitForTimeout(100)
    ok(t + 'videos gone', !/Videos/.test(await meter.innerText()))
    await p.waitForTimeout(900)
    ok(t + 'pieces = names', (await meter.locator('[data-storage-part]').count()) === (await meter.locator('li').count()) - 1, await meter.locator('[data-storage-part]').count())
    const slider = (n) => p.getByRole('slider', { name: n, exact: true })
    for (const n of ['Marks', 'From a visit to a booking', 'Houses']) {
      const s = slider(n); await s.scrollIntoViewIfNeeded(); const b = await s.boundingBox()
      const at = [b.x + b.width * 0.5, b.y + b.height * 0.4]
      if (phone) await p.touchscreen.tap(...at); else await p.mouse.move(...at)
      await p.waitForTimeout(400)
      console.log('   ', t, n, await s.getAttribute('aria-valuetext'))
    }
    // new data while it is read, and an error, and none
    await slider('From a visit to a booking').focus(); await p.keyboard.press('End'); await p.waitForTimeout(200)
    ok(t + 'step told', (await p.locator('[data-step]').innerText()) === 'Booked')
    await p.getByRole('tab', { name: 'Month' }).or(p.getByRole('radio', { name: 'Month' })).first().click(); await p.waitForTimeout(1500)
    console.log('   ', t, 'after month:', await slider('From a visit to a booking').getAttribute('aria-valuetext'), '|', await p.locator('[data-step]').count())
    await p.evaluate(() => (window.next = 'error'))
    await p.getByRole('button', { name: 'Refresh' }).first().click(); await p.waitForTimeout(1200)
    ok(t + 'error shown, charts stay', (await p.getByText('Could not load').count()) === 1 && (await slider('Marks').count()) === 1)
    await p.getByRole('button', { name: 'Try again' }).click(); await p.waitForTimeout(1200)
    ok(t + 'error gone', (await p.getByText('Could not load').count()) === 0)
    await p.getByRole('tab', { name: 'Year' }).or(p.getByRole('radio', { name: 'Year' })).first().click(); await p.waitForTimeout(1500)
    ok(t + 'none: three say so', (await p.getByText('Nothing here').count()) === 3, await p.getByText('Nothing here').count())
    
    await p.getByRole('tab', { name: 'Week' }).or(p.getByRole('radio', { name: 'Week' })).first().click(); await p.waitForTimeout(1500)
    ok(t + 'back', (await slider('Marks').count()) === 1)
    // the select filters the plot; then the row points at it
    await p.locator('[data-c=scatter] button').first().click(); await p.waitForTimeout(400)
    await p.getByRole('option', { name: 'In town' }).click(); await p.waitForTimeout(900)
    console.log('   ', t, 'in town', await slider('Houses').getAttribute('aria-valuemax'), await slider('Houses').getAttribute('aria-valuetext'))
    await p.getByRole('button', { name: 'Details' }).click(); await p.waitForTimeout(700)
    const d = p.getByRole('dialog'); await d.getByRole('slider').focus(); await p.keyboard.press('Home'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300)
    ok(t + 'dialog reads', /Picked/.test(await d.getByRole('slider').getAttribute('aria-valuetext')), await d.getByRole('slider').getAttribute('aria-valuetext'))
    await p.keyboard.press('Escape'); await p.waitForTimeout(200); const still = await d.count(); await p.keyboard.press('Escape'); await p.waitForTimeout(600)
    ok(t + 'Escape: glass first, dialog then', still === 1 && (await d.count()) === 0, `${still} ${await d.count()}`)
    await p.getByRole('button', { name: 'More charts' }).click(); await p.waitForTimeout(700)
    ok(t + 'chart in accordion', (await slider('Marks again').boundingBox())?.width > 200)
    ok(t + 'page no wider, end', (await wide(p)) <= 0, await wide(p))
    await p.done()
  }
  else for (const [theme, width] of process.env.PIC === '1' ? [['light', 1200], ['dark', 390]] : [['dark', 1200], ['light', 390]]) {
    const p = await open('dash/Board', { theme, width, height: 1000, touch: width < 400, timeout: 30000 })
    await p.waitForTimeout(2000)
    const at = async (n) => { const s = p.locator(`[role=slider][aria-label="${n}"]`); await s.evaluate((e) => e.scrollIntoView({ block: 'center' })); await s.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1300) }
    await at('Marks'); await p.screenshot({ path: `${D}/a-${theme}-${width}.png` })
    await at('From a visit to a booking'); await p.screenshot({ path: `${D}/b-${theme}-${width}.png` })
    await at('Houses'); await p.screenshot({ path: `${D}/c-${theme}-${width}.png` }); await p.done()
  }
}
