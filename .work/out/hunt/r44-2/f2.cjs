const { slow, mode, frames, told, touch } = require('./u.cjs')
module.exports = async ({ open, ok, settle }) => {
  for (const m of (process.env.M ?? 'raf,transition').split(',')) {
    const p = await open('f2/Checks', { nogl: true }); await mode(p, m); await slow(p, 4); const plain = p.locator('#plain')
    const open_ = () => plain.evaluate((e) => [...e.querySelectorAll('[data-onboarding-step] button[aria-expanded]')].map((b) => +(b.getAttribute('aria-expanded') === 'true')).join(''))
    const box = (i) => plain.locator('input[type=checkbox]').nth(i)
    await box(0).click({ force: true }); await settle(p, 50); await box(1).click({ force: true }); await settle(p, 40); await box(2).click({ force: true }); await settle(p, 900)
    const v = await p.evaluate(() => window.value.join()); ok(`checklist ${m}: three ticked quickly`, v === 'a,b,c' && /3 of 4 done/.test(await plain.innerText()) && (await open_()) === '0001', v + ' ' + (await open_()))
    await box(1).click({ force: true }); await settle(p, 30); await box(1).click({ force: true }); await settle(p, 30); await box(1).click({ force: true }); await settle(p, 700); ok(`checklist ${m}: taken back`, (await p.evaluate(() => window.value.slice().sort().join())) === 'a,c' && !(await box(1).isChecked()), await told(p))
    await p.getByRole('button', { name: 'Do d' }).first().click(); await settle(p, 900); ok(`checklist ${m}: done by its button, the one before opens`, (await open_()) === '0100' && (await p.evaluate(() => document.activeElement !== document.body)), (await open_()) + (await p.evaluate(() => document.activeElement.outerHTML.slice(0, 60))))
    const t = plain.locator('button[aria-expanded]').first(); for (let i = 0; i < 3; i++) { await t.click({ force: true, noWaitAfter: true }); await settle(p, 80) } await settle(p, 800); ok(`checklist ${m}: folded thrice`, (await plain.boundingBox()).height < 80, (await plain.boundingBox()).height + ''); ok(`checklist ${m}: rests`, (await frames(p)) === '0 0', await frames(p)); await p.done()
  }
}
