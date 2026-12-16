const { page } = require('/home/user/liquid-glass/.work/out/hunt/r4-7/util.cjs')
const type = async (p, s, d = 60) => { for (const ch of s) { await p.keyboard.type(ch); await p.waitForTimeout(d) } }
module.exports = async ({ browser, url }) => {
  // A: hours typed
  for (const [id, runs] of [['xtimee', ['1430', '14:30', '0030', '2130', '21:30', '2:15p', '930a', '1230p', '0915p', '1015a', '23:05', '20:00', '2p', '1p', '215p', '2359', '00:05', '1100p']], ['xtime', ['3', '1430', '4']], ['xtimec', ['1430', '2130']], ['xtimem', ['1430', '0930a']], ['xtimeko', ['1430', '2130']], ['xtimeka', ['1430', '2130']], ['xtimes', ['143015', '213015', '21:30:15', '091500p', '215']], ['xreel', ['1430', '2130', '3']]]) for (const r of runs) {
    const p = await page(browser, url, id)
    try { const seg = p.locator('input[data-type=hour]').first(); await seg.focus(); await type(p, r); await p.waitForTimeout(80)
    const vals = await p.evaluate(() => [...document.querySelectorAll('input[data-type]')].map((i) => i.value).join('|') + ' foc=' + document.activeElement?.dataset?.type)
    console.log(id, JSON.stringify(r), '->', vals, 'log', await p.log(), p.errs.length ? p.errs : '') } catch (e) { console.log(id, r, 'ERR', e.message.slice(0, 200)) }
    await p.context().close()
  }
}
