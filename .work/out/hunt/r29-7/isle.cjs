const O = __dirname + '/'
const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName} ${e.getAttribute('role') ?? ''} ${e.getAttribute('aria-label') ?? e.textContent?.slice(0, 30) ?? ''}` })
module.exports = async ({ open, ok, settle: s }) => {
  for (const o of [{ width: 1100, height: 800 }, { width: 390, height: 780, touch: true }, { width: 900, height: 700, reduced: true }]) {
    const p = await open('isle/Isle', { nogl: true, timeout: 6000, ...o }); const b = (n) => p.getByRole('button', { name: n }).first(); let k = 0
    const see = async (w) => { console.log('  ', o.width, w, '·', await foc(p), '·', await p.evaluate(() => { const l = window.log.join(' | '); window.log.length = 0; return l }), '· panes', await p.locator('[role=dialog]:visible').count()); if (process.env.PIC) await p.screenshot({ path: O + `i${o.width}-${k++}.png` }) }
    try {
      await b(/Pasta/).click(); await s(p, 900); await see('timer open'); await b('Stop it').click(); await s(p, 900); await see('asked'); await b('No').click(); await s(p, 900); await see('no')
      if (await b('Shut').isVisible()) { await b('Shut').click(); await s(p, 800) } await see('shut')
      await p.getByLabel('page').click(); await p.keyboard.type('ab'); await b('Ring').click(); await s(p, 1200); await see('rings'); await b('Answer').click(); await s(p, 1200); await see('answered')
      await b(/On the phone/).click({ timeout: 2000 }).catch(() => console.log('no pill')); await s(p, 900); await see('talk'); await p.getByLabel('note').fill('milk'); await p.keyboard.press('Enter'); await s(p, 700); await see('kept'); await s(p, 1300); ok('still open while it ticks, the note stays', (await p.getByLabel('note').inputValue()) === 'milk')
      await b('Hang up').click(); await s(p, 1200); await see('over'); await p.mouse.wheel(0, 600); await s(p, 400); await b(/Pasta/).click(); await s(p, 800); await b('Stop it').click(); await s(p, 800); await p.getByRole('button', { name: 'Stop', exact: true }).click(); await s(p, 1500); await see('stopped'); ok('nothing left over', !(await p.locator('[role=dialog]:visible').count())); await p.getByLabel('page').click(); await p.keyboard.type('c'); await see('page')
    } catch (e) { ok('ran ' + o.width, false, e.message.slice(0, 300)) } await p.done()
  }
}
