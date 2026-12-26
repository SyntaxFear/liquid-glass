module.exports = async ({ open }) => {
  const p = await open('glass-date-picker-time', { nogl: true, height: 900 }); const f = p.locator('input[data-type]').first()
  const st = (n) => p.evaluate((n) => n + ' ' + JSON.stringify([[...document.querySelectorAll('[data-slot=field-error],[role=alert]')].map((e) => e.innerText), [...document.querySelectorAll('form input')].map((e) => [e.dataset.type ?? e.name, e.value, e.validationMessage, e.validity.badInput, e.validity.valueMissing, e.type])]), n)
  await f.click(); await p.keyboard.type('10'); await p.getByText('Book', { exact: true }).click(); await p.waitForTimeout(1500); console.log(await st('half after fresh'))
  await p.getByText('Book', { exact: true }).click(); await p.waitForTimeout(1500); console.log(await st('again'))
}
