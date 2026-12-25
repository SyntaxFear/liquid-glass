module.exports = async ({ open, ok }) => {
  for (const where of ['main', 'page']) for (const what of ['select', 'combo', 'multi', 'tags', 'listbox', 'phone']) {
    const p = await open('Req', { nogl: true, height: 700, at: `${where}~${what}`, wait: 900 })
    await p.getByRole('button', { name: 'Send' }).scrollIntoViewIfNeeded(); await p.waitForTimeout(200)
    await p.getByRole('button', { name: 'Send' }).click(); await p.waitForTimeout(1300)
    const v = await p.evaluate(() => { const r = document.querySelector('[data-w]').getBoundingClientRect(), a = document.activeElement; return { top: Math.round(r.top), focus: `${a.localName}[${a.getAttribute('role') ?? ''}|${a.dataset.slot ?? ''}]`, sent: window.sent ?? 0 } })
    ok(`${where} ${what}: what is missing comes into sight`, v.top >= 0 && v.top < 700, JSON.stringify(v)); await p.context().close()
  }
}
