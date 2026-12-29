module.exports = async ({ open, ok, settle }) => {
  const red = (p) => p.evaluate(() => [...document.querySelectorAll('[data-address][data-invalid]')].map((e) => e.dataset.address).join() + ' | ' + document.activeElement.closest('[data-address]')?.dataset.address + ' | ' + /Thank you/.test(document.body.innerText) + ' | ' + JSON.stringify(window.a))
  for (const o of ['', '&ms=20', '&ms=600', '&list=1', '&list=1&ms=600', '&srv=1', '&srv=1&ms=600', '&clear=1']) {
    const p = await open('adr/Zip' + o, { nogl: true }), out = [], f = (n) => p.locator(`[data-address=${n}] input`).first(), save = () => p.getByRole('button', { name: /Save/ }).last().click()
    if (!/srv/.test(o)) { await save(); await settle(p, 500); out.push('empty: ' + await red(p)) }
    await f('line1').fill('1 Main'); await f('postalCode').click(); await p.keyboard.type('12180', { delay: 30 }); await settle(p, 1100); out.push('zip: ' + await red(p))
    if (/srv/.test(o)) { await save(); await settle(p, 700); out.push('refused: ' + await red(p)); await f('postalCode').click(); await p.keyboard.press('Backspace'); await settle(p, 400); out.push('zip shorter: ' + await red(p)); await p.evaluate(() => set((a) => ({ ...a, city: 'Albany' }))); await settle(p, 500); out.push('page puts Albany: ' + await red(p)); await p.keyboard.press('0'); await settle(p, 1000) }
    else { await f('city').click(); await p.keyboard.press('Control+a'); await p.keyboard.press('Backspace'); await settle(p, 300); await save(); await settle(p, 500); out.push('city empty: ' + await red(p)); await p.keyboard.type('Rome'); await settle(p, 300); out.push('typed: ' + await red(p)) }
    await save(); await settle(p, 900); out.push('sent: ' + await red(p)); console.log(o || 'sync', '\n  ' + out.join('\n  ')); await p.done()
  }
}
