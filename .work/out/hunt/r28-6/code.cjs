module.exports = async ({ open, ok, settle }) => {
  for (const [how, wait, delay] of [['quick', 150, 0], ['usual', 700, 60], ['slow', 1500, 150]]) {
    const p = await open('code/House', { nogl: true, width: 1280, height: 900 })
    for (let round = 0; round < 4; round++) {
      if (round % 2) {
        await p.getByRole('button', { name: 'Sheet' }).click()
        await settle(p, 800)
      }
      await p.evaluate(() => window.lock())
      await settle(p, 700)
      const lock = p.locator('[data-glass-lock]')
      await lock.getByRole('slider').focus()
      await p.keyboard.press('End')
      const field = lock.locator('input[aria-label="Enter your code"]')
      const t = Date.now()
      await field.waitFor({ timeout: 10000 })
      const came = Date.now() - t
      await settle(p, wait)
      const focus = await p.evaluate(() => document.activeElement.getAttribute('aria-label'))
      const wrong = round === 2
      await p.keyboard.type(wrong ? '9999' : '1234', { delay })
      await settle(p, 100)
      const value = await field.inputValue().catch(() => 'gone')
      if (wrong) {
        const shown = await lock.getByRole('status').filter({ hasText: /\w/ }).first().waitFor({ timeout: 5000 }).then(() => true, () => false)
        await settle(p, 600)
        ok(how + ' ' + round + ' wrong: said', shown, await lock.locator('[role=status]').allInnerTexts().then((x) => x.join('/')))
        await p.keyboard.type('1234', { delay })
      }
      const gone = await lock.waitFor({ state: 'detached', timeout: 6000 }).then(() => true, () => false)
      ok(how + ' ' + round + ' open', gone, JSON.stringify({ came, focus, value, now: gone ? '' : await field.inputValue().catch(() => '-') }))
      if (!gone) break
      if (round % 2) {
        ok(how + ' ' + round + ' the sheet is there', await p.getByRole('dialog', { name: 'Living room' }).isVisible())
        await p.keyboard.press('Escape')
        await settle(p, 700)
      }
    }
    await p.done()
  }
}
