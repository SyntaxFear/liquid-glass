// What opens is called by the `aria-label` you give it, and not by its button.
module.exports = async ({ open, ok, settle }) => {
  const p = await open('called/All', { nogl: true })
  for (const [i, n] of ['menu', 'dropdown-menu', 'popover', 'dialog', 'sheet'].entries()) {
    await p.locator('button', { hasText: 'Open' }).nth(i).click(); await settle(p, 700)
    ok(`${n}: called as you say`, (await p.getByRole(i < 2 ? 'menu' : 'dialog', { name: 'My own name' }).count()) === 1, await p.evaluate(() => [...document.querySelectorAll('[role=menu],[role=dialog]')].map((e) => [e.getAttribute('aria-label'), e.getAttribute('aria-labelledby')]).join('|')))
    await p.keyboard.press('Escape'); await settle(p, 600)
  }
  await p.done()
}
