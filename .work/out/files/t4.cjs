module.exports = async ({ open, ok }) => {
  for (const theme of ['dark', 'light', 'dark']) {
    const p = await open('glass-zz-tmp', { theme }); const d = p.getByRole('dialog')
    ok(theme + ' a button of the sheet does not dim again', await p.getByRole('button', { name: 'Clear' }).evaluate((e) => getComputedStyle(e).opacity) === '1')
    for (const edit of [false, true]) {
      await p.getByRole('button', { name: 'Open', exact: true }).click(); await d.waitFor(); await p.waitForTimeout(900)
      if (edit) { await d.getByText('Porto').click(); await p.keyboard.press('Escape'); await p.waitForTimeout(400); ok(theme + ' the dialog stays', await d.count() === 1) }
      await p.keyboard.press('Escape'); await d.waitFor({ state: 'detached' }).catch(() => {}); await p.waitForTimeout(300)
      ok(`${theme} shut, focus back${edit ? ', after a text' : ''}`, await d.count() === 0 && await p.evaluate(() => document.activeElement.textContent === 'Open'), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100)))
    }
    await p.context().close()
  }
}
