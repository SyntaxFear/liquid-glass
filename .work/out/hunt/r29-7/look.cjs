const O = __dirname + '/'
const foc = (p) => p.evaluate(() => { const e = document.activeElement; return e === document.body ? 'BODY' : `${e.tagName} ${e.getAttribute('role') ?? ''} ${e.getAttribute('aria-label') ?? e.textContent?.slice(0, 30) ?? ''}` })
module.exports = async ({ open, ok, settle: s }) => {
  for (const [f, o] of [['Table', { width: 1000, height: 760 }], ['Form', { width: 390, height: 780, touch: true }]]) {
    const p = await open('look/' + f, { nogl: true, timeout: 6000, ...o }); const b = (n) => p.getByRole('button', { name: n }).last(); let k = 0
    const see = async (w) => { console.log('  ', f, w, '·', await foc(p), '·', await p.evaluate(() => { const l = window.log.join(' | '); window.log.length = 0; return l }), '·', await p.locator('[role=dialog]:visible,[role=alertdialog]:visible').evaluateAll((l) => l.map((e) => e.innerText.replace(/\s+/g, ' ').slice(0, 40)).join(' // '))); if (process.env.PIC) await p.screenshot({ path: O + `l${f}-${k++}.png` }) }
    try {
      if (f === 'Table') { await p.locator('tbody button').first().click(); await s(p, 700) }
      await p.getByRole('button', { name: /Letter/ }).first().click(); await s(p, 900); await see('open')
      await b('More').click(); await s(p, 700); await p.getByRole('menuitem', { name: 'Rename' }).click(); await s(p, 900); await see('rename'); await p.getByRole('textbox', { name: 'name' }).fill('Brief.md'); await b('Keep').click(); await s(p, 1000); await see('renamed')
      await p.keyboard.press('ArrowRight'); await s(p, 500); await see('right'); await b('More').click(); await s(p, 600); await p.getByRole('menuitem', { name: 'Delete' }).click(); await s(p, 800); await b('Yes').click(); await s(p, 1000); await see('deleted')
      await p.keyboard.press('ArrowLeft'); await s(p, 500); await see('left'); await p.getByRole('button', { name: 'Undo' }).click(); await s(p, 700); await see('undone')
      await p.keyboard.press('Escape'); await s(p, 900); await see('shut')
      for (let i = 0; i < 3; i++) { if (!(await p.locator('[role=dialog]:visible').count())) { await p.getByRole('button', { name: /csv|md|ts/ }).first().click(); await s(p, 800) } await b('More').click(); await s(p, 500); await p.getByRole('menuitem', { name: 'Delete' }).click(); await s(p, 700); await b('Yes').click(); await s(p, 900) } await see('all gone')
    } catch (e) { ok('ran ' + f, false, e.message.slice(0, 400)); await p.screenshot({ path: O + `lx${f}.png` }) } await p.done()
  }
}
