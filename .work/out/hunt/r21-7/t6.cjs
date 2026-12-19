module.exports = async ({ open }) => {
  let p = await open('glass-data-table-detail', { nogl: true }); const s = p.getByRole('separator').first(); await s.focus()
  const j = async (n) => { await p.waitForTimeout(400); console.log(n, JSON.stringify(await p.evaluate(() => ({ f: document.activeElement.outerHTML.slice(0, 260), w: [...document.querySelectorAll('th')].map((t) => t.offsetWidth) })))) }
  await j('0'); await p.keyboard.press('ArrowRight'); await j('+10'); await p.keyboard.press('Shift+ArrowRight'); await j('+50')
  const b = await s.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 8); await p.mouse.down(); await p.mouse.move(b.x + 60, b.y + 8, { steps: 5 }); await j('drag'); await p.keyboard.press('Escape'); await j('esc'); await p.mouse.up()
  p = await open('glass-timeline-days', { nogl: true }); await p.getByRole('button', { name: 'Load more' }).focus(); await p.keyboard.press('Enter'); for (let i = 0; i < 3; i++) { await p.waitForTimeout(1200); console.log('tl', await p.evaluate(() => document.activeElement.tagName + document.activeElement.textContent.slice(0, 30))) }
}
