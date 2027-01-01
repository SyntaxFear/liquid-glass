module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('tab first', () => K('Tab'))
    await st('choose', async () => { await to(/Choose/); await K('Enter') })
    await st('weather, save', async () => { await to(/BUTTON Weather/).catch(() => {}); await K('Space'); await to(/Save/); await K('Enter') }, 1500)
    await st('table', () => to(/^TR/))
    await st('right opens', () => K('ArrowRight'), 1200)
    await st('right in, down, space', async () => { await K('ArrowRight', 'ArrowDown', 'Space') })
    await st('left left', () => K('ArrowLeft', 'ArrowLeft'))
    await st('letter c, enter fails', () => K('c', 'Enter'), 1400)
    await st('enter again', () => K('Enter'), 1300)
    await st('home, space all, ask', async () => { await K('Home', 'Space'); await to(/Ask/, true); await K('Enter') })
    await st('send', async () => { await to(/Send/); await K('Enter') })
    await st('month', async () => { await to(/Month/, true); await K('Enter'); await p.waitForTimeout(500); await K('ArrowDown', 'Enter') }, 1700)
    await st('cookies', async () => { await to(/Cookies/); await K('Enter') })
    await st('escape', () => K('Escape'))
  }
  if (PART === 'b') {
    await st('reject', async () => { await to(/Only/); await K('Enter') })
    await st('moving', async () => { await to(/Moving/); await K('Enter') })
    await st('name', async () => { await to(/Your name/); await T('Lena'); await K('Enter') }, 1000)
    await st('street', async () => { await T('mar') }, 1100)
    await st('down enter', () => K('ArrowDown', 'ArrowDown', 'Enter'), 1100)
    await st('enter sends', () => K('Enter'), 1300)
    await st('there', null, 1700)
    await st('change it', async () => { await to(/Change it/); await K('Enter') })
    await st('service fails', async () => { await to(/Street/); await p.keyboard.press('Control+A'); await T('err') }, 1200)
    await st('esc, country', async () => { await K('Escape'); await to(/Country/, true); await p.keyboard.press('Control+A'); await T('uni') })
    await st('pick us', async () => { await K('ArrowDown'); await K('Enter') })
    await st('tabs on', () => to(/State|ZIP|City/))
  }
  if (PART === 'c') {
    await st('accept', async () => { await to(/Accept/); await K('Enter') })
    await st('projects', async () => { await to(/Projects/); await K('Enter') })
    await st('poll', async () => { await to(/^BUTTON  @/); await K('ArrowDown', 'Space') }, 1200)
    await st('again', async () => { await K('Space') }, 1200)
    await st('other', async () => { await K('ArrowUp', 'Space') }, 1200)
    await st('days', async () => { await K('Tab', 'Space', 'ArrowDown', 'Space') }, 1200)
    await st('apps', async () => { await to(/Apps/, true); await K('Enter') })
    await st('right right down', () => K('ArrowRight', 'ArrowDown', 'Enter'))
    await st('left enter', () => K('ArrowUp', 'Enter'), 1200)
    await st('back, esc', async () => { await K('Enter'); await p.waitForTimeout(700); await K('End', 'Escape') })
  }
}
