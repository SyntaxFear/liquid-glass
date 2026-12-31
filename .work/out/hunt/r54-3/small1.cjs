const { focus } = require('./h.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Taken', 'Kept']) for (const by of ['press', 'enter']) {
    const p = await open('small/' + s, { nogl: true })
    await p.evaluate(() => { window.log = []; document.addEventListener('focusin', (e) => log.push(e.target.tagName + ' ' + (e.target.getAttribute('role') || '') + ' ' + e.target.textContent.slice(0, 20)), true); document.addEventListener('focusout', (e) => log.push('out ' + e.target.tagName)) })
    await p.getByRole('option').first().click(); await settle(p, 200)
    if (by === 'enter') { await p.getByLabel('Name').fill('x'); await p.keyboard.press('Enter') } else await p.getByRole('button', { name: 'Book' }).click()
    await settle(p, 1500)
    const f = await focus(p); ok(`${s} ${by}: focus in the field`, f.includes('option'), f + JSON.stringify(await p.evaluate(() => log)))
    await p.done()
  }
}
