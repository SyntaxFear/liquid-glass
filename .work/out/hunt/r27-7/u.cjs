module.exports = async ({ open, settle }) => {
  const p = await open('u/All', { nogl: true })
  for (const id of ['plain', 'ctl', 'mask', 'maskc', 'tel', 'card']) {
    const f = p.locator('#' + id), v = () => f.inputValue(), out = []
    const step = async (k) => { await p.keyboard.press(k); await settle(p, 60); out.push(k.replace('Control+', '^') + ' ' + (await v())) }
    await f.click(); await p.keyboard.type('123456789', { delay: 15 }); out.push(await v()); for (const k of ['Control+a', 'Backspace', 'Control+z', 'Control+z', 'Control+z']) await step(k)
    await f.fill(''); await p.keyboard.type('123456789', { delay: 15 }); out.push('// ' + (await v())); for (const k of ['Backspace', 'Backspace', 'Control+z', 'Control+z']) await step(k)
    console.log(id, out.join(' | '))
  }
  await p.done()
}
