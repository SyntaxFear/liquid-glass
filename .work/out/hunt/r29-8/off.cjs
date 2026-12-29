module.exports = async ({ open, ok, settle }) => {
  const p0 = await open('off/One&part=input&frame=off', { nogl: true }); const parts = await p0.evaluate(() => window.KIT); await p0.done()
  await Promise.all([0, 1, 2, 3].map(async () => { for (let x; (x = parts.shift()); ) { const p = await open(`off/One&part=${x}&frame=off`, { nogl: true, height: 1500, wait: 400 })
    const live = () => p.evaluate(() => { const f = document.querySelectorAll('[data-slot=field]')[1]; return [...f.querySelectorAll('a[href],button,input,textarea,select,[tabindex],[contenteditable=true]')].filter((e) => e.tabIndex >= 0 && !e.matches(':disabled') && e.getAttribute('aria-disabled') !== 'true' && !e.closest('[inert],[aria-hidden=true]')).map((e) => e.tagName + ' ' + (e.getAttribute('role') ?? '') + ' ' + (e.getAttribute('aria-label') ?? '')).join() })
    const data = () => p.evaluate(() => [...new FormData(document.querySelector('form'))].map(([k]) => k).join()); const a = [await live(), await data()]
    ok(`${x}: off with the fieldset`, !a[0] && !a[1], a.join(' | ')); await p.evaluate(() => off(false)); await settle(p, 300); ok(`${x}: and on again`, !!(await live()), await live()); await p.done() } }))
  // The slide where the page sorts at once.
}
