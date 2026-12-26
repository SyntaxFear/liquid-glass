module.exports = async ({ open }) => {
  let h = await open('chat', { width: 1280, height: 800, reduced: !process.env.MOVE }); const p = h.p
  const see = () => p.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(), b = document.querySelector('[role=log]')?.getBoundingClientRect(); let q = a; while (q && q.scrollHeight <= q.clientHeight + 4) q = q.parentElement; return `${Math.round(r.top)}..${Math.round(r.bottom)} in ${b && Math.round(b.top)}..${b && Math.round(b.bottom)} scroll ${q?.scrollTop}/${q?.scrollHeight - q?.clientHeight}` })
  await p.getByRole('button', { name: 'More', exact: true }).first().focus(); console.log(await h.at())
  for (const k of ['Tab', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'Shift+Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Tab']) { await p.keyboard.press(k); await h.wait(150); const a = await see(); await h.wait(1200); console.log(k, await h.at(), '|', a, '|', await see()) }
  await h.keys('"Hello":200 Enter:300 Tab:1800 Shift+Tab*4:500'); console.log(await see(), h.errs); await h.close()
  h = await open('settings', { nogl: true, reduced: true }); await h.keys('Tab*3 Enter:500 Tab*4 Enter:500 Tab Enter:1500 Tab*3 Enter:600 "DELETE" Tab*3 Enter:900 Tab'); console.log(await h.log(), h.errs)
  await h.close(); h = await open('signup', {}); console.log(await h.p.evaluate(() => { const b = document.querySelector('[role=checkbox]') ?? document.querySelector('input[type=checkbox]'); return b.outerHTML.slice(0, 500) + document.querySelector('[role=spinbutton]').outerHTML.slice(0, 900) })) ; await h.close()
}
