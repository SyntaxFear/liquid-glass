module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('card button', async () => { await to(/Show the answer/); await K('Enter') }, 1100)
    await st('herons', async () => { await to(/^BUTTON Herons/); await K('Enter') })
    await st('turn back from inside', async () => { await to(/Show the answer/, true); await K('Space') }, 1100)
    await st('tab skips back', () => K('Tab'))
    await st('menu by enter', () => K('Enter'))
    await st('arrow, n', () => K('ArrowRight', 'ArrowRight', 'ArrowRight'))
    await st('disabled enter', () => K('Enter'))
    await st('n enter', () => K('n', 'Enter'), 1200)
    await st('up opens at last', () => K('ArrowUp'))
    await st('tab closes', () => K('Tab'))
    await st('pause', async () => { await to(/Run the show/, true); await K('Enter', 'p', 'Enter') }, 1000)
    await st('go on', () => K('Enter'))
    await st('hall', async () => { await to(/Stage/); await K('ArrowRight') }, 1100)
    await st('vote', async () => { await to(/^BUTTON  @/, true); await to(/^BUTTON  @396/, true); await K('ArrowDown', 'Space') }, 1100)
  }
  if (PART === 'b') {
    await st('teams', async () => { await to(/Stage/); await K('End') }, 900)
    await st('more', async () => { await to(/More/, true); await K('Enter') })
    await st('remove kolkata', () => K('Enter'), 1100)
    await st('more, remove again', async () => { await K('Enter'); await p.waitForTimeout(500); await K('Enter') }, 1100)
    await st('undo in toast', async () => { await to(/Undo/, true); await K('Enter') }, 1100)
    await st('add', async () => { await to(/^BUTTON Add/); await K('Enter') })
    await st('choose', async () => { await K('Enter'); await p.waitForTimeout(600); await T('york'); await K('Enter') })
    await st('add it', async () => { await to(/^BUTTON Add/); await K('Enter') }, 1500)
    await st('semi', async () => { await to(/Time of/, true); await K('Enter'); await p.waitForTimeout(500); await K('ArrowDown', 'Enter') }, 1000)
  }
}
