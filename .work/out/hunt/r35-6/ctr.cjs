module.exports = async ({ open, ok }) => {
  let p = await open('ctr/Centre', { nogl: true })
  const r = await p.evaluate(() => { const of = (s) => { const box = document.querySelector(s), L = box.getBoundingClientRect().left, out = []; const w = document.createTreeWalker(box, 4); while (w.nextNode()) { if (!w.currentNode.data.trim() || w.currentNode.parentElement.closest('.sr-only')) continue; const g = document.createRange(); g.selectNodeContents(w.currentNode); out.push([w.currentNode.data.slice(0, 16), Math.round(g.getBoundingClientRect().left - L)]) } return out }; const a = of('[data-a]'), b = of('[data-b]'); return a.map((x, i) => [x[0], x[1], b[i][1]]).filter((x) => Math.abs(x[1] - x[2]) > 1) })
  ok('the words lie where they lie without `text-center` around it', !r.length, JSON.stringify(r)); await p.done()
  for (const touch of [false, true]) { p = await open('ctr/Status', { nogl: true, touch }); const b = await p.getByText('Try again').boundingBox(); touch ? await p.touchscreen.tap(b.x + 10, b.y + 8) : await p.mouse.click(b.x + 10, b.y + 8); ok('a button in `status` is pressed', (await p.evaluate(() => window.hit)) === 1); await p.done() }
}
