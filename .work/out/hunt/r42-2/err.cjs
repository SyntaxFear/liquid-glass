module.exports = async ({ open, ok, settle }) => {
  const p = await open('err/All', { nogl: true, height: 1500 }); await p.evaluate(() => addEventListener('input', (e) => (window.ev ??= []).push(e.target.outerHTML.slice(0, 60)), true))
  await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 1500)
  const has = async (t) => p.getByText(t, { exact: true }).evaluateAll((e) => e.map((x) => (() => { let h = 99; for (let a = x; a && a !== document.body; a = a.parentElement) h = Math.min(h, a.getBoundingClientRect().height, +getComputedStyle(a).opacity * 99); return Math.round(h) })() + (x.closest('[role=status],[aria-live]') ? 'live' : '')).join()); const all = async () => { const o = {}; for (const t of ['No seats', 'No own', 'No list', 'No keys', 'No text']) o[t] = await has(t); return JSON.stringify(o) }
  console.log(await all(), await p.evaluate(() => document.activeElement.outerHTML.slice(0, 100)))
  await p.getByRole('checkbox', { name: 'B 2' }).nth(0).click(); await p.getByRole('checkbox', { name: 'B 2' }).nth(1).click(); await p.getByRole('option', { name: 'B' }).dblclick(); await p.getByRole('button', { name: /^Keys/ }).click(); await p.keyboard.press('Control+j'); await p.getByRole('textbox', { name: 'Text' }).fill('x'); await settle(p, 1500)
  const now = JSON.parse(await all()); for (const k in now) ok(`${k}: gone after another value`, now[k] === '' || now[k] === '0', now[k]); console.log(await p.evaluate(() => window.ev)); await p.done()
}
