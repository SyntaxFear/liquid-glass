module.exports = async ({ open, ok }) => {
  const paste = (p, html, text) => p.evaluate(([h, t]) => { const d = new DataTransfer(); if (h) d.setData('text/html', h); d.setData('text/plain', t); document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) }, [html, text])
  const seedN = +process.env.SEED || 1
  for (let seed = seedN; seed < seedN + (+process.env.N || 6); seed++) {
    let s = seed * 7919; const rnd = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s >> 8) % n }
    const p = await open('un', { nogl: true })
    await p.click('#ed'); const log = []
    const st = () => p.evaluate(() => { const el = document.getElementById('ed'); const own = (n) => [...n.childNodes].map((c) => c.nodeType === 3 ? c.data : c.localName === 'br' ? '\n' : /^[uo]l$/.test(c.localName) ? '' : own(c)).join(''); return { dom: [...el.querySelectorAll('p,h1,h2,h3,li')].map((l) => l.localName + ':' + own(l).replace(/\n$/, '')).join('|'), tags: el.innerHTML.replace(/<br>/g, ''), html: window.html ?? '', form: el.closest('form').querySelector('textarea').value, re: window.clean(window.html ?? '') } })
    const ops = [
      ...Array(5).fill(async () => { const w = ['stone', 'a ', ' ', 'два ', 'ğş', '👍🏽', 'x y ', 'end.'][rnd(8)]; log.push('type ' + JSON.stringify(w)); await p.keyboard.type(w) }),
      ...['Enter', 'Enter', 'Backspace', 'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Shift+ArrowLeft', 'Shift+ArrowRight', 'Shift+ArrowUp', 'Shift+Home', 'Shift+Enter', 'Control+Backspace', 'Control+Delete', 'Control+b', 'Control+i', 'Control+e', 'Control+u', 'Control+Shift+Digit8', 'Control+Shift+Digit7', 'Control+Shift+Digit9', 'Control+Alt+Digit2', 'Control+]', 'Control+[', 'Control+z', 'Control+z', 'Control+Shift+z', 'Control+a', 'Control+Shift+ArrowLeft'].map((k) => async () => { log.push(k); await p.keyboard.press(k) }),
      async () => { log.push('md'); await p.keyboard.type(['**bold** ', '- ', '# ', '`c` ', '[x](a.co) ', '~~s~~ '][rnd(6)]) },
      async () => { log.push('paste rich'); await paste(p, '<h1>Ti</h1><ul><li>q<ul><li>w</li></ul></li></ul><p>end <b>b</b></p>', 'x') },
      async () => { log.push('paste plain'); await paste(p, '', 'l1\nl2') },
    ]
    for (let i = 0; i < 90; i++) {
      await ops[rnd(ops.length)]()
      if (i % 3 === 0) { const a = await st(); if (a.html !== a.form || a.re !== a.html) { ok(`seed ${seed} step ${i} form/clean`, false, JSON.stringify(a) + ' LOG ' + log.slice(-8).join(' ; ')); break } }
    }
    const a = await st()
    const viaDom = await p.evaluate(() => { const w = document.getElementById('ed').innerHTML; return w })
    // DOM equals what the html says: drawn afresh
    await p.waitForTimeout(700)
    let u = 0, last = ''; for (; u < 400; u++) { const h = await p.evaluate(() => window.html ?? ''); await p.keyboard.press('Control+z'); if (u > 0 && h === last && await p.locator('[aria-label=Undo]').isDisabled()) break; last = h }
    const z = await st(); let r = 0; for (; r < 400; r++) { if (await p.locator('[aria-label=Redo]').isDisabled()) break; await p.keyboard.press('Control+Shift+z') }
    const b = await st()
    ok(`seed ${seed}: undo to nothing (${u})`, z.html === '', z.html.slice(0, 200)); ok(`seed ${seed}: redo gives it all back (${r})`, b.html === a.html && b.dom === a.dom, b.html === a.html ? '' : '\n' + a.html + '\n' + b.html)
    ok(`seed ${seed} dom`, viaDom.replace(/<br>/g, '').replace(/&nbsp;/g, ' ') === a.html.replace(/<br>/g, '').replace(/&nbsp;|\u00a0/g, ' ') || !a.html, '\n' + viaDom.slice(0, 600) + '\n' + a.html.slice(0, 600))
    await p.context().close()
  }
}
