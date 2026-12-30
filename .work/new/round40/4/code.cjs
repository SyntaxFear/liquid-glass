module.exports = async ({ open, ok, settle }) => {
  const p = await open('code/Ends', { width: 390, height: 900, nogl: true })
  const st = (id) => p.evaluate((id) => { const a = document.getElementById(id), b = a.closest('[data-glass-code-editor]').querySelector('.font-mono'), t = a.value.slice(0, a.selectionStart).split('\n'), row = b.querySelector('code').children[t.length - 1].getBoundingClientRect(), s = b.getBoundingClientRect(); return { line: t.length, col: t.at(-1).length, of: a.value.split('\n').length, seen: row.top >= s.top - 1 && row.bottom <= s.bottom + 1, x: b.scrollLeft, len: a.value.length, sel: a.selectionEnd - a.selectionStart } }, id)
  const key = async (...k) => { for (const x of k) await p.keyboard.press(x); await settle(p, 80) }
  const log = async (id, w) => { const s = await st(id); console.log(w, JSON.stringify(s)); return s }
  await p.click('#long', { position: { x: 80, y: 10 } })
  await key('Control+End'); let s = await log('long', 'ctrl end'); ok('last seen', s.seen && s.line === 40)
  await key('Enter'); s = await log('long', 'enter at end'); ok('new last seen', s.seen && s.line === 41)
  await p.keyboard.type('foo('); s = await log('long', 'typed'); await key('Backspace'); await log('long', 'back')
  await key('Alt+ArrowDown'); await log('long', 'alt down last'); await key('Alt+ArrowUp', 'Alt+ArrowUp'); await log('long', 'up2'); await key('PageDown', 'PageDown'); s = await log('long', 'pgdn past'); ok('pgdn end', s.line === 41 && s.seen)
  for (let i = 0; i < 12; i++) await key('PageUp'); s = await log('long', 'pgup first'); ok('pgup', s.line === 1 && s.seen)
  await key('Alt+ArrowUp', 'Shift+Tab', 'Control+/'); await log('long', 'first line'); await key('Control+/'); await key('Control+Home', 'Backspace'); await log('long', 'bs first')
  await key('ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'End'); s = await log('long', 'end of long'); ok('scrolled x', s.x > 0); await key('Home'); s = await log('long', 'home'); ok('x back', s.x === 0)
  for (const w of ['first', 'last', 'past']) { await p.click(`button:has-text("${w}")`); await settle(p, 100); s = await log('long', w); ok(w, s.seen) }
  await key('Control+a', 'Delete'); await log('long', 'emptied'); await key('Backspace', 'Alt+ArrowUp', 'Control+/', 'Tab', 'Shift+Tab', 'Enter', 'Enter'); await log('long', 'on nothing'); for (let i = 0; i < 9; i++) await key('Control+z'); s = await log('long', 'undone'); ok('undone', s.len > 300)
  await p.click('#none'); await key('Enter', 'ArrowUp', 'Delete'); await p.keyboard.type('{'); await key('Enter'); await p.keyboard.type('a'); await log('none', 'none'); console.log(JSON.stringify(await p.inputValue('#none')))
  await p.click('#wrap', { position: { x: 60, y: 10 } }); await key('Control+End', 'Enter'); s = await log('wrap', 'wrap end'); ok('wrap seen', s.seen); for (let i = 0; i < 20; i++) await key('PageUp'); s = await log('wrap', 'wrap first'); ok('wrap first', s.line === 1 && s.seen)
  await p.click('#one'); await key('End', 'ArrowLeft', 'Enter'); await p.keyboard.type('"a": 1'); s = await log('one', 'one row'); ok('one seen', s.seen); console.log(JSON.stringify(await p.inputValue('#one')))
  await p.done()
  const g = await open('code/Ends', { width: 390, height: 1100, theme: 'dark' }); await g.click('#long', { position: { x: 80, y: 10 } }); await g.keyboard.press('Control+End'); await settle(g, 500); await g.screenshot({ path: __dirname + '/code.png' }); await g.done()
}
