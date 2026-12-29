module.exports = async ({ open, ok, settle }) => {
  for (const f of ['16px', '20px', '24px', '32px']) {
    const p = await open('f/Charts', { nogl: true, width: 420, height: 800, wait: 50 }); await p.evaluate((f) => { window.name = f }, f); await p.reload(); await settle(p, 1200)
    const over = await p.evaluate(() => { const row = [...document.querySelectorAll('.tabular-nums')].filter((e) => e.children.length < 2 && /^[\d,.%]+$/.test(e.textContent)).map((e) => { const r = document.createRange(); r.selectNodeContents(e); return [e.textContent, r.getBoundingClientRect()] }); let n = []; for (let i = 0; i < row.length; i++) for (let j = i + 1; j < row.length; j++) { const [a, b] = [row[i][1], row[j][1]]; const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 1 && y > 3) n.push(row[i][0] + '/' + row[j][0] + ' ' + Math.round(x)) } return n })
    ok(`text of ${f}: no number lies on another`, !over.length, over.join(', '))
    await p.screenshot({ path: `${__dirname}/f-${f}${process.env.PATCH ? '-p' : ''}.png` }); await p.done()
  }
  const p = await open('f/Boxes', { nogl: true, width: 1700, height: 700 }); await p.screenshot({ path: __dirname + '/boxes.png' }); await p.done()
}
