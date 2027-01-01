module.exports = async ({ p, st, K, T, to, PART }) => {
  if (PART === 'a') {
    await st('point', async () => { await p.waitForTimeout(700); await to(/^BUTTON Eagle/); await K('Enter') })
    await st('tab tab past', () => K('Tab', 'Tab', 'Tab'))
    await st('esc', () => K('Escape'))
    await st('next by tab, space', () => K('Tab', 'Space'))
    await st('meet', async () => { await to(/Meet here/); await K('Enter') }, 1100)
    await st('along, kari', () => K('ArrowRight', 'Enter'), 1300)
    await st('retry, then esc while busy', async () => { await K('Enter'); await p.waitForTimeout(200); await K('Escape') }, 1300)
    await st('copy', async () => { await to(/Copy link/); await K('Enter') }, 700)
    await st('close', () => K('Escape'))
    await st('snow', async () => { await to(/^A Snow/); await K('Enter'); await K('Tab', 'Enter') }, 1100)
    await st('print', async () => { await to(/Print/); await K('Space') }, 1000)
  }
  if (PART === 'b') {
    await st('sign in', async () => { await to(/^BUTTON Sign in/); await K('Enter') })
    await st('passkey', async () => { await to(/passkey/); await K('Enter'); await p.waitForTimeout(300); await K('Tab', 'Enter') }, 1300)
    await st('email', async () => { await to(/email/); await K('Space') }, 1900)
    await st('page', async () => { await to(/^A Buy/, true); await K('Enter') })
    await st('fields', async () => { await to(/Number of/); await T('1234x5679') })
    await st('fix middle', async () => { await K('Home'); for (let i = 0; i < 5; i++) await K('ArrowRight'); await K('Delete'); await T('9') })
    await st('month', async () => { await K('Tab', 'ArrowDown'); await p.waitForTimeout(500); await K('m', 'Enter') }, 800)
    await st('enter sends', async () => { await K('Shift+Tab', 'Enter') }, 2700)
    await st('glass', async () => { await to(/^BUTTON Plain/); await K('ArrowRight') })
    await st('give back', async () => { await to(/^BUTTON Give/); await K('Enter'); await p.waitForTimeout(500); await to(/^BUTTON Give back/); await K('Enter') }, 1700)
  }
  if (PART === 'c') {
    await st('lake', async () => { await p.waitForTimeout(700); await to(/^BUTTON Lake/); await K('Space') })
    await st('meet', async () => { await to(/Meet here/); await K('Enter') }, 1100)
    await st('along, kari', () => K('ArrowRight', 'Enter'), 1300)
    await st('retry, then esc while busy', async () => { await K('Enter'); await p.waitForTimeout(200); await K('Escape') }, 1300)
    await st('fir from the list', async () => { await to(/^BUTTON Fir @2\d\d,5/); await K('Enter') })
    await st('done', () => K('Enter'))
    await st('meet at fir', async () => { await K('Enter'); await p.waitForTimeout(500); await K('Tab', 'Enter') }, 1100)
    await st('end, per', () => K('End', 'Enter'), 1500)
  }
}
