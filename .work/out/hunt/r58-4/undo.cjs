module.exports = async ({ open, ok }) => { const p = await open('undo/App', { nogl: true })
  for (const q of ['#plain', '#react', '#kit textarea', '#own textarea', '#free textarea']) { const e = p.locator(q).first(); await e.click(); await p.keyboard.type('one two\nwait 8', { delay: 40 }); const out = []; for (let i = 0; i < 4; i++) { await p.keyboard.press('Control+z'); await p.waitForTimeout(60); out.push(JSON.stringify(await e.inputValue())) } console.log(q, out.join(' > ')); ok(q + ' undo takes a run of letters', out[0] !== '"one two\\nwait "', out[0]) }
  await p.done() }
