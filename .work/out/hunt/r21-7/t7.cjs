module.exports = async ({ open, ok }) => {
  for (const o of [{ nogl: true }, { nogl: true, phone: true, theme: 'dark' }]) { const p = await open('glass-data-table-ask', o)
  const press = (l) => o.phone ? l.tap({ force: true }) : l.click({ force: true })
  await press(p.locator('nav a, nav button').last()); await p.waitForTimeout(400); await press(p.locator('tbody [role=checkbox], tbody input[type=checkbox]').nth(1)); await p.waitForTimeout(400)
  await press(p.getByRole('button', { name: 'Delete' })); await p.waitForTimeout(700); console.log(await p.getByRole('alertdialog').innerText()); await press(p.getByRole('alertdialog').getByRole('button', { name: 'Delete' })); await p.waitForTimeout(1200)
  const t = () => p.evaluate(() => document.querySelector('[data-stage]').innerText.replace(/\s+/g, ' ').slice(-60)); console.log(await t()); await press(p.getByText('Late', { exact: true }).first()); await p.waitForTimeout(600); console.log(await t()); ok('no bar', !(await p.getByRole('button', { name: 'Delete' }).count())) }
}
