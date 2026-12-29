const O = '/home/user/liquid-glass/.work/out/hunt/r29-1/'
const foc = (p) => p.evaluate(() => { const a = document.activeElement; return a === document.body ? 'BODY' : `${a.tagName} ${(a.getAttribute('aria-label') || a.innerText || a.value || '').slice(0, 30).replace(/\n/g, ' ')}` })
module.exports = async ({ open, ok, settle }) => {
  const S = process.env.ONLY ? process.env.ONLY.split(',') : ['Stays', 'Sheet', 'Pop', 'Goes', 'Plain']
  for (const s of S) for (const keys of [false, true]) {
    const p = await open('steps/' + s, { nogl: !process.env.GL, timeout: process.env.GL ? 12000 : 3000 }), B = (n) => p.getByRole('button', { name: n, exact: true }), go = async (l) => { if (keys) { await l.focus(); await p.keyboard.press('Enter') } else await l.click() }, at = `${s} ${keys ? 'keys' : 'mouse'}`
    try {
      await go(B('Invite')); await settle(p, 700); if (s === 'Plain') { const f = await foc(p); ok(`${at}: the focus goes to the next step`, /Plan a trip/.test(f), f); await p.done(); continue }
      if (s === 'Stays') await p.getByRole('textbox', { name: 'Email' }).fill('a@b.co')
      await go(B('Send')); await settle(p, 1000)
      if (s !== 'Goes') {
        const said = await p.getByText('Your friend has a letter.').first().isVisible(); ok(`${at}: what was opened is still there, with its words`, said && (await p.getByRole('dialog').isVisible()), `focus ${await foc(p)}`); if (process.env.PIC) await p.screenshot({ path: O + `steps-${s}-${keys}.png` })
        if (await B('Close it').isVisible()) { await go(B('Close it')); await settle(p, 900) }
      }
      const f = await foc(p); ok(`${at}: closed, the next step is open and has the focus`, (s === 'Sheet' ? /friends/ : /Plan a trip/).test(f) && (await B('New trip').isVisible()) && !(await B('Invite').isVisible()), f)
      const free = await p.evaluate(() => ({ html: document.documentElement.style.overflow, inert: document.querySelectorAll('[inert]').length })); ok(`${at}: the page is free`, !free.html && !free.inert, JSON.stringify(free))
      await B('after').click({ timeout: process.env.GL ? 9000 : 1500 }).then(() => ok(`${at}: a press on the page is heard`, true), () => ok(`${at}: a press on the page is heard`, false, 'not'))
    } catch (e) { ok(`${at} ran`, false, e.message.slice(0, 200)) }
    await p.done()
  }
}
