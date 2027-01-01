module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('check in', async () => { await to(/^BUTTON Check in/); await K('Enter') })
    await st('enter empty', async () => { await K('Enter') })
    await st('name, country by code', async () => { await T('Nino'); await to(/INPUT Country/); await T('uk') })
    await st('enter', () => K('Enter'))
    await st('clear by Escape?', async () => { await K('ArrowDown'); await K('ArrowDown', 'Escape') })
    await st('send', async () => { await to(/^BUTTON Check in/); await K('Enter') }, 1500)
    await st('swedish', async () => { await K('Control+a'); await T('swed'); await K('Enter') })
    await st('again', async () => { await K('Enter') }, 1800)
    await st('invoice', async () => { await to(/Invoice of Nino/); await K('Space') }, 1900)
    await st('again', async () => { await K('Space') }, 600)
    await st('stop by Enter', async () => { await K('Enter') })
  }
  if (PART === 'b') {
    await st('works', async () => { await to(/^BUTTON Works/); await K('Enter') }, 1100)
    await st('chart', async () => { await to(/^DIV Works/); await K('ArrowDown', 'ArrowDown') })
    await st('lift, move', async () => { await K('Space', 'ArrowRight', 'ArrowRight') })
    await st('let go', () => K('Space'), 1000)
    await st('undo F6', async () => { await K('F6'); await to(/Undo/); await K('Enter') }, 1200)
    await st('stopwatch', async () => { await to(/^BUTTON Start/, true); await K('Enter') }, 2200)
    await st('stop', () => K('Enter'))
    await st('reset', async () => { await to(/Reset/, true); await K('Enter') })
    await st('crew', async () => { await to(/^BUTTON Crew/, true); await K('Enter') }, 1000)
    await st('tree', async () => { await to(/^DIV Ana/); await K('ArrowDown', 'ArrowDown', 'Enter') }, 1300)
    await st('to paths', async () => { await to(/House/); await K('ArrowRight') }, 1200)
    await st('fold lena', async () => { await to(/^DIV Mateo/, true); await K('Home', 'ArrowDown', 'ArrowLeft') }, 1000)
    await st('end', async () => { await K('End') })
    await st('type o', async () => { await T('om'); await K('ArrowLeft') }, 900)
  }
  if (PART === 'c') {
    await st('menu', async () => { await to(/Ana Beridze/); await K('ArrowDown') })
    await st('letter l, twice', async () => { await T('l'); await p.waitForTimeout(900); await T('l') })
    await st('lena', async () => { await K('Enter') }, 1400)
    await st('open', async () => { await to(/Slide/); await K('End') }, 1000)
    await st('code', () => T('0000'), 1400)
    await st('code', () => T('0000'), 1700)
    await st('menu again', () => K('Enter'))
    await st('lock', async () => { await K('ArrowDown', 'Home', 'Enter') }, 1300)
    await st('tab round', async () => { await K('Tab'); await K('Tab') })
    await st('tab round', async () => { await K('Tab') })
  }
}
