// Words that scroll in a pane: the first focus is on a button as ever, and Tab and Page Down read them.
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.S ?? 'Dialog,Sheet,Pop,Confirm').split(',')) {
    const p = await open('words/' + s, { nogl: true, height: 600 })
    await p.getByRole('button', { name: 'Open' }).focus(); await p.keyboard.press('Enter'); await settle(p, 1200)
    const f = () => p.evaluate(() => { const b = [...document.querySelectorAll('[role=dialog] *,[role=alertdialog] *')].find((e) => e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)), a = document.activeElement; return { top: b?.scrollTop, box: !!b, at: a === b ? 'the words' : a.tagName + ' ' + (a.textContent ?? '').slice(0, 12) } })
    const first = await f(); let top = 0; const seen = [first.at]
    for (let i = 0; i < 6; i++) { await p.keyboard.press('PageDown'); await settle(p, 400); top = Math.max(top, (await f()).top ?? 0); await p.keyboard.press('Tab'); await settle(p, 150); const n = await f(); seen.push(n.at + '@' + n.top) }
    if (/Dialog|Sheet/.test(s)) ok(s + ': the first focus is not on the words', first.at !== 'the words', first.at)
    ok(s + ': read with the keys', first.box && top > 100, `${top}, ${seen.join(' > ')}`)
    await p.done()
  }
}
