module.exports = async ({ open, ok, settle }) => {
  for (const how of ['own', 'kept', 'late', 'refuse']) {
    const p = await open('mask/Send&how=' + how, { nogl: true }), I = p.getByLabel('Gift code')
    const see = () => p.evaluate(() => ({ sent: sent, told, v: document.querySelector('[name=code]').value, t: document.querySelector('form input').value, msg: document.querySelector('form input').validationMessage, err: document.querySelector('form').innerText.includes('Not whole') }))
    await I.click(); await p.keyboard.type('2580', { delay: 20 }); await settle(p, 600); let s = await see()
    ok(how + ': whole, and sent by its handler', s.sent.join() === '2580' && s.told === 4 && s.v === '2580' && !s.msg && !s.err, JSON.stringify(s))
    if (how === 'refuse') { await p.keyboard.press('Backspace'); await p.keyboard.type('9'); await settle(p, 600); s = await see(); ok('refused: the text, the value and the message are the old ones', s.t === '25-8' && s.v === '258' && !!s.msg, JSON.stringify(s)) }
    await p.done()
  }
}
