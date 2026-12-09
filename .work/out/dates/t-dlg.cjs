const S = '/home/user/liquid-glass/.work/out/dates/'
module.exports = async ({ open, ok }) => {
  for (const theme of ['light', 'dark']) {
    const p = await open('zz-dates-dialog', { theme, height: 900 })
    await p.screenshot({ path: S + `d-chart-${theme}.png` })
    await p.getByRole('button', { name: 'Open' }).click(); await p.waitForTimeout(1500)
    ok('no panel glass in a dialog', (await p.locator('dialog [data-glass-panel][data-glass-host], [role=dialog] [data-glass-panel][data-glass-host]').count()) === 0)
    await p.screenshot({ path: S + `d-dialog-${theme}.png` })
    await p.locator('[data-event-value=a]').first().click(); await p.waitForTimeout(800)
    ok('details in a dialog', await p.getByRole('dialog', { name: 'Dentist' }).isVisible())
    await p.keyboard.press('Escape'); await p.waitForTimeout(500)
    ok('dialog stays', await p.getByRole('dialog', { name: 'Plan' }).isVisible())
    await p.getByRole('button', { name: /Choose a date/ }).click(); await p.waitForTimeout(1300)
    await p.screenshot({ path: S + `d-pick-${theme}.png` })
    await p.locator('[data-value="2026-10-20"]').first().click(); await p.waitForTimeout(1000)
    ok('chosen in a dialog', /20/.test(await p.getByRole('button', { name: /Choose a date/ }).getAttribute('aria-label')))
    await p.context().close()
  }
}
