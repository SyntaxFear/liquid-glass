module.exports = async ({ open, ok, settle }) => {
  const foc = (p) => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') || a.textContent.slice(0, 40) || a.getAttribute('aria-labelledby')?.split(' ').map((i) => document.getElementById(i)?.textContent).join(' ')} ${a.getAttribute('aria-valuetext') ?? ''}` })
  const st = (p) => p.evaluate(() => window.st)
  const p = await open('music2/Music', { nogl: true, width: 1280, height: 844 }), k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await settle(p, 60) } }
  const till = async (re, n = 40, key = 'Tab') => { for (let i = 0; i < n; i++) { await k(key); if (re.test(await foc(p))) return true } return false }

  await p.evaluate(() => document.activeElement.blur()); await p.getByRole('button', { name: /Icon of the mix/ }).focus(); await k('Enter'); await settle(p, 700); await p.keyboard.type('boat'); await settle(p, 300); await k('ArrowDown', 'Enter'); await settle(p, 700); ok('icon by keys', (await st(p)).mixes[0].icon === 'boat', await foc(p))
  ok('sound', await till(/Sound/, 4)); await k('Enter'); await settle(p, 800); console.log(await foc(p)); ok('eq', await till(/dB/, 4), await foc(p)); await k('ArrowRight', 'ArrowUp', 'ArrowUp', 'PageUp'); await settle(p, 200); console.log(await foc(p), (await st(p)).gains.join(), (await st(p)).saved?.join()); await k('Escape'); await settle(p, 800); ok('back at Sound', /Sound/.test(await foc(p)), await foc(p))
  ok('a song', await till(/^BUTTON Rain/)); await k('Enter'); await settle(p, 700); ok('on', (await st(p)).on === 'rain'); await p.keyboard.press('k'); await settle(p, 300); console.log('k outside the player', (await st(p)).plays)
  await p.getByRole('group', { name: 'Live activities' }).getByRole('button').first().focus().catch(() => console.log('no island')); await k('Enter'); await settle(p, 800); console.log('in island', await foc(p)); await k('ArrowDown'); await settle(p, 300); await k('Escape'); await settle(p, 800); ok('back on the pill', /Now playing/.test(await foc(p)), await foc(p)); console.log((await st(p)).gains.join())
  await p.done()
}
