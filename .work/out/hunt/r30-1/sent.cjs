const kinds = (process.env.KIND ?? 'poll,pollmany,transfer,card,drawing').split(','), hows = (process.env.HOW ?? 'submit,later').split(',')
module.exports = async ({ open, ok, settle }) => {
  for (const kind of kinds) for (const how of hows) for (const mine of ['', '&mine=1']) {
    const p = await open('cb/Sent', { in: `Page&kind=${kind}&how=${how}${mine}`, nogl: true, wait: 500 }), k = `${kind} ${how} ${mine ? 'page keeps' : 'own'}: `
    try {
      if (/poll/.test(kind)) await p.locator('[data-poll-answer]').nth(1).click()
      if (kind === 'transfer') { await p.getByRole('option', { name: 'Tea' }).dblclick() }
      if (kind === 'card') { await p.getByLabel('Card number').click(); await p.keyboard.type('42424242424242421234123', { delay: 15 }) }
      if (kind === 'drawing') { const r = await p.getByRole('application').boundingBox(); await p.mouse.move(r.x + 50, r.y + 50); await p.mouse.down(); await p.mouse.move(r.x + 200, r.y + 90, { steps: 5 }); await p.mouse.up() }
      await settle(p, 500)
      const log = await p.evaluate(() => window.log), sent = log.filter((l) => l[0] === 'sent')
      const want = { poll: 'part=park', pollmany: 'part=park', transfer: 'part=Tea', card: 'part-number=4242424242424242&part-expiry=12/34&part-cvc=123', drawing: 'part=data:' }[kind]
      if (how === 'submit' || how === 'later') ok(k + 'sent once and whole', sent.length === 1 && sent[0][1].startsWith(want), JSON.stringify(log.slice(-5)).slice(0, 700))
      else console.log(k, JSON.stringify(log).slice(0, 600))
    } catch (e) { ok(k + 'ran', false, e.message.slice(0, 300)) }
    await p.done()
  }
}
