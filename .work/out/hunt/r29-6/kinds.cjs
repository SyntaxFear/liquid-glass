const J = { input: ['abc'], otp: ['1234'], number: ['25'], card: ['4242424242424242123499'], tags: ['sea', '\n'], combo: ['qui', '\n'], password: ['abc'], phone: ['201555'], masked: ['1234'], area: ['ab', '\n', 'c'], rich: ['ab', '\n', 'c'], editable: ['xy', '\n'] }
module.exports = async ({ open, ok }) => {
  const kinds = (process.env.P || Object.keys(J).join(',')).split(',')
  for (const f of (process.env.F || 'Page,InDialog,InSheet').split(',')) for (const k of kinds) {
    const p = await open(`kinds/${f}/${k}`, { nogl: true, width: +(process.env.W || 1000), height: 900, wait: 500 })
    const kb = p.getByRole('group', { name: 'Keyboard' })
    if (k === 'editable') await p.getByText('Boat').first().click({ timeout: 4000 }).catch((e) => console.log('ed', e.message.slice(0, 150)))
    else await p.locator('input:not([type=hidden]):not([aria-hidden=true]),textarea,[contenteditable=true]').first().click({ timeout: 4000 }).catch((e) => console.log(k, e.message.slice(0, 150)))
    const press = async (ch) => { const v = ch === '\n' ? 'Enter' : ch; let b = kb.locator(`[data-glass-key="${v}"]`); if (!(await b.count())) { await kb.locator(`[data-glass-key^="to:${/\d/.test(ch) ? 'signs' : 'letters'}"]`).first().click(); await p.waitForTimeout(60) } await kb.locator(`[data-glass-key="${v}"]`).click({ timeout: 4000 }); await p.waitForTimeout(40) }
    try { for (const t of J[k]) { for (const c of t) await press(c); await p.waitForTimeout(150) } } catch (e) { ok(`${f} ${k} pressed`, false, e.message.slice(0, 200)) }
    await p.waitForTimeout(200)
    const got = await p.evaluate(() => ({ said: JSON.stringify(window.said.at(-1)), n: window.said.length, at: document.activeElement.tagName, vals: [...document.querySelectorAll('input:not([type=hidden]),textarea,[contenteditable=true]')].map((e) => e.value ?? e.innerText).join('|'), open: !!document.querySelector('[role=dialog]') }))
    console.log(f, k, JSON.stringify(got))
    if (f !== 'Page') ok(`${f} ${k} still open`, got.open)
    ok(`${f} ${k} no errors`, !(p.errors ?? []).length, (p.errors ?? []).join(' ').slice(0, 300)); await p.done()
  }
}
