// A press on a button that is cut by the edge of the sheet's scrolling body: it counts, and nothing moves away under the hand.
module.exports = async ({ open, ok, settle }) => {
  for (const d of ['Right', 'Bottom']) for (const how of ['held', 'quick', 'touch']) for (const reduced of [false, true]) for (const edge of ['cut', 'near']) {
    const p = await open(`kit-sheet/${d}`, { nogl: true, width: 400, height: 600, touch: how === 'touch', reduced })
    const at = await p.evaluate((edge) => {
      const body = [...document.querySelectorAll('[role=dialog] *')].find((e) => e.scrollHeight > e.clientHeight + 50 && getComputedStyle(e).overflowY === 'auto'), box = body.getBoundingClientRect()
      const button = [...body.querySelectorAll('button')].findLast((b) => b.getBoundingClientRect().top < box.bottom - 30), b = button.getBoundingClientRect()
      // Its last 14 px over the edge, or 6 px before it.
      body.scrollTop += b.bottom - box.bottom + (edge === 'cut' ? -14 : 6)
      const now = button.getBoundingClientRect(); body.dataset.body = ''
      return { x: now.left + now.width / 2, y: Math.min(now.top + now.height / 2, box.bottom - 8), name: button.textContent.toLowerCase(), top: body.scrollTop }
    }, edge)
    await settle(p, 120)
    if (how === 'touch') await p.touchscreen.tap(at.x, at.y); else { await p.mouse.move(at.x, at.y); await p.mouse.down(); await settle(p, how === 'held' ? 140 : 5); await p.mouse.up() }
    await settle(p, 350)
    const said = await p.locator('output').textContent(), top = await p.evaluate(() => document.querySelector('[data-body]').scrollTop), told = await p.title()
    ok(`${d}, ${how}, ${edge}${reduced ? ', reduced motion' : ''}: the press counts and the list stands still`, said === at.name && Math.abs(top - at.top) < 1 && told === 'told', `${at.name} → ${said || 'nothing'}, ${at.top} → ${top}, ${told}`); await p.done()
  }
  // The keyboard still brings what it goes to into sight, after a press too.
  const p = await open('kit-sheet/Right', { nogl: true, width: 400, height: 600 }); await p.getByText('Song 1', { exact: true }).click(); for (let i = 0; i < 15; i++) await p.keyboard.press('Tab'); await settle(p, 600)
  const seen = await p.evaluate(() => { const a = document.activeElement, b = a.getBoundingClientRect(); return [a.textContent, b.top, b.bottom] })
  ok('Tab goes on and what it is on is in sight', seen[0] === 'Song 16' && seen[1] > 0 && seen[2] <= 600, seen.join(' ')); await p.done()
}
