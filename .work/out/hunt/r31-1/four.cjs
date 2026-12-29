module.exports = async (x) => {
  const { open, ok, settle } = x
  const shot = (p, n) => p.screenshot({ path: `/tmp/r31-1-${n}.png` })
  { const p = await open('four/Odd', { nogl: true, width: 390, height: 760, touch: true }); await p.getByRole('button', { name: 'Open' }).tap(); await settle(p, 1200); await shot(p, 'o0'); await p.getByRole('dialog').evaluate((d) => { const b = [...d.querySelectorAll('*')].find((e) => e.scrollHeight > e.clientHeight + 50 && /auto/.test(getComputedStyle(e).overflowY)); b.scrollTop = 380 }); await settle(p, 1200); await shot(p, 'o1'); await p.done() }
  for (const theme of ['light', 'dark']) { const p = await open('four/Glass', { theme, wait: 3500, timeout: 60000 }); await p.getByRole('button', { name: 'I am here' }).click(); await settle(p, 1500); await shot(p, 'g0' + theme); await p.getByRole('button', { name: '1 new' }).click(); await p.getByRole('button', { name: /^Account/ }).click(); await settle(p, 3000); await shot(p, 'g1' + theme); await p.done() }
}
