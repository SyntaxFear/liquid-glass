// [scene, select from, to, keys …, expected text (null: only shown)]
const T = [
  ['Plate', 4, 4, ['Delete', '5'], 'AB-153-CD'], ['Plate', 3, 6, ['Delete', '7', '8', '9'], 'AB-789-CD'], ['Plate', 4, 6, ['Delete', '7', '8'], 'AB-178-CD'], ['Plate', 3, 3, ['Delete', 'Delete', '7', '8'], 'AB-783-CD'],
  ['Plate', 0, 2, ['Delete', 'x', 'y'], 'XY-193-CD'], ['Plate', 7, 9, ['Delete', 'x', 'y'], 'AB-193-XY'], ['Plate', 5, 5, ['Backspace', '5'], 'AB-153-CD'], ['Plate', 3, 6, ['Backspace', '7', '8', '9'], 'AB-789-CD'],
  ['Plate', 3, 6, ['Delete', 'paste:789'], 'AB-789-CD'], ['Plate', 0, 9, ['paste:xy-456-zz'], 'XY-456-ZZ'], ['Plate', 0, 9, ['Delete', 'q'], 'Q'], ['Plate', 4, 4, ['Delete', 'Backspace', '7', '8'], 'AB-783-CD'],
  ['Plate', 4, 4, ['Delete', 'ArrowRight', 'ArrowLeft', '5'], 'AB-153-CD'], ['Plate', 4, 4, ['Delete', 'Control+z'], null], ['Plate', 3, 6, ['Delete', '7', 'Control+z'], null], ['Plate', 1, 5, ['Delete', 'x', '4', '5'], 'AX-453-CD'], ['Plate', 1, 5, ['Delete', '4', '5'], null],
  ['Plate', 3, 6, ['Delete', '7', 'Delete', '8', '9'], null], ['Plate', 3, 6, ['Delete', 'End', 'Backspace'], null], ['Plate', 3, 6, ['Delete', 'Tab'], null], ['Plate', 3, 6, ['Control+x', '7', '8', '9'], 'AB-789-CD'],
  ['Serial', 4, 4, ['Delete', '9'], 'SN-2926-1234'], ['Serial', 3, 7, ['Delete', '1', '9'], 'SN-1912-34'], ['Zip', 1, 3, ['Delete', '0', '0'], '90003-1234'], ['Zip', 0, 10, ['paste:10001'], '10001'], ['Zip', 5, 10, ['Delete'], '94103'], ['Tax', 1, 2, ['Delete', '9'], '19-3456789'], ['Month', 0, 2, ['Delete', '0', '1'], '01/2026'], ['Month', 0, 1, ['Delete', '0'], '02/2026'], ['Mac', 3, 5, ['Delete', 'a', 'a'], '3C:AA:FB:00:11:22'],
]
module.exports = async ({ open, ok, settle }) => {
  const I = '[data-glass-host] input:not([type=hidden])'
  const p = {}
  for (const [s, a, b, keys, want] of T) {
    const g = await open('mask/' + s, { nogl: true, wait: 250 })
    await g.locator(I).evaluate((e, [a, b]) => { e.focus(); e.setSelectionRange(a, b) }, [a, b]); const steps = []
    for (const k of keys) { if (k.startsWith('paste:')) await g.evaluate((t) => document.execCommand('insertText', false, t), k.slice(6)); else if (k.length === 1) await g.keyboard.type(k); else await g.keyboard.press(k); await settle(g, 25); steps.push(await g.locator(I).evaluate((e) => e.value.slice(0, e.selectionStart) + '|' + e.value.slice(e.selectionStart))) }
    const t = await g.locator(I).inputValue(); ok(`${s} ${a}-${b} ${keys.join(' ')}`, want === null || t === want, steps.join('  ')); await g.done()
  }
  // A phone's keyboard: composed letters (Gboard), and one that tells only `input`.
  for (const [s, a, b, letters, want] of [['Plate', 3, 6, ['7', '8', '9'], 'AB-789-CD'], ['Plate', 0, 2, ['x', 'y'], 'XY-193-CD'], ['Plate', 4, 5, ['5'], 'AB-153-CD']]) {
    const g = await open('mask/' + s, { nogl: true, touch: true, width: 390, wait: 250 }), c = await g.context().newCDPSession(g)
    await g.locator(I).evaluate((e, [a, b]) => { e.focus(); e.setSelectionRange(a, b) }, [a, b]); await g.keyboard.press('Delete')
    const steps = []; for (const l of letters) { await c.send('Input.imeSetComposition', { text: l, selectionStart: 1, selectionEnd: 1 }); await c.send('Input.insertText', { text: l }); await settle(g, 40); steps.push(await g.locator(I).evaluate((e) => e.value.slice(0, e.selectionStart) + '|' + e.value.slice(e.selectionStart))) }
    ok(`composed ${s} ${letters}`, (await g.locator(I).inputValue()) === want, steps.join('  ')); await g.done()
  }
}
