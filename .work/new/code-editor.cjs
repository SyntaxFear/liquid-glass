const path = require('path')
module.exports = async ({ open, ok, settle }) => {
  // ── What the keys do, by itself: `|` is the caret, `<` and `>` what is marked ──
  const keys = await import(path.join(__dirname, '../../src/components/liquid-glass/glass-code-keys.ts'))
  const run = (name, marked, want, ...more) => {
    const one = marked.indexOf('|'), start = one >= 0 ? one : marked.indexOf('«'), end = one >= 0 ? one : marked.indexOf('»') - 1
    const text = marked.replace(/[|«»]/g, '')
    const o = { lang: 'js', indent: '  ', ...(typeof more.at(-1) === 'object' ? more.pop() : {}) }
    const edit = name === 'pair' ? keys.pair(text, start, end, more[0]) : name === 'moveLines' ? keys.moveLines(text, start, end, ...more) : name === 'backspace' ? keys.backspace(text, start, end, o, true) : keys[name](text, start, end, o)
    let got = null
    if (edit) { const next = text.slice(0, edit.from) + edit.insert + text.slice(edit.to), [a, b] = edit.at; got = a === b ? `${next.slice(0, a)}|${next.slice(a)}` : `${next.slice(0, a)}«${next.slice(a, b)}»${next.slice(b)}` }
    ok(`${name}: ${JSON.stringify(marked)}`, got === want, `${JSON.stringify(got)}, not ${JSON.stringify(want)}`)
  }
  run('indent', 'a|', 'a |'); run('indent', '|a', '  |a'); run('indent', 'ab|', 'ab  |'); run('indent', '|a', '\t|a', { indent: '\t' })
  run('indent', 'a«b\nc»d', '  a«b\n  c»d'); run('indent', '«a\n\nb»', '«  a\n\n  b»'); run('indent', '«ab»\nc', '«  ab»\nc'); run('indent', 'a\n«  b»', 'a\n«    b»'); run('indent', '«a»b', '  |b'); run('indent', '«a\n»b', '«  a\n»b')
  run('outdent', '    a|', '  a|'); run('outdent', ' a|', 'a|'); run('outdent', 'a|', null); run('outdent', '\ta|', 'a|'); run('outdent', '«  a\n    b»', '«a\n  b»'); run('outdent', '  |  a', '|  a')
  run('enter', '  a|', '  a\n  |'); run('enter', 'a|', null); run('enter', 'if (a) {|}', 'if (a) {\n  |\n}'); run('enter', '  f(|', '  f(\n    |'); run('enter', '{| a }', '{\n  | a }'); run('enter', 'def a():|', 'def a():\n    |', { lang: 'python', indent: '    ' }); run('enter', '[| ]', '[\n  |\n ]')
  run('pair', 'f|', 'f(|)', '('); run('pair', 'f|a', null, '('); run('pair', 'f(|)', 'f()|', ')'); run('pair', 'f(|', null, ')'); run('pair', '|', '"|"', '"'); run('pair', "don|", null, "'"); run('pair', '"a|"', '"a"|', '"'); run('pair', '"a\\|"', null, '"'); run('pair', '«ab»', '(«ab»)', '('); run('pair', '""|', null, '"'); run('pair', '(|)', '((|))', '(')
  run('backspace', '(|)', '|'); run('backspace', '(|a)', null); run('backspace', '    |a', '  |a'); run('backspace', '   |', '  |'); run('backspace', 'a |', null); run('backspace', '|', null)
  run('comment', '  a|', '  // a|'); run('comment', '  // a|', '  a|'); run('comment', '«  a\n    b»', '«  // a\n  //   b»'); run('comment', '|', '// |'); run('comment', '«// a\nb»', '«// // a\n// b»')
  run('comment', 'a|b', '/* a|b */', { lang: 'css' }); run('comment', '/* a|b */', 'a|b', { lang: 'css' }); run('comment', '<p>|', '<!-- <p>| -->', { lang: 'html' }); run('comment', 'a|', null, { lang: 'json' })
  run('moveLines', 'a\nb|\nc', 'b|\na\nc', -1); run('moveLines', 'a\nb|\nc', 'a\nc\nb|', 1); run('moveLines', 'a|\nb', null, -1); run('moveLines', 'a\nb|', null, 1); run('moveLines', 'a|b', 'ab\na|b', 1, true); run('moveLines', 'a|b', 'a|b\nab', -1, true); run('moveLines', '«a\nb»\nc', 'c\n«a\nb»', 1)
  const yes = () => true
  ok('brackets that belong together', String(keys.matching('a(b[c]d)', 1, yes)) === '1,7' && String(keys.matching('a(b[c]d)', 8, yes)) === '1,7' && keys.matching('(', 1, yes) === null && keys.matching('ab', 1, yes) === null && String(keys.matching('(")")', 0, (i) => i !== 2)) === '0,4')
  const long = '('.repeat(200000), t0 = Date.now(); keys.matching(long, 1, yes); ok('a hostile text takes no time', Date.now() - t0 < 200, Date.now() - t0)

  // ── In the field ──
  const at = (s) => `code-editor/${s}`
  const area = (p) => p.locator('textarea').first()
  const value = (p) => area(p).inputValue()
  const seen = (p) => p.locator('pre code > span').evaluateAll((all) => all.map((e) => e.textContent.replace(/\n$/, '')).join('\n'))
  const w = (p, name) => p.evaluate((n) => window[n], name)
  /** The caret's place, as the text with a stroke in it. */
  const caret = (p) => area(p).evaluate((e) => `${e.value.slice(0, e.selectionStart)}|${e.value.slice(e.selectionStart)}`)
  const same = async (p, what) => ok(`${what}: what is seen is what is in the field`, (await seen(p)) === (await value(p)), JSON.stringify([await seen(p), await value(p)]).slice(0, 300))

  let p = await open(at('Plain'), { nogl: true })
  await area(p).click(); await p.keyboard.type('if (a) {'); ok('brackets come in twos', (await caret(p)) === 'if (a) {|}', await caret(p))
  await p.keyboard.press('Enter'); await p.keyboard.type("log('hi')"); ok('a block opens, and what closes is stepped over', (await value(p)) === "if (a) {\n  log('hi')\n}", await value(p)); await same(p, 'typed')
  ok('you are told the same', (await w(p, 'last')) === (await value(p)))
  await p.keyboard.press('Tab'); await p.keyboard.type('x'); await p.keyboard.press('Backspace'); await p.keyboard.press('Control+/')
  ok('Ctrl+/ is a comment', (await value(p)).includes("  // log('hi')"), await value(p))
  const full = await value(p)
  for (let i = 0; i < 60 && (await value(p)) !== ''; i++) await p.keyboard.press('Control+z')
  ok('the browser takes it all back', (await value(p)) === '', JSON.stringify(await value(p))); await same(p, 'taken back')
  for (let i = 0; i < 60 && (await value(p)) !== full; i++) await p.keyboard.press('Control+Shift+z')
  ok('and forward again', (await value(p)) === full, JSON.stringify(await value(p))); await same(p, 'forward')
  await p.keyboard.press('Control+a'); await p.keyboard.press('Tab'); ok('Tab with lines marked', (await value(p)) === full.split('\n').map((l) => '  ' + l).join('\n'), await value(p))
  await p.keyboard.press('Shift+Tab'); ok('and back', (await value(p)) === full)
  await p.keyboard.press('Control+Home'); await p.keyboard.press('Alt+ArrowDown'); ok('Alt and an arrow move the line', (await value(p)).split('\n')[1] === 'if (a) {'); await p.keyboard.press('Alt+Shift+ArrowUp'); ok('with Shift it is copied', (await value(p)).split('\n').filter((l) => l === 'if (a) {').length === 2)
  ok('the focus was never lost', await area(p).evaluate((e) => e === document.activeElement))
  await p.keyboard.press('Escape'); await area(p).click(); await p.keyboard.press('Tab'); ok('Escape, and a press in the text: Tab writes again', await area(p).evaluate((e) => e === document.activeElement))
  await p.keyboard.press('Escape'); await p.keyboard.press('Shift+Tab'); ok('Escape, and Tab leaves', await area(p).evaluate((e) => e !== document.activeElement))
  await p.done()

  // ── Letters over letters ──
  for (const [scene, o] of [['Basic', {}], ['Wrapped', {}], ['Long', { width: 700 }], ['Basic', { width: 390, touch: true }], ['Own', { dir: 'rtl' }]]) {
    p = await open(at(scene), { nogl: true, ...o })
    const off = await p.evaluate(() => {
      const [a, c] = [document.querySelector('textarea'), document.querySelector('pre code')]
      const [x, y] = [getComputedStyle(a), getComputedStyle(c.firstElementChild)]
      const [ra, rc] = [a.getBoundingClientRect(), c.getBoundingClientRect()]
      const pick = (s) => ['fontFamily', 'fontSize', 'lineHeight', 'letterSpacing', 'fontWeight', 'tabSize', 'whiteSpaceCollapse', 'textWrapMode', 'overflowWrap', 'wordBreak', 'paddingLeft', 'paddingRight', 'direction', 'fontVariantLigatures', 'fontKerning', 'wordSpacing'].map((k) => `${k}:${s[k]}`)
      const other = pick(x).filter((one, i) => one !== pick(y)[i])
      // The text area is as high as its text needs, to the px: no line of it breaks where the other's does not.
      const own = a.cloneNode(); own.value = a.value; own.style.height = '0'; a.parentElement.append(own); const need = own.scrollHeight; own.remove()
      return { other, left: ra.left - rc.left, width: ra.width - rc.width, top: ra.top + parseFloat(x.paddingTop) - rc.top, need: need - (rc.height + 2 * parseFloat(x.paddingTop)), over: a.scrollWidth - a.clientWidth }
    })
    ok(`${scene} ${JSON.stringify(o)}: both write alike`, !off.other.length && Math.abs(off.left) < 0.1 && Math.abs(off.width) < 0.1 && Math.abs(off.top) < 0.1 && Math.abs(off.need) <= 1 && off.over <= 0, JSON.stringify(off))
    ok(`${scene}: no letter under 16 px on a phone`, !o.touch || (await area(p).evaluate((e) => parseFloat(getComputedStyle(e).fontSize))) >= 16)
    ok(`${scene}: the page is no wider`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await p.done()
  }

  // ── Where the caret is, one sees ──
  p = await open(at('Many'), { nogl: true })
  const inSight = () => p.evaluate(() => { const row = document.querySelector('pre [data-now]'), box = document.querySelector('pre').parentElement.parentElement.getBoundingClientRect(); if (!row) return 'no line'; const r = row.getBoundingClientRect(); return r.top >= box.top - 1 && r.bottom <= box.bottom + 1 ? 'yes' : `${r.top} ${r.bottom} in ${box.top} ${box.bottom}` })
  await area(p).focus(); await p.keyboard.press('Control+End'); await settle(p, 150); ok('at the end of a thousand lines', (await inSight()) === 'yes', await inSight())
  await p.keyboard.press('Control+Home'); await settle(p, 150); ok('and at the beginning', (await inSight()) === 'yes', await inSight())
  const t1 = await p.evaluate(async () => { const a = document.querySelector('textarea'), t = performance.now(); for (let i = 0; i < 20; i++) { document.execCommand('insertText', false, 'x'); await new Promise(requestAnimationFrame) } return (performance.now() - t) / 20 })
  ok('a letter in a thousand lines is quick', t1 < 100, t1); await same(p, 'a thousand lines')
  await p.done()
  p = await open(at('Long'), { nogl: true, width: 500 })
  await area(p).focus(); await p.keyboard.press('Control+Home'); await p.keyboard.press('End'); await settle(p, 100)
  const side = () => p.evaluate(() => document.querySelector('pre').parentElement.parentElement.scrollLeft)
  ok('at the end of a long line it scrolls there', (await side()) > 500, await side()); await p.keyboard.press('Home'); await settle(p, 100); ok('and back to its number', (await side()) === 0, await side())
  await p.done()

  // ── Problems, a title, the bracket ──
  p = await open(at('Json'), { nogl: true })
  ok('the title names it', (await p.getByRole('textbox', { name: 'theme.json' }).count()) === 1)
  ok('the line is marked and the problem said', (await p.locator('pre [data-wrong]').count()) === 1 && (await area(p).evaluate((e) => e.getAttribute('aria-describedby').split(' ').map((i) => document.getElementById(i).textContent).join())).includes('Line 3A value is missing.'))
  await p.getByRole('button', { name: /A value is missing/ }).click(); await settle(p, 60)
  ok('a press goes to the line, behind its indent', (await caret(p)) === '{\n  "radius": 12,\n  |"blur": \n}', await caret(p))
  await p.keyboard.press('End'); await p.keyboard.type('3'); await settle(p, 60); ok('and is gone once it is right', (await p.locator('pre [data-wrong]').count()) === 0 && (await p.getByText('A value is missing').count()) === 0)
  await p.keyboard.press('Control+Home'); await settle(p, 60); ok('the two brackets are marked', (await p.locator('pre code span span span').allTextContents()).join('') === '{}', (await p.locator('pre code span span span').allTextContents()).join())
  await p.done()

  // ── Parents ──
  p = await open(at('Refusing'), { nogl: true })
  await area(p).focus(); await p.keyboard.press('End'); await p.keyboard.type('2'); await settle(p, 450); ok('refused, the letter is gone', (await value(p)) === 'let a = 1' && (await w(p, 'calls')) === 1); await same(p, 'refused')
  await p.done()
  p = await open(at('Late'), { nogl: true })
  await area(p).focus(); await p.keyboard.type('const (a, b', { delay: 15 }); ok('typed ahead of a late parent', (await value(p)) === 'const (a, b)', await value(p)); await settle(p, 500)
  ok('and it is still so once that has answered', (await caret(p)) === 'const (a, b|)' && (await w(p, 'text')) === 'const (a, b)', await caret(p))
  await p.evaluate(() => window.set('one\r\ntwo')); await settle(p, 80); ok('a text of yours, with breaks of another system', (await value(p)) === 'one\ntwo'); await same(p, 'of yours')
  await p.evaluate(() => window.set(null)); await settle(p, 80); ok('null is empty', (await value(p)) === '')
  await p.done()

  // ── In a form ──
  p = await open(at('InForm'), { nogl: true })
  ok('the Field names it', (await p.getByRole('textbox', { name: 'Query' }).count()) === 1)
  await area(p).focus(); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 200)
  ok('missing: it says so and has the focus', (await p.getByText('Write a query.').last().isVisible()) && (await area(p).evaluate((e) => e === document.activeElement)) && !(await w(p, 'sent')))
  await p.keyboard.type('select 2'); await p.keyboard.press('Enter'); await settle(p, 80); ok('Enter is a line and does not send', !(await w(p, 'sent')) && (await value(p)) === 'select 2\n')
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 120); ok('sent as it is', JSON.stringify(await w(p, 'sent')) === '["select 2\\r\\n"]' || JSON.stringify(await w(p, 'sent')) === '["select 2\\n"]', JSON.stringify(await w(p, 'sent')))
  const calls = await w(p, 'calls'); await p.getByRole('button', { name: 'Again' }).click(); await settle(p, 120); ok('reset, without a word to you', (await value(p)) === 'select 1' && (await w(p, 'calls')) === calls); await same(p, 'reset')
  await p.evaluate(() => window.turn(true)); ok('off with its fieldset', await area(p).isDisabled())
  await p.done()

  p = await open(at('ReadOnly'), { nogl: true })
  await area(p).focus(); await p.keyboard.type('x'); await p.keyboard.press('Control+/'); ok('read only stays', (await value(p)) === 'if (a) {}'); await p.keyboard.press('Tab'); ok('and Tab goes on', await area(p).evaluate((e) => e !== document.activeElement))
  ok('and nobody hears that Tab indents', !(await area(p).evaluate((e) => (e.getAttribute('aria-describedby') ?? '').split(' ').map((i) => document.getElementById(i)?.textContent).join())).includes('Tab'))
  await p.done()
  p = await open(at('Gone'), { nogl: true })
  ok('a problem in a line that is not there marks none', (await p.locator('pre [data-wrong]').count()) === 0); await p.getByRole('button', { name: /Too much/ }).click(); await settle(p, 60); ok('and leads to the last', (await caret(p)) === 'a\n  |b', await caret(p))
  await p.done()
  // A keyboard that composes: the letters under way are seen, a bracket in them brings nothing.
  p = await open(at('Plain'), { nogl: true })
  await area(p).focus(); const cdp = await p.context().newCDPSession(p)
  await cdp.send('Input.imeSetComposition', { text: 'に', selectionStart: 1, selectionEnd: 1 }); await cdp.send('Input.imeSetComposition', { text: 'にほ(', selectionStart: 3, selectionEnd: 3 }); await settle(p, 60); await same(p, 'composing'); ok('it is seen while it is composed', (await seen(p)) === 'にほ(', await seen(p))
  await cdp.send('Input.insertText', { text: '日本' }); await settle(p, 60); ok('and written once', (await value(p)) === '日本', await value(p)); await same(p, 'composed')
  // Pasted, with breaks of another system and a tab.
  await area(p).evaluate((e) => { e.setSelectionRange(0, 9); document.execCommand('insertText', false, 'one (\r\n\ttwo') }); await settle(p, 60)
  ok('more than a letter at once is left as it is', (await value(p)) === 'one (\n\ttwo', JSON.stringify(await value(p))); await same(p, 'pasted')
  await p.done()
  p = await open(at('Reader'), { nogl: true }); await same(p, 'a reader that leaves lines out'); ok('its colours', (await p.locator('pre code [class*=text-blue]').count()) === 2); await p.done()
  p = await open(at('Own'), { nogl: true })
  const box = await p.locator('[data-glass-code-editor]').evaluate((e) => [e.offsetWidth, e.offsetHeight]); ok('own size; id and data on the field', box.join() === '320,256' && (await p.locator('textarea#mine[data-mine=yes]').count()) === 1, box.join())
  const r = await p.locator('[data-glass-code-editor]').boundingBox(); await p.mouse.click(r.x + 100, r.y + 230); ok('a press under the text is in the field', await area(p).evaluate((e) => e === document.activeElement))
  await p.keyboard.press('Control+End'); await p.keyboard.press('Tab'); await p.keyboard.type('('); ok('a tab, and no pairs', (await value(p)) === 'a\nb\t(', JSON.stringify(await value(p)))
  await p.done()
  p = await open(at('InDialog'), { nogl: true })
  await p.getByRole('button', { name: 'Open' }).click(); await settle(p, 700); await area(p).focus(); await p.keyboard.press('Escape'); await settle(p, 300); ok('in a dialog the first Escape lets Tab go', await w(p, 'open')); await p.keyboard.press('Escape'); await settle(p, 500); ok('the second is the dialog’s', !(await w(p, 'open')))
  await p.done()
}
