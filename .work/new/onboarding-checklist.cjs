// Onboarding Checklist: what is ticked, which one is open, where the focus goes, and a parent that is late or says no.
module.exports = async ({ open, ok, settle }) => {
  const S = JSON.stringify
  let p
  const look = () =>
    p.evaluate(() => {
      const e = document.getElementById('mine'), rows = [...e.querySelectorAll('[data-onboarding-step]')]
      return {
        done: rows.map((r) => +!!r.querySelector('input')?.checked).join(''),
        open: rows.map((r) => (r.querySelector('button[aria-expanded]')?.ariaExpanded === 'true' ? 1 : 0)).join(''),
        head: e.querySelector('h1,h2,h3,h4').textContent, tag: e.querySelector('h1,h2,h3,h4').tagName,
        status: e.querySelector('[role=status]').textContent.trim(),
        focus: document.activeElement.textContent.trim() || document.activeElement.type || document.activeElement.tagName,
        high: e.offsetHeight, wide: e.offsetWidth, refs: window.refs, log: window.log?.length ?? 0,
      }
    })
  const box = (n) => p.locator('#mine input').nth(n)
  let a

  p = await open('onboarding-checklist/Own', { nogl: true })
  a = await look(); ok('at first: none done, the first is open, nothing is said', a.done === '0000' && a.open === '1000' && a.status === '' && /0 of 4 done/.test(a.head) && a.tag === 'H2', S(a)); const refs = a.refs
  await box(0).click(); await settle(p, 500); a = await look(); ok('ticked by mouse: the next opens, told once, said', a.done === '1000' && a.open === '0100' && a.log === 1 && a.status === '1 of 4 done', S(a))
  await box(2).focus(); await p.keyboard.press('Space'); await settle(p, 400); a = await look(); ok('another than the open one: that stays open, the focus stays', a.done === '1010' && a.open === '0100' && a.focus === 'checkbox', S(a))
  await box(1).click(); await settle(p, 400); a = await look(); ok('it goes past what is done', a.open === '0001', S(a))
  await p.locator('#mine li button[aria-expanded]').nth(0).click(); await settle(p, 400); a = await look(); ok('one is open at a time, a done one too', a.open === '1000', S(a))
  await box(3).click(); await settle(p, 900); a = await look(); ok('all: the other title, the one that was chosen stays open', a.done === '1111' && /All set4 of 4/.test(a.head) && a.open === '1000', S(a))
  await box(3).click(); await settle(p, 300); a = await look(); ok('taken back', a.done === '1110' && /Get started3 of 4/.test(a.head) && a.log === 5, S(a))
  ok('its `ref` is not called as it draws itself', a.refs === refs, String(a.refs - refs))
  const tall = a.high; await p.locator('#mine h2 button').click(); await settle(p, 500); a = await look(); ok('folded to its title', a.high < 80 && a.high < tall && S(await p.evaluate(() => window.opened)) === '[false]', S(a))
  await p.locator('#mine h2 button').focus(); await p.keyboard.press('Tab'); a = await look(); ok('folded: Tab goes past what is not seen', a.focus === 'After', a.focus)
  await p.locator('#mine h2 button').click(); await settle(p, 400); await p.evaluate(() => window.set({ open: false })); await settle(p, 400); const shut = (await look()).high; await p.locator('#mine h2 button').click(); await settle(p, 400); ok('`open` of yours: it waits for you', shut < 80 && (await look()).high === shut)
  await p.evaluate(() => window.set({ open: true, level: 4, className: 'w-full', progressLabel: (d, t) => `noch ${t - d}` })); await settle(p, 400); a = await look(); ok('`level`, your words, your width', a.tag === 'H4' && /noch 1/.test(a.head) && a.wide > 400, S(a))
  await p.evaluate(() => window.set({ steps: [] })); await settle(p, 100); await p.evaluate(() => window.set({ steps: [{ value: 'x', label: 'New' }] })); await settle(p, 300); a = await look(); ok('other steps', a.done === '0' && /noch 1/.test(a.head), S(a)); await p.done()

  p = await open('onboarding-checklist/Own', { nogl: true }); await p.evaluate(() => { const b = document.querySelectorAll('#mine input'); b[0].click(); b[1].click(); b[2].click() }); await settle(p, 500); a = await look(); ok('three in one moment: none is lost', a.done === '1110' && a.open === '0001' && a.log === 3, S(a)); await p.done()
  p = await open('onboarding-checklist/Own', { nogl: true }); await p.evaluate(() => window.set({ steps: [] })); await settle(p, 100); await p.evaluate(() => window.set({ steps: [{ value: 'x', label: 'X', description: 'later' }] })); await settle(p, 400); a = await look(); ok('steps that come late: the first of them opens', a.open === '1', S(a)); await p.done()
  p = await open('onboarding-checklist/Own', { nogl: true }); await p.evaluate(() => window.set({ steps: [{ value: 'x', label: 'X', disabled: true }, { value: 'y', label: 'Y' }] })); await settle(p, 200); await box(0).click({ force: true }); ok('disabled: not to be ticked', (await look()).done === '00' && (await look()).log === 0); await p.done()

  p = await open('onboarding-checklist/Parent', { nogl: true }); await settle(p, 100)
  await p.locator('[data-go=Two]').focus(); await p.keyboard.press('Enter'); await settle(p, 500); a = await look(); ok('done by its button: the next opens and has the focus', a.done === '1100' && a.open === '0010' && a.focus === 'Three', S(a))
  await p.locator('[data-go=Three]').click(); await settle(p, 400); await p.locator('[data-go=Four]').click(); await settle(p, 500); a = await look(); ok('the last one: the focus goes to the title', a.done === '1111' && a.open === '0000' && /^Get started/.test(a.focus), S(a))
  await p.evaluate(() => window.set({ value: ['four'] })); await settle(p, 200); ok('`value` from outside', (await look()).done === '0001'); await p.done()
  p = await open('onboarding-checklist/Parent', { nogl: true }); await p.evaluate(() => { window.answer = '80' }); await box(1).click(); const seen = (await look()).done; await box(2).click(); const both = (await look()).done; await p.waitForTimeout(40); const flick = await p.evaluate(async () => { const bad = []; for (let i = 0; i < 30; i++) { bad.push([...document.querySelectorAll('#mine input')].map((e) => +e.checked).join('')); await new Promise(requestAnimationFrame) } return [...new Set(bad)] }); await settle(p, 400); a = await look(); ok('a parent 80 ms late: seen at once, nothing flickers', seen === '1100' && both === '1110' && S(flick) === '["1110"]' && a.done === '1110' && a.open === '0001', S([seen, both, flick, a])); await p.done()
  p = await open('onboarding-checklist/Parent', { nogl: true }); await p.evaluate(() => { window.answer = 'no' }); await box(1).click(); await settle(p, 600); a = await look(); ok('a parent that says no', a.done === '1000' && a.open === '0100', S(a)); await p.done()

  p = await open('onboarding-checklist/InDialog', { nogl: true }); await p.locator('#mine').getByRole('button', { name: 'Invite' }).click(); await settle(p, 600); await p.getByRole('button', { name: 'Send' }).click(); await settle(p, 900); a = await look(); ok('done in a dialog: that closes, and the focus is in the list', a.done === '1000' && a.open === '0100' && a.focus === 'Two' && !(await p.evaluate(() => document.querySelector('dialog[open]'))), S(a)); await p.done()

  p = await open('onboarding-checklist/Fewer', { nogl: true }); await settle(p, 200); await p.evaluate(() => window.less()); await settle(p, 500); const inPlace = (await look()).open; await p.getByRole('button', { name: 'Do Two' }).focus(); await p.keyboard.press('Enter'); await settle(p, 600); a = await look(); ok('the open step is taken away, the one in its place is done by its button: the focus goes along', inPlace === '100' && a.open === '010' && a.focus === 'Three', S([inPlace, a])); await p.done()

  p = await open('onboarding-checklist/Told', {}); await settle(p, 500); const t = await p.evaluate(() => ({ boxes: document.querySelectorAll('#mine input').length, name: document.querySelector('#mine li button').textContent, open: [...document.querySelectorAll('#mine li button[aria-expanded]')].map((b) => b.ariaExpanded).join() })); ok('`readOnly`: no checkboxes, done is said', t.boxes === 0 && /One\s*Done/.test(t.name) && t.open === 'false,false,true,false', S(t)); await p.getByRole('button', { name: 'Dismiss' }).click(); ok('dismissed: told', (await p.evaluate(() => window.gone)) === 1); await p.done()
  p = await open('onboarding-checklist/Basic', { nogl: true, touch: true, width: 390 }); const hit = await p.evaluate(() => [...document.querySelectorAll('[data-onboarding-step] input')].map((e) => { const r = e.getBoundingClientRect(); const at = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return [r.width, at === e] })); ok('a finger: 44 px each', hit.every(([wide, own]) => wide >= 44 && own), S(hit)); await p.done()
  p = await open('onboarding-checklist/Long', { nogl: true, width: 320 }); await settle(p, 200); ok('320 px: nothing is wider than the page', await p.evaluate(() => document.documentElement.scrollWidth <= 320 && [...document.querySelectorAll('li, li *')].every((e) => e.closest('.sr-only') || e.getBoundingClientRect().right <= 320))); await p.done()
  for (const theme of ['light', 'dark']) { p = await open('onboarding-checklist/Basic', { theme, reduced: true }); await settle(p, 500); await p.screenshot({ path: `/tmp/l/on-${theme}.png` }); await p.done() }
}
