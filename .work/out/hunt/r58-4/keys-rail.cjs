module.exports = async ({ p, st, K, T, to, PART }) => {
  const down = async (k, ms) => { await p.keyboard.down(k); await p.waitForTimeout(ms); await p.keyboard.up(k) }
  if (PART === 'a') {
    await st('points B', async () => { await to(/Yard points/); await K('Enter') })
    await st('turn', async () => { await K('Space') })
    await st('whistle in card', () => K('w'))
    await st('esc', () => K('Escape'))
    await st('faster', async () => { await to(/Throttle/); await down('ArrowUp', 700) })
    await st('across does nothing', () => down('ArrowRight', 300))
    await st('half down', async () => { await p.keyboard.down('Shift'); await down('ArrowDown', 500); await p.keyboard.up('Shift') })
    await st('stop', async () => { await K('Tab', 'Enter') })
    await st('clock off', async () => { await to(/64x28/); await K('Space') })
  }
  if (PART === 'b') {
    await st('plan', async () => { await to(/^BUTTON (Layout|Plan)/); await K('ArrowRight') })
    await st('edit', async () => { await to(/^TEXTAREA/); await K('Control+End', 'Enter'); await T('at 09:00 stop "Up'); await K('Control+/') })
    await st('move up', () => K('Alt+ArrowUp', 'Alt+ArrowUp'))
    await st('tab in, out', () => K('Tab', 'Tab', 'Shift+Tab'))
    await st('leave', () => K('Escape', 'Tab'))
    await st('use', async () => { await to(/Use it/); await K('Enter') }, 1500)
    await st('reset', async () => { await to(/Back to/, true); await K('Enter') })
  }
  if (PART === 'c') {
    await st('fleet', async () => { await to(/^BUTTON (Layout|Plan)/); await K('ArrowRight', 'ArrowRight') })
    await st('add, enter early', async () => { await to(/Add a/); await K('Enter'); await p.waitForTimeout(700); await K('Enter') })
    await st('scan', async () => { await to(/Scan it/); await K('Enter') }, 3500)
    await st('name', async () => { await to(/^INPUT Name/); await T('Night Bird'); await K('Enter') }, 1700)
    await st('keys', async () => { await to(/^BUTTON (Fleet)/, true); await K('ArrowRight') })
    await st('record', async () => { await to(/^BUTTON Whistle/); await K('Enter'); await p.waitForTimeout(200); await K('Alt+k') })
    await st('empty by key', async () => { await K('Enter'); await p.waitForTimeout(200); await K('Backspace') })
    await st('space again', async () => { await K('Space'); await p.waitForTimeout(200); await K('b'); await p.waitForTimeout(300); await K('b') })
    await st('tab from hearing', async () => { await K('Enter'); await p.waitForTimeout(200); await K('Tab'); await p.waitForTimeout(200); await K('b') })
  }
}
