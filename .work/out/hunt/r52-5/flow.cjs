module.exports = async ({ open, ok, settle }) => {
 for (const dir of ['ltr', 'rtl']) { const p = await open('flow/App', { nogl: true, width: 390, height: 700, touch: true, dir })
  const seen = (n) => p.evaluate((n) => { const e = [...document.querySelectorAll('[data-step]')].find((x) => x.textContent === n).getBoundingClientRect(); return [Math.round(e.left), Math.round(e.right)] }, n)
  const inSight = async (n, w) => { const [a, b] = await seen(n); ok(`${dir} ${w}: ${n} is in sight`, a >= 10 && b <= 380, `${a} to ${b}`) }
  await inSight('Verbs', 'at the start'); await p.getByRole('button', { name: 'First' }).tap(); await settle(p, 900); await inSight('Letters', 'by a button'); await p.getByRole('button', { name: 'Last' }).tap(); await settle(p, 900); await inSight('Stories', 'by a button')
  // a tap on a step that is seen in part does not move it away; a finger that scrolls keeps its place
  await p.getByRole('button', { name: 'First' }).tap(); await settle(p, 900); const before = await seen('Greetings'); await p.touchscreen.tap(dir === 'rtl' ? before[0] + 20 : before[0] + 20, 60); await settle(p, 700); ok(dir + ' a tap leaves it where it is', (await seen('Greetings'))[0] === before[0], `${before} ${await seen('Greetings')} ${await p.locator('[data-s]').innerText()}`); await p.done() } }
