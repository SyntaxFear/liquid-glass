module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('lens', async () => { await to(/Magnify Two/); await K('Enter', 'ArrowDown', 'ArrowDown') })
    await st('look', async () => { await to(/Look at Two/); await K('Enter') }, 2200)
    await st('chart', async () => { await to(/^DIV Prices/); await K('End', 'ArrowLeft') })
    await st('esc', () => K('Escape'))
    await st('bid typed', async () => { await to(/INPUT Your bid|bid/i); await K('Control+a'); await T('555'); await K('Enter') }, 600)
    await st('bid', async () => { await to(/^BUTTON Bid/); await K('Enter') }, 1300)
    await st('paper space', async () => { await to(/Provenance/); await K('Space') }, 1100)
    await st('arrows', async () => { await K('ArrowRight'); await p.waitForTimeout(500); await K('ArrowLeft'); await p.waitForTimeout(500); await K('ArrowLeft') }, 900)
    await st('space shuts', () => K('Space'))
    await st('buy', async () => { await to(/Buy at once/, true); await K('Enter') })
    await st('address', async () => { await to(/Street/); await T('market'); await p.waitForTimeout(1100) })
    await st('retry by key', async () => { await to(/Retry/); await K('Enter') }, 1200)
    await st('choose', async () => { await K('ArrowDown', 'Enter') }, 1300)
    await st('esc', () => K('Escape'))
    await st('open again', () => K('Enter'))
  }
  if (PART === 'b') {
    await st('sell', async () => { await to(/^A Sell/); await K('Enter') })
    await st('period', async () => { await to(/Monthly/); await K('ArrowRight') })
    await st('period space', () => K('Space'))
    await st('choose drawer', async () => { await to(/Choose Drawer/); await K('Enter') })
    await st('email', async () => { await K('Enter') }, 1600)
    await st('later', null, 2500)
    await st('album', async () => { await to(/Choose Album/); await K('Enter') }, 1800)
    await st('later', null, 2500)
    await st('mine', async () => { await to(/^A Mine/, true); await K('Enter') })
    await st('row menu', async () => { await to(/More You/); await K('Enter') })
    await st('read', async () => { await K('Enter') })
    await st('clear', async () => { await to(/^BUTTON Clear @/, true); await K('Enter') })
  }
}
