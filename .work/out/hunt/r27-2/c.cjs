module.exports = async ({ open, ok, settle }) => {
  const p = await open('c/Err', { nogl: true, height: 1100 }); await p.click('text=send'); await settle(p, 400)
  const e = () => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-f]')].map((f) => [f.dataset.f, [...f.querySelectorAll('*')].filter((x) => !x.children.length && x.textContent === 'Take one.' && x.getBoundingClientRect().height > 5).length + ' inv:' + !!f.querySelector('[aria-invalid=true]')])))
  console.log(await e())
  await p.getByRole('button', { name: /Icon/ }).click(); await settle(p, 600); await p.getByRole('gridcell').nth(1).click(); await settle(p, 900)
  await p.getByRole('combobox').first().click().catch(() => {}); await settle(p, 600); await p.getByRole('option', { name: 'Bbb' }).click(); await settle(p, 900)
  await p.locator('[data-f=dur] [data-wheel]').nth(1).focus(); await p.keyboard.press('ArrowDown'); await settle(p, 900)
  await p.locator('[data-f=poll] label').first().click({ force: true }); await settle(p, 900)
  console.log(await e()); await p.click('text=send'); await settle(p, 200); ok('sent', await p.textContent('output') === '1'); await p.done()
}
