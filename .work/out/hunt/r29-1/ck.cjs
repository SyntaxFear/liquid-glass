const O = '/home/user/liquid-glass/.work/out/hunt/r29-1/'
const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName}/${a.getAttribute('role')} ${(a.getAttribute('aria-label') || a.innerText || '').slice(0, 24).replace(/\n/g, ' ')}` })
module.exports = async ({ open, ok, settle }) => {
  for (const [name, item] of [['Cookies'], ['Settings', 'Cookies here'], ['Menu sheet', 'Cookies here'], ['Pop', 'Cookies here'], ['More', 'Cookies here']]) for (const width of [1000, 390]) {
    const p = await open('ck/Site', { nogl: true, width, height: 780, touch: width < 500 }); const card = p.locator('[data-glass-cookies]')
    await p.getByRole('button', { name: 'Only necessary' }).click(); await settle(p, 500); ok(`${name} ${width}: answered`, (await p.locator('#state').innerText()).includes('false'))
    await p.getByRole('button', { name, exact: true }).click(); await settle(p, 700); if (item) { await p.getByText(item).click(); await settle(p, 800) }
    const seen = await card.evaluate((e) => { const b = e.getBoundingClientRect(), t = document.elementFromPoint(b.x + b.width / 2, b.y + 30); return e.contains(t) }).catch(() => 'none'); ok(`${name} ${width}: card on top`, seen === true, String(seen)); console.log('  focus', await foc(p))
    if (width > 500 || name === 'Settings') await p.screenshot({ path: O + `ck-${name[0]}${width}.png` })
    await p.getByRole('switch', { name: 'Maps' }).click({ timeout: 2000 }).catch(() => console.log('   switch not pressed')); await p.getByRole('button', { name: 'Save choice' }).click({ timeout: 2000 }).catch(() => console.log('   save not pressed')); await settle(p, 600)
    console.log('  after', await p.locator('#state').innerText(), await foc(p), await p.evaluate(() => log.splice(0).join(' ; ')), 'dialogs', await p.locator('[role=dialog]:visible').count()); await p.done()
  }
}
