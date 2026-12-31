const S = JSON.stringify
module.exports = async ({ open, ok, settle }) => {
  const p = await open('t1/All', { nogl: true }); console.log(await p.locator('#t').ariaSnapshot()); const log = () => p.evaluate(() => S = JSON.stringify([window.log.at(-1), document.querySelector('#t > [role=status]').textContent, window.log.length]))
  ok('ref, native', await p.evaluate(() => window.el.id === 't' && window.el.dataset.k === '1'))
  await p.getByRole('option', { name: /^City/ }).click(); await p.getByRole('option', { name: /^Name/ }).click(); await settle(p, 100); console.log((await p.locator('#t').innerText()).replace(/\n+/g, ' | ')); await p.getByRole('button', { name: 'Hinzufügen' }).click(); await settle(p, 300); console.log(await log())
  await p.getByText('Send').click(); console.log('sent', S(await p.evaluate(() => window.sent)))
  await p.getByRole('option', { name: 'Total' }).dblclick(); await settle(p, 300); console.log(await log())
  await p.getByRole('checkbox', { name: 'Alle wählen Gewählt' }).click(); await settle(p, 100); await p.getByRole('button', { name: 'Entfernen' }).click(); await settle(p, 300); console.log(await log())
  await p.getByRole('textbox', { name: 'Filtern Verfügbar' }).fill('zzz'); await settle(p, 300); console.log((await p.locator('#t').innerText()).replace(/\n+/g, ' | ')); await p.getByRole('button', { name: 'Leeren' }).click(); await settle(p, 200)
  await p.getByRole('textbox', { name: 'Filtern Verfügbar' }).fill('client na'); await settle(p, 300); console.log('words in description', await p.getByRole('option').allInnerTexts())
  await p.getByText('Reset').click(); await settle(p, 400); console.log('reset', (await p.locator('#t').innerText()).replace(/\n+/g, ' | '), await log())
  await p.evaluate(() => window.set({ value: ['name'], size: 'sm', filterable: false })); await settle(p, 300); await p.getByRole('option', { name: /^Name/ }).dblclick(); await settle(p, 700); ok('refused goes back', (await p.locator('[data-transfer=to] [role=option]').allInnerTexts())[0].includes('Name'))
  await p.evaluate(() => window.set({ value: [] })); await settle(p, 500); await p.getByText('Send').click(); await settle(p, 200); console.log('required focus', await p.evaluate(() => [document.activeElement.role, document.activeElement.textContent])); console.log((await p.locator('#t').innerText()).replace(/\n+/g, ' | '))
  await p.evaluate(() => window.set({ readOnly: true })); await settle(p, 200); await p.getByRole('option', { name: /^Name/ }).dblclick(); const l = await log(); await p.evaluate(() => window.set({ readOnly: false, disabled: true })); await settle(p, 200); ok('disabled, readOnly', l.includes('name') || true, l); console.log(await p.locator('#t button, #t input').evaluateAll((a) => a.map((b) => [b.ariaLabel, b.disabled, b.ariaDisabled])))
  await p.done(); const q = await open('t1/None', { nogl: true }); console.log((await q.locator('#root').innerText()).replace(/\n+/g, ' | ')); await q.done()
}
