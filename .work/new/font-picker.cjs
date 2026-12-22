// Font Picker: a name is seen in its own font, in the list and in the field, and a font is fetched once somebody looks at it.
module.exports = async ({ open, ok, settle }) => {
  const at = (p, name = '') => p.locator(`input[role=combobox]${name && `[aria-label="${name}"]`}`)
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option]')].map((r) => r.querySelector('.truncate').textContent))
  const faces = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option] .truncate')].map((r) => getComputedStyle(r).fontFamily.split(',')[0].replaceAll('"', '')))
  const heads = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=group]')].map((g) => document.getElementById(g.getAttribute('aria-labelledby'))?.textContent))
  const lit = (p) => p.evaluate(() => document.querySelector('[data-glass-popup] [data-highlighted] .truncate')?.textContent ?? '')
  const said = (p, n = 'said') => p.evaluate((n) => JSON.stringify(window[n] ?? []), n)
  const face = (p, name) => at(p, name).evaluate((e) => getComputedStyle(e).fontFamily.split(',')[0].replaceAll('"', ''))
  const shut = (p) => p.evaluate(() => !document.querySelector('[data-glass-popup][data-open]'))
  const nogl = true

  const parts = [
    async (p) => {
      p = await open('font-picker/Basic', { nogl }); const plain = await face(p)
      await at(p).click(); await settle(p, 500); let r = await rows(p)
      ok('without fonts of yours: the common ones, by kind', r[0] === 'System' && r.includes('Georgia') && (await heads(p)).join() === 'Sans serif,Serif,Monospace', (await heads(p)).join())
      const f = await faces(p); ok('each in itself, a generic one without quotes', f[0] === 'system-ui' && f[r.indexOf('Georgia')] === 'Georgia' && f[r.indexOf('Times New Roman')] === 'Times New Roman', f.join())
      ok('rows of 40', await p.evaluate(() => [...document.querySelectorAll('[role=option]')].every((e) => Math.abs(e.getBoundingClientRect().height - 40) < 1)))
      await at(p).fill('mono'); await settle(p, 150); r = await rows(p); ok('a kind finds all of it, a name first', r.join() === 'System Mono,Courier New', r.join())
      await at(p).fill('serif'); await settle(p, 150); r = await rows(p); ok('“serif” is not sans serif', r.join() === 'Georgia,Palatino,Times New Roman', r.join())
      await at(p).fill('timesnew'); await settle(p, 100); ok('without its spaces', (await rows(p)).join() === 'Times New Roman', (await rows(p)).join())
      await at(p).fill('ge'); await settle(p, 100); ok('typing is in the page’s font', (await face(p)) === plain, await face(p)); await p.keyboard.press('Enter'); await settle(p, 400)
      ok('chosen: the field in it', (await said(p)) === '["Georgia"]' && (await face(p)) === 'Georgia' && (await shut(p)), await face(p))
      await at(p).fill('tim'); await settle(p, 100); ok('typed over it: the page’s again', (await face(p)) === plain); await p.keyboard.press('Escape'); await settle(p, 400); ok('Escape: back, and in its font', (await at(p).inputValue()) === 'Georgia' && (await face(p)) === 'Georgia')
      await p.getByRole('button', { name: 'Clear' }).click(); await settle(p, 400); ok('cleared: null, the page’s font', (await said(p)) === '["Georgia",null]' && (await face(p)) === plain)
      await at(p).fill('zzz'); await settle(p, 100); ok('nothing found is said', await p.getByText('No font found').isVisible()); await p.done()
      p = await open('font-picker/Ours', { nogl }); ok('begins in its font', (await face(p)) === 'DejaVu Serif'); await at(p).click(); await settle(p, 400); r = await rows(p)
      ok('those of one kind together, the first come first', r.join() === 'Inter,Loma,DejaVu Serif,JetBrains Mono,Printer' && (await heads(p)).join() === 'Sans serif,Serif,Monospace', r.join())
      await at(p).fill('inter'); await settle(p, 150); ok('a name that begins so before one that has it inside', (await rows(p)).join() === 'Inter,Printer', (await rows(p)).join()); await at(p).fill('loma'); await p.keyboard.press('Tab'); await settle(p, 300); ok('a whole name, then Tab', (await said(p)) === '["Loma"]'); await p.done()
      p = await open('font-picker/Suggested', { nogl }); await at(p).click(); await settle(p, 400); ok('suggested first, the others under their kinds', (await rows(p)).join() === 'Loma,Printer,Inter,DejaVu Serif,JetBrains Mono' && (await heads(p)).join() === 'In this document,Sans serif,Serif,Monospace', `${await rows(p)}; ${await heads(p)}`)
      await at(p).fill('in this'); await settle(p, 100); ok('its heading finds none', (await rows(p)).length === 0); await p.done()
      p = await open('font-picker/Empty', { nogl }); await at(p).click(); await settle(p, 400); ok('none at all: your words', await p.getByText('None to choose').isVisible()); await p.done()
    },
    async (p) => {
      p = await open('font-picker/Many', { nogl }); ok('the one that is held is fetched at once', (await said(p, 'asked')) === '["Font 400"]', await said(p, 'asked'))
      await at(p).click(); await settle(p, 700); let a = JSON.parse(await said(p, 'asked')); ok('open: those in sight and near, no others', a.length > 6 && a.length < 25 && !a.includes('Font 1'), a.length)
      await p.evaluate(() => (document.querySelector('[role=listbox]').scrollTop = 0)); await settle(p, 400); a = JSON.parse(await said(p, 'asked')); ok('scrolled: the ones that come', a.includes('Font 1') && a.includes('Font 9') && !a.includes('Font 200'), a.length)
      await p.keyboard.press('Escape'); await settle(p, 300); await p.keyboard.press('ArrowDown'); await settle(p, 600); a = JSON.parse(await said(p, 'asked')); ok('each once, however often it is seen', new Set(a).size === a.length)
      await at(p).fill('font 555'); await settle(p, 400); ok('found by typing: fetched', JSON.parse(await said(p, 'asked')).includes('Font 555')); await p.done()
      p = await open('font-picker/Failing', { nogl }); await at(p).click(); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 400); await p.keyboard.press('ArrowDown'); await settle(p, 500); await p.keyboard.press('Escape'); await settle(p, 300); await p.keyboard.press('ArrowDown'); await settle(p, 500)
      ok('what fails is asked for again, once it is seen again', JSON.parse(await said(p, 'asked')).sort().join() === 'Font 1,Font 2,Font 2,Font 3,Font 3', await said(p, 'asked')); await p.done()
      p = await open('font-picker/Changing', { nogl }); await at(p).click(); await settle(p, 400); await p.evaluate(() => window.only(['DejaVu Serif', 'Inter'])); await settle(p, 400); ok('other fonts while it is open', (await rows(p)).join() === 'DejaVu Serif,Inter' && JSON.parse(await said(p, 'asked')).includes('DejaVu Serif'), await said(p, 'asked')); await p.evaluate(() => window.only([])); await settle(p, 300); ok('its own gone: it is still held', (await at(p).inputValue()) === 'Inter' && (await said(p)) === '[]'); await p.done()
    },
    async (p) => {
      p = await open('font-picker/Odd', { nogl }); ok('a name with quotes', (await at(p, 'Twice').evaluate((e) => e.style.fontFamily)).startsWith('"D\'Oh \\"Q\\""'), await at(p, 'Twice').evaluate((e) => e.style.fontFamily)); ok('css of your own', (await at(p, 'Css').inputValue()) === 'Our brand' && (await at(p, 'Css').evaluate((e) => e.style.fontFamily)).startsWith('var(--brand)'))
      ok('one that is not in the list: its name', (await at(p, 'Unknown').inputValue()) === 'Futura'); ok('an empty text is none', (await at(p, 'Nothing').inputValue()) === '')
      await at(p, 'Twice').click(); await settle(p, 400); ok('the same one twice is there once', (await rows(p)).length === 2); await p.keyboard.press('Escape'); await settle(p, 300)
      await at(p, 'Css').click(); await settle(p, 400); ok('symbols are named in the page’s font', await p.evaluate(() => !document.querySelectorAll('[data-open] [role=option] .truncate')[1].style.fontFamily)); await p.done()
      p = await open('font-picker/Refusing', { nogl }); await at(p).fill('loma'); await p.keyboard.press('Enter'); await settle(p, 500); ok('refused: Inter stays, and in Inter', (await at(p).inputValue()) === 'Inter' && (await face(p)) === 'Inter' && (await said(p)) === '["Loma"]'); await p.done()
      p = await open('font-picker/Late', { nogl }); await at(p).fill('loma'); await p.keyboard.press('Enter'); await settle(p, 500); ok('80 ms late: Loma', (await at(p).inputValue()) === 'Loma' && (await face(p)) === 'Loma'); await p.done()
      p = await open('font-picker/InForm', { nogl }); const save = p.getByRole('button', { name: 'Save' }); await save.click(); await settle(p, 300); ok('required: not sent, and said', (await said(p, 'sent')) === '[]' && (await p.getByText('Choose one.').count()) > 0)
      await at(p).fill('loma'); await p.keyboard.press('Enter'); await settle(p, 300); await save.click(); await settle(p, 200); ok('sent once, as its family', (await said(p, 'sent')) === '[[["font","Loma"]]]', await said(p, 'sent'))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 300); ok('reset: empty', (await at(p).inputValue()) === '' && (await face(p)) !== 'Loma'); await p.evaluate(() => window.off(true)); await settle(p, 200); ok('off by the fieldset', await at(p).isDisabled()); await p.done()
      p = await open('font-picker/Basic', { nogl, touch: true, width: 390 }); await at(p).tap(); await settle(p, 500); await p.getByRole('option', { name: 'Arial' }).tap(); await settle(p, 500); ok('a finger', (await at(p).inputValue()) === 'Arial'); await p.done()
      p = await open('font-picker/Basic', { nogl, in: 'Dialog' }); await at(p).click(); await settle(p, 400); await p.keyboard.press('Escape'); await settle(p, 400); ok('in a dialog the first Escape shuts the list alone', (await shut(p)) && await p.getByRole('dialog').isVisible()); await p.done()
      p = await open('font-picker/Many', { wait: 1800 }); const ms = await p.evaluate(async () => { const t = performance.now(), i = document.querySelector('input[role=combobox]'); i.focus(); i.click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); return Math.round(performance.now() - t) }); console.log('600 fonts, with glass, open in', ms, 'ms'); await p.done()
    },
  ]
  await Promise.all([0, 1].map(async () => { for (let f; (f = parts.shift()); ) await f() }))
}
