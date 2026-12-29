const J = JSON.stringify
const foc = (p) => p.evaluate(() => document.activeElement === document.body ? 'BODY' : `${document.activeElement.tagName} ${(document.activeElement.getAttribute('aria-label') || document.activeElement.innerText).slice(0, 30)}`)
const B = (p, n) => p.getByRole('button', { name: n, exact: true }).first()
module.exports = async ({ open, ok, settle }) => { for (const s of ['Close', 'Later', 'Success', 'Server', 'Says']) for (const keys of [false, true]) {
  const p = await open('al/' + s, { nogl: true, timeout: 4000 }), at = `alert ${s} ${keys ? 'keys' : 'mouse'}: `, go = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else await l.click() }
  try { await go(B(p, 'Publish')); await settle(p, 800); await go(B(p, 'Yes, publish')); await settle(p, 900); const vis = await p.getByRole('alertdialog').isVisible().catch(() => false); console.log(`   ${at} after 0.9 s alert seen ${vis} ${await foc(p)}`); await settle(p, 2500)
    if (s === 'Says') { ok(at + 'still there, with its words', await p.getByText('It is out.').isVisible().catch(() => false)); await go(B(p, 'Close it')); await settle(p, 900) }
    const f = await foc(p); ok(at + 'the next step is open and has the focus', /Plan a trip/.test(f) && await B(p, 'New trip').isVisible(), f); ok(at + 'the page is free', await p.evaluate(() => !document.querySelector('[inert]') && !document.documentElement.style.overflow), J(await p.evaluate(() => [...document.querySelectorAll('[inert]')].length))); await B(p, 'after').click().then(() => ok(at + 'pressed', true), () => ok(at + 'a press on the page is heard', false))
  } catch (e) { ok(at + 'ran', false, e.message.slice(0, 200)) } await p.done() } }
