module.exports = async ({ p, st, K, T, to, PART }) => {
  const lit = () => p.evaluate(() => [...document.querySelectorAll('[role=dialog] [aria-current]')].map((e) => e.innerText).join('|')).then((s) => console.log('   lit:', s))
  await p.waitForTimeout(800)
  if (PART === 'a') {
    await st('like', async () => { await to(/Like The mill/); await K('Space') })
    await st('like fails', async () => { await to(/Like A ferry/); await K('Enter') }, 1300)
    await st('sleeve turned', async () => { await to(/Turn the sleeve/); await K('Enter') }, 1100)
    await st('unlike on back', async () => { await to(/Like Lullabies/); await K('Space') })
    await st('turn back', async () => { await to(/Turn the sleeve/, true); await K('Space') }, 1100)
    await st('tab on: not the hidden side', () => K('Tab'))
    await st('unfold', async () => { await to(/^BUTTON More/, true); await K('Enter') })
    await st('listen', async () => { await to(/Listen/, true); await K('Enter') }, 1200)
    await st('lyrics', () => to(/Turn, old/)); await lit()
    await st('down down enter', () => K('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter'), 900); await lit()
    await st('end, tab', () => K('End', 'Tab')); await st('back tab', () => K('Shift+Tab')); await lit()
    await st('papers', async () => { await to(/Words/, true); await K('ArrowRight') })
    await st('search', async () => { await to(/Find in/); await T('spring') })
    await st('search harb', async () => { await p.keyboard.press('Control+A'); await T('val'); await K('ArrowDown', 'ArrowDown') })
    await st('copy row', async () => { await K('Control+c') })
    await st('esc in search', async () => { await to(/Find in/, true); await K('Escape') })
    await st('esc closes', () => K('Escape'), 1000)
  }
}
