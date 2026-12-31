module.exports = async ({ open, ok, settle }) => {
  for (const how of ['type', 'delete all', 'enter and type']) for (const n of ['A', 'B', 'C']) {
    const p = await open('undo/U', { nogl: true }), t = p.getByRole('textbox', { name: n, exact: true })
    await t.click(); await p.keyboard.press('Control+End'); if (how === 'delete all') await p.keyboard.press('Control+a'), await p.keyboard.press('Backspace'); else { if (how[0] === 'e') await p.keyboard.press('Enter'); await p.keyboard.type('three', { delay: 30 }) }
    await p.getByRole('button', { name: 'As it was' }).click(); await settle(p, 200); await t.focus(); const out = []; for (let i = 0; i < 3; i++) { await p.keyboard.press('Control+z'); await settle(p, 100); out.push(await t.inputValue()) } console.log(how, n, JSON.stringify(out)); await p.done()
  }
}
