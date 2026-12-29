module.exports = async ({ open, ok, settle }) => {
  for (const s of ['Without', 'Emptied', 'Corrected']) for (const by of ['mouse', 'key']) {
    const p = await open('sent/' + s, { nogl: true, height: 1000 })
    await p.evaluate(() => { window.seen = []; setInterval(() => { const t = document.querySelector('form').innerText.match(/Thank you[^\n]*/)?.[0] ?? '-'; if (window.seen.at(-1) !== t) window.seen.push(t) }, 16) })
    if (by === 'mouse') await p.click('button[type=submit]'); else { await p.locator('[data-name=who] input').first().focus(); await p.keyboard.press('Enter') }
    await settle(p, 1300)
    const said = await p.evaluate(() => [document.querySelector('form').innerText.includes('Thank you'), document.querySelector('button[type=submit]').innerText.replace(/\s+/g, ' '), window.seen])
    ok(`${s}, ${by}: says that it was sent`, said[0], JSON.stringify(said)); if (by === 'mouse') await p.screenshot({ path: `${__dirname}/sent-${s}.png` }); await p.done()
  }
}
