const { focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => { for (const how of ['mouse', 'keys', 'reduced']) for (const s of ['Beside', 'Right', 'Head', 'Inside', 'Dialog', 'HeadPage']) {
  const p = await open('sheettop/' + s, { nogl: true, width: s === 'Right' ? 1000 : 390, height: 780, reduced: how === 'reduced' })
  const y = (v) => p.evaluate((v) => { const e = [...document.querySelectorAll('[role=dialog] *')].find((x) => x.scrollHeight > x.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(x).overflowY)) ?? document.scrollingElement; if (v) e.scrollTop = v; return Math.round(e.scrollTop) }, v)
  await y(900); await p.waitForTimeout(600); const top = p.getByRole('button', { name: 'Back to top' })
  if (!(await top.count())) { ok(`${s} ${how}: it comes`, false, ''); await p.done(); continue }
  if (how === 'keys') { await top.focus(); await p.keyboard.press('Enter') } else await top.click()
  await p.waitForTimeout(1300); ok(`${s} ${how}: goes to the top`, (await y()) < 2, `${await y()} ${await focus(p)}`); await p.done() } }
