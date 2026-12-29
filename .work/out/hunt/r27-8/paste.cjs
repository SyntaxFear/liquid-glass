module.exports = async ({ open, ok, settle }) => {
  const I = '[data-glass-host] input:not([type=hidden])'
  for (const [s, a, b, del, text, want] of [['Plate', 3, 6, 'Delete', '789', 'AB-789-CD'], ['Plate', 3, 6, 'Backspace', '789', 'AB-789-CD'], ['Plate', 3, 6, null, '789', 'AB-789-CD'], ['Plate', 4, 6, 'Delete', '78', 'AB-178-CD'], ['Plate', 0, 2, 'Delete', 'xy', 'XY-193-CD'], ['Plate', 3, 6, 'Control+x', null, 'AB-193-CD'], ['Mac', 3, 5, 'Delete', 'aa', '3C:AA:FB:00:11:22'], ['Serial', 3, 7, 'Delete', '1999', 'SN-1999-1234']]) {
    const g = await open('paste/' + s, { nogl: true, wait: 250 })
    if (text) { await g.evaluate(() => { const t = document.createElement('textarea'); t.id = 'x'; document.body.append(t) }); await g.fill('#x', text); await g.focus('#x'); await g.keyboard.press('Control+a'); await g.keyboard.press('Control+c') }
    await g.evaluate((I) => { window.ev = []; for (const k of ['beforeinput', 'input']) document.querySelector(I).addEventListener(k, (e) => window.ev.push([k, e.inputType, e.data, e.target.value, e.target.selectionStart].join('·')), true) }, I)
    await g.locator(I).evaluate((e, [a, b]) => { e.focus(); e.setSelectionRange(a, b) }, [a, b]); if (del) await g.keyboard.press(del); await settle(g, 40); const mid = await g.locator(I).inputValue()
    await g.keyboard.press('Control+v'); await settle(g, 60)
    const t = await g.locator(I).evaluate((e) => [e.value, e.selectionStart]); ok(`${s} ${a}-${b} ${del} paste ${text}`, t[0] === want, `${mid} -> ${t} ${t[0] === want ? '' : JSON.stringify(await g.evaluate(() => window.ev))}`); await g.done()
  }
}
