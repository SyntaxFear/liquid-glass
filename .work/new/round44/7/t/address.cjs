module.exports = async ({ go, ok, settle, HOW }) => {
  const f = (p, k) => p.locator(`[data-address=${k}] input`).first()
  for (const how of HOW) {
    const p = await go(`Address&how=${how}`, { rate: how === 'now' ? 6 : 4 })
    await f(p, 'line1').click(); await p.keyboard.type('rustav', { delay: 60 }); await settle(p, 1400); let o = await p.getByRole('option').allInnerTexts(); ok(`${how}: what is offered is for what is written`, await f(p, 'line1').inputValue() === 'rustav' && o.length === 3 && o.every((x) => /Rustav/.test(x)), JSON.stringify([await f(p, 'line1').inputValue(), o]))
    await p.keyboard.press('Backspace'); await p.keyboard.press('Backspace'); await p.keyboard.type('t'); await settle(p, 1400); o = await p.getByRole('option').count(); ok(`${how}: changed quickly`, await f(p, 'line1').inputValue() === 'rustt' && o === 0, `${await f(p, 'line1').inputValue()} ${o}`)
    await p.keyboard.press('Backspace'); await p.keyboard.type('av', { delay: 50 }); await settle(p, 1300); await p.getByRole('option').first().click()
    // while the rest is on its way: the apartment is written by hand
    await f(p, 'line2').click(); await p.keyboard.type('Flat 7', { delay: 40 }); await settle(p, 1500); const v = await p.v(); ok(`${how}: the rest is filled in, the apartment stays`, v.line1 === 'Rustaveli Ave 1' && v.line2 === 'Flat 7' && v.city === 'Tbilisi' && v.postalCode === '0108', JSON.stringify(v))
    const sent = await p.evaluate(() => Object.fromEntries(new FormData(document.forms[0]))); ok(`${how}: the form has the same`, sent['a.city'] === 'Tbilisi' && sent['a.line2'] === 'Flat 7' && /GE|Georgia/.test(sent['a.country']), JSON.stringify(sent))
    await f(p, 'city').fill(''); await p.keyboard.type('Batumi'); await settle(p, 500)
    // the one country comes later, while one writes, and goes again
    await p.evaluate(() => window.countries(['US'])); await p.keyboard.type('!'); await settle(p, 700); const s2 = await p.evaluate(() => Object.fromEntries(new FormData(document.forms[0]))); console.log(how, 'only US:', JSON.stringify([await p.v(), s2]), p.errs.length); ok(`${how}: the shop's one country is sent`, s2['a.country'] === 'US' && await f(p, 'city').inputValue() === 'Batumi!')
    await p.evaluate(() => window.countries(['US', 'GE'])); await settle(p, 500); console.log(how, 'two:', JSON.stringify(await p.evaluate(() => Object.fromEntries(new FormData(document.forms[0])))), await f(p, 'country').inputValue())
    await p.evaluate(() => window.wait()); await settle(p, 200); await p.evaluate(() => window.come()); await settle(p, 400); ok(`${how}: whole after Suspense`, await f(p, 'line2').inputValue() === 'Flat 7'); await p.done()
    const q = await go(`Address&how=${how}`); await f(q, 'line1').click(); await q.keyboard.type('rustav', { delay: 40 }); await settle(q, 1300); await q.getByRole('option').first().click(); await q.evaluate(() => window.leave(false)); await settle(q, 900); ok(`${how}: gone while it fills: quiet`, !q.errs.length); await q.done()
  }
}
