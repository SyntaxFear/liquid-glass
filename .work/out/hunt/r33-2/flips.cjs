// A control on a Flip Card that is pressed or dragged: the card must not turn.
module.exports = async ({ open, ok }) => {
  const p = await open('flips/Rig', { nogl: true, wait: 200, quiet: true, height: 1000 })
  for (const k of process.env.K?.split(',') ?? await p.evaluate(() => kinds)) {
    await p.evaluate((k) => { flips.length = 0; rig(k) }, k); await p.waitForTimeout(700)
    const parts = await p.evaluate(() => [...document.querySelectorAll('#it *')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 24 && b.height > 14 && getComputedStyle(e).pointerEvents !== 'none' }).map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round) }))
    const all = [...new Map(parts.map((b) => [b.join(), b])).values()].slice(0, 6), out = []
    for (const [x, y, wd, h] of all) for (const [fx, fy, drag] of [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.27, 0.4, 1], [0.8, 0.7, 1]]) {
      const [a, b] = [x + wd * fx, y + h * fy], hit = await p.evaluate(([a, b]) => { const e = document.elementFromPoint(a, b); return e && document.querySelector('#it').contains(e) ? `${e.tagName}.${e.getAttribute('data-slot') ?? ''}[${e.getAttribute('role') ?? ''}]${getComputedStyle(e).cursor}` : '' }, [a, b])
      if (!hit || !/grab|\[|slider/.test(hit) || (/\[\]pointer$/.test(hit) && !/BUTTON|A\.|INPUT/.test(hit))) continue // (the card itself)
      await p.evaluate(() => (flips.length = 0)); await p.mouse.move(a, b); await p.mouse.down(); if (drag) await p.mouse.move(a + 12, b - 14, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(60)
      if (await p.evaluate(() => flips.length)) { out.push(`${drag ? 'drag' : 'press'} at ${fx},${fy} on ${hit}`); await p.waitForTimeout(500); await p.evaluate((k) => { rig(''); setTimeout(() => rig(k), 30) }, k); await p.waitForTimeout(600) }
      await p.keyboard.press('Escape')
    }
    ok(`${k} on a flip card`, !out.length, out.join(' | '))
  }
  await p.done()
}
