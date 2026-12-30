module.exports = async ({ open, ok, settle }) => {
  const names = ['lang', 'menu', 'sub', 'drop', 'pop', 'select', 'dialog', 'sheet', 'hover', 'date', 'time', 'combo', 'color', 'tip'], seen = {}
  for (const none of [false, true]) {
    const p = await open('bar/Plain', { nogl: true, width: 900, height: 760, quiet: true })
    for (const n of names) {
      await p.evaluate(([n, none]) => { window.none = none; window.hits = []; window.pick(''); window.pick(n) }, [n, none]).catch(() => {})
      await settle(p, 400)
      const t = p.locator('.pointer-events-auto button, button.pointer-events-auto, a.pointer-events-auto, .pointer-events-auto input').first()
      if (/hover|tip/.test(n)) await t.hover(); else await t.click()
      await settle(p, 1100)
      const look = () => p.evaluate(() => { const o = [...document.querySelectorAll('[popover],dialog')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && getComputedStyle(e).display !== 'none' }); return o.map((e) => { const b = e.getBoundingClientRect(), x = b.x + b.width / 2, y = Math.min(b.y + b.height - 8, 740), h = document.elementFromPoint(x, y); return `${e.dataset.slot}:${getComputedStyle(e).pointerEvents}:${h && (h === e || e.contains(h)) ? 'takes' : 'through'}` }).join(' ') })
      const r = [await look()]
      if (n === 'sub') { await p.getByText('More').hover(); await settle(p, 900); r.push(await look()); await p.getByText('Deep').click(); await settle(p, 60); r.push('hits ' + await p.evaluate(() => window.hits.join())) }
      else if (/hover|tip/.test(n)) await p.mouse.move(20, 700); else await p.keyboard.press('Escape')
      for (const ms of [40, 120, 900]) { await settle(p, ms); r.push(await look()) }
      seen[n + none] = r.join(' | ')
    }
    await p.done()
  }
  for (const n of names) { const [a, b] = [seen[n + false], seen[n + true]]; ok(`${n}: in a bar that lets presses through as in a plain one`, a === b, `\n  plain ${a}\n  none  ${b}`); if (a === b) console.log(a) }
}
