module.exports = async ({ open, wait }) => {
  for (const t of [true, false]) { const h = await open('sheet', { touch: t }); await h.p.getByRole('button', { name: 'Open' }).click(); await wait(1000)
  const st = () => h.p.evaluate(() => JSON.stringify({ all: [...document.querySelectorAll('*')].filter((e) => e.scrollTop || (e.closest('[role=dialog]') && e.scrollHeight > e.clientHeight + 40 && e.clientHeight)).map((e) => [e.tagName, (e.className + '').slice(0, 60), e.scrollTop, e.scrollHeight, e.clientHeight, getComputedStyle(e).overflowY]) }))
  console.log(await st()); if (t) { await h.flick({ x: 195, y: 600 }, 0, -300); await wait(1200) } else { await h.p.mouse.move(500, 600); await h.p.mouse.wheel(0, 300); await wait(900) } console.log(await st()); await h.shot('sheet-' + t); await h.close() }
}
