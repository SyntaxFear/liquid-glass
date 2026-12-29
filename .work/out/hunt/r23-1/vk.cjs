module.exports = async ({ open, ok, settle }) => {
  const say = (n, v) => console.log('  ', n, JSON.stringify(v))
  let p = await open('vk/All', { nogl: true, quiet: true, height: 1000 }); p.setDefaultTimeout(3000)
  const key = (v) => p.locator(`[data-glass-key="${v}"]`).click()
  for (const k of ['GlassMaskedInput','GlassInput']) {
    const out = []
    for (const by of ['real', 'screen']) try {
      await p.evaluate((k) => { window[k] = []; window.sent = []; 0 }, k).catch(() => {}); await p.evaluate(() => window.kind('GlassInput')); await settle(p, 100); await p.evaluate((k) => { window.kind(k) }, k); await settle(p, 250)
      const f = p.locator('#f').locator('input:not([type=hidden]):not([aria-hidden=true]),textarea,[contenteditable=true],[role=spinbutton]').first(); if (k === 'GlassEditableText') await p.locator('#f button, #f [tabindex]').first().click().catch(() => {}); else await f.click(); await settle(p, 200)
      const letters = /Country|Tags|Prompt|Rich|Text|Code|Search|Address/.test(k) && k !== 'GlassTextarea'; const keys = letters ? ['f', 'r', 'a', 'Backspace', 'a', 'Enter'] : ['1', '2', '0', '5', 'Backspace', '7']
      if (by === 'screen') { if (!letters) await key('to:signs').catch(() => {}); for (const x of keys) await key(x); await key('to:letters').catch(() => {}) } else for (const x of keys) await p.keyboard.press(x)
      await settle(p, 350); out.push(await p.evaluate((k) => JSON.stringify([window[k]?.at(-1), window.sent, [...document.querySelectorAll('#f input:not([type=hidden]),#f textarea,#f [contenteditable=true],#f [role=spinbutton]')].map((e) => e.value ?? e.innerText)]), k)); await p.keyboard.press('Escape')
    } catch (e) { out.push('ERR ' + e.message.slice(0, 140)) }
    console.log('  ', out[0] === out[1] ? 'same' : 'DIFF', k, out[0], out[0] === out[1] ? '' : out[1])
  }
  await p.done()
  p = await open('vk/Kinds', { nogl: true }); for (const [id, ks] of [['email', 'ab@c.d'], ['tel', 'abc'], ['max', 'abcde'], ['url', 'a.b'], ['ta', 'ab']]) { await p.click('#' + id); for (const c of ks) await p.locator(`[data-glass-key="${c}"]`).click(); say(id, await p.inputValue('#' + id)) } await p.click('#num'); await p.locator('[data-glass-key="to:signs"]').click(); for (const c of '-1.5') await p.locator(`[data-glass-key="${c}"]`).last().click(); say('num', await p.inputValue('#num')); await p.locator('[data-glass-key=Backspace]').click(); await p.locator('[data-glass-key=Backspace]').click(); say('num', await p.inputValue('#num')); await p.locator('[data-glass-key=Enter]').click(); say('sent', await p.evaluate(() => window.sent)); await p.done()
}
