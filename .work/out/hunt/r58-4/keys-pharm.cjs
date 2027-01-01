module.exports = async ({ p, st, K, T, to, PART }) => {
  await to(/Key card/); await K('Enter'); await p.waitForTimeout(1300)
  if (PART === 'a') {
    await st('start', async () => { await to(/Start the camera/); await K('Enter') }, 2500)
    await st('month', async () => { await to(/Good until/); await K('Enter'); await p.waitForTimeout(500); await K('PageDown', 'End', 'Enter') }, 900)
    await st('how many, enter', async () => { await K('Tab'); await p.waitForTimeout(100); await K('ArrowUp', 'ArrowUp', 'Enter') }, 1600)
    await st('many', async () => { await to(/^BUTTON  @/, true); await K('Space'); await to(/Scan again|Start the/, true); await K('Enter') }, 5500)
    await st('stop', () => K('Enter'), 900)
    await st('open item', async () => { await to(/Eye drops|Plasters/); await K('Enter') }, 900)
    await st('month clear', async () => { await K('Enter'); await p.waitForTimeout(500); await K('a', 'Enter') }, 900)
    await st('lot', async () => { await K('Tab'); await T('lot-xy'); await K('Backspace', 'Backspace'); await T('z9') })
    await st('esc', () => K('Escape'), 900)
  }
  if (PART === 'b') {
    await st('tab right', async () => { await to(/^BUTTON In/); await K('ArrowRight') })
    await st('tell', async () => { await to(/Tell her/); await K('Enter') }, 900)
    await st('along: mail is off', () => K('ArrowRight'))
    await st('copy', async () => { await to(/Copy the/); await K('Enter') }, 700)
    await st('esc', () => K('Escape'), 900)
    await st('log', async () => { await to(/^BUTTON Out/); await K('ArrowRight'); await to(/Load more/); await K('Enter') }, 1500)
    await st('new', async () => { await to(/new/, true); await K('Enter') }, 800)
    await st('else', async () => { await to(/^BUTTON Log/); await K('End'); await to(/^DIV Other/); await K('0', '+', '+') }, 900)
    await st('places', async () => { await K('Tab', 'Enter') }, 1000)
    await st('card, arrow, esc', () => K('ArrowRight', 'Enter', 'Escape'), 900)
  }
}
