const O = '/home/user/liquid-glass/.work/out/hunt/r27-7/'
module.exports = async ({ open, ok, settle }) => {
  let p = await open('c/Talk', { nogl: true, height: 1000, quiet: true })
  const log = () => p.evaluate(() => JSON.stringify(log.splice(0))), foc = () => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('aria-label') ?? ''} ${a.dataset.glassComment ?? ''} ${a.innerText?.slice(0, 20) ?? ''}`.replace(/\n/g, ' ') })
  const at = (id) => p.locator(`[data-glass-comment="${id}"]`), btn = (id, t) => at(id).getByRole('button', { name: t })
  await p.screenshot({ path: O + 'k1.png' })
  const top = p.locator('textarea').first()
  await top.fill('Hello\nsecond line'); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 100); console.log('busy', await top.getAttribute('readonly'), await foc()); await settle(p, 500); console.log('sent', JSON.stringify(await top.inputValue()), await foc(), await log(), await p.locator('[data-glass-comment]').count())
  await btn('b', /^Reply/).click(); await settle(p, 150); console.log('reply', await foc()); await p.keyboard.type('half written'); await btn('c', /^Reply/).click(); await settle(p, 150); await p.keyboard.type('Answer to c'); await p.keyboard.press('Control+Enter'); await settle(p, 700); console.log('after reply', await foc(), await log())
  await btn('b', /^Reply/).click(); await settle(p, 200); console.log('draft', await at('b').locator('textarea').inputValue()); await p.keyboard.press('Escape'); await settle(p, 100); console.log('esc', await foc())
  // edit, fail, again
  await btn('c', /^More/).click(); await settle(p, 400); await p.screenshot({ path: O + 'k2.png' }); await p.getByRole('menuitem', { name: 'Edit' }).click(); await settle(p, 400); console.log('edit', await foc(), await at('c').locator('textarea').inputValue())
  await p.evaluate(() => (fail = true)); await p.keyboard.type(' More.'); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 500); console.log('failed', await at('c').innerText()); await p.screenshot({ path: O + 'k3.png' }); await p.evaluate(() => (fail = false)); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 600); console.log('saved', (await at('c').innerText()).replace(/\n/g, ' '), '/', await foc(), await log())
  await btn('a', /^Like/).click(); await settle(p, 400); console.log('unlike', await btn('a', /^Like/).getAttribute('aria-pressed'), await btn('a', /^Like/).innerText())
  // delete one with answers, one without
  await btn('e', /^More/).click(); await settle(p, 350); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 500); console.log('deleted e', await at('e').count(), await foc())
  await btn('c', /^More/).click(); await settle(p, 350); await p.getByRole('menuitem', { name: 'Delete' }).click(); await settle(p, 500); console.log('deleted c', await at('c').innerText(), await foc())
  await btn('a', /repl/).click(); await settle(p, 500); console.log('folded', await btn('a', /repl/).getAttribute('aria-expanded'), await at('b').isVisible()); await btn('a', /^Reply/).click(); await settle(p, 200); await p.keyboard.type('new one'); await at('a').getByRole('button', { name: 'Send' }).click(); await settle(p, 900); console.log('opens', await at('b').isVisible(), await foc(), await log())
  await p.getByRole('button', { name: 'More comments' }).click(); await settle(p, 600); console.log('more', await foc()); await p.screenshot({ path: O + 'k4.png' }); console.log(p.errs); await p.done()
  p = await open('c/InSheet', { nogl: true, width: 390, height: 780, touch: true }); await p.getByText('Comments').first().tap(); await settle(p, 900); await p.locator('[data-glass-comment=b]').getByRole('button', { name: /^Reply/ }).tap(); await settle(p, 500); await p.keyboard.type('From the phone'); await p.screenshot({ path: O + 'k5.png' }); await p.keyboard.press('Escape'); await settle(p, 500); console.log('sheet still', await p.locator('[data-glass-comment=b]').isVisible(), await p.evaluate(() => document.documentElement.scrollWidth)); await p.done()
  p = await open('c/InPanel', { theme: 'dark', width: 700, height: 900, wait: 2500 }); await p.screenshot({ path: O + 'k6.png', timeout: 40000 }); await p.done()
}
