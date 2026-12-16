module.exports = async ({ open }) => { const p = await open('Focus', { theme: 'dark', nogl: true })
 for (const id of ['Radio', 'Cards', 'CardsMany', 'Listbox', 'Select', 'Combobox', 'Multi', 'Native', 'Rating', 'Date', 'Range', 'Time', 'Check', 'Number', 'Otp', 'Tags', 'Phone', 'Sign', 'File', 'Area']) { const r = []
  for (const line of [false, true]) { await p.evaluate(([a, b]) => window.pick(a, b), [id, line]); await p.waitForTimeout(150); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(300)
   r.push(await p.evaluate(() => { const f = document.querySelector('[data-name=x]'), r = f.getBoundingClientRect(); return `${f.contains(document.activeElement) ? 'focus' : 'NO focus'}, ${r.bottom > 0 ? 'in sight' : 'OUT OF SIGHT'}` })) }
  console.log(id.padEnd(10), 'as docs:', r[0].padEnd(24), '| with the line:', r[1]) }
}
