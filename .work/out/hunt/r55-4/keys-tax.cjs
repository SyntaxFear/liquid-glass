module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('from by letter', async () => { await to(/Worked from/); await K('ArrowDown'); await p.waitForTimeout(600); await K('PageUp', 'm'); await K('Enter') })
    await st('to', async () => { await to(/BUTTON To/); await K('Space'); await p.waitForTimeout(600); await K('ArrowLeft', 'ArrowLeft', 'Enter') })
    await st('from after to', async () => { await to(/Worked from/, true); await K('Enter'); await p.waitForTimeout(600); await K('End', 'Enter') })
    await st('from dec 26', async () => { await K('Enter'); await p.waitForTimeout(600); await K('PageDown', 'PageDown', 'd', 'Enter') })
    await st('street', async () => { await to(/Street/); await T('Ring 4'); await to(/Postal/); await T('80331'); await K('Tab'); await T('Bonn'); await K('Enter') }, 1300)
    await st('to repaired', async () => { await K('Enter'); await p.waitForTimeout(600); await K('End', 'Enter'); await p.waitForTimeout(600) })
    await st('rules', async () => { await to(/The rules/); await K('Enter') })
    await st('read', async () => { await K('End') })
    await st('esc', () => K('Escape'))
    await st('sent', async () => { await to(/BUTTON Next/); await K('Enter') }, 1400)
    await st('sent2', async () => { await to(/BUTTON Next/); await K('Enter') }, 1400)
  }
  if (PART === 'b') {
    await st('sankey', async () => { await to(/^A Result/); await K('Enter'); await to(/Where it goes/); await K('ArrowRight', 'ArrowRight', 'ArrowRight') })
    await st('year', async () => { await to(/2026|2025/, true); await K('ArrowLeft') }, 1400)
    await st('advice', async () => { await to(/Ask an adviser/); await K('Enter') }, 1700)
    await st('day', async () => { await to(/January 11/); await K('ArrowRight', 'Enter') })
    await st('time', async () => { await K('Tab'); await K('ArrowDown', 'Enter') })
    await st('send', async () => { await to(/BUTTON Book/); await K('Enter') }, 1400)
    await st('next month', async () => { await to(/BUTTON Next/, true); await K('Enter', 'Enter') }, 1900)
    await st('march day', async () => { await to(/March/); await K('Enter') })
    await st('march 12, time', async () => { await to(/^TD/, false).catch(() => {}); await K('ArrowRight', 'Enter', 'Tab', 'Enter') })
    await st('send', async () => { await to(/BUTTON Book/); await K('Enter') }, 1500)
    await st('call', async () => { await to(/Call now/, true); await K('Enter'); await p.waitForTimeout(700); await K('ArrowRight', 'Enter') }, 1700)
    await st('captions', async () => { await K('ArrowRight', 'ArrowRight', 'Enter') })
    await st('esc', () => K('Escape'))
  }
}
