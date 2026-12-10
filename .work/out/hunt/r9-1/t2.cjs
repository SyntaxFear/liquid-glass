module.exports = async ({ page, ok }) => {
  const p = await page({}); const go = async (k) => { await p.evaluate((k) => mount(k), k); await p.waitForTimeout(700) }
  for (const round of [1, 2]) {
    await go('Forms'); await go('Code')
    for (const [name, end] of [['no newline at the end', ''], ['a newline at the end, as react-markdown gives it', '\n']]) console.log('CODE', name, await p.evaluate(async (end) => { const w = (t) => new Promise((k) => setTimeout(k, t)); code(rows.slice(0, 1500) + end); await w(100); const el = document.querySelector('pre'); el.scrollTop = 120; el.scrollLeft = 90; await w(100); const out = []; for (let n = 1504; n < 1560; n += 9) { code(rows.slice(0, n) + end); await w(40); out.push(el.scrollTop + '/' + el.scrollLeft) } return out.join(' ') }, end))
    await go('Forms')
    for (const id of ['radio-own', 'radio-free', 'radio-trans', 'choice-own', 'choice-free', 'choice-free-null']) { const o = []; for (const i of [1, 0]) { await p.evaluate(() => (log = [])); await p.locator('#' + id).getByRole('radio').nth(i).click({ force: true }); await p.waitForTimeout(200); o.push(await p.evaluate(() => log.join(' '))) } console.log('FORM', id, '| first:', o[0], '| second:', o[1]) }
    await go('Prose'); console.log('PROSE', await p.evaluate(() => [...document.querySelectorAll('[data-glass-image]')].map((e) => getComputedStyle(e).borderRadius).join()))
  }
  await go('Lazies'); await p.waitForTimeout(900)
  const see = () => p.evaluate(() => [...document.querySelectorAll('[id^=l-]')].map((e) => e.id + ':' + (e.querySelector('[data-crash]')?.textContent ?? (e.querySelector('[data-wait]') ? 'WAITS' : e.innerText.replace(/\s+/g, ' ')))).join(' | '))
  console.log('LAZY', await see()); await p.locator('#l-menu button').click(); await p.waitForTimeout(500); console.log('LAZY menu at once', await see()); await p.waitForTimeout(3500); console.log('LAZY menu later', await see(), await p.locator('[role=menuitem]').count()); await p.keyboard.press('Escape'); await p.evaluate(() => again()); await p.waitForTimeout(400); console.log('LAZY again', await see())
  console.log('errors', p.errors)
  for (const phone of [true, false]) { const q = await page({ phone }); await q.evaluate(() => mount('Dialogs')); await q.waitForTimeout(500)
    for (const id of ['plain', 'phone-bottom', 'phone-bottom-mb', 'top', 'top-sm', 'top-only', 'imp']) { await q.locator('#t-' + id).click(); await q.waitForTimeout(900); console.log(phone ? 'phone' : 'desk', id, await q.evaluate((id) => { const e = document.getElementById('d-' + id), r = e.getBoundingClientRect(); return `${Math.round(r.top)}-${Math.round(r.bottom)} of ${innerHeight}, x ${Math.round(r.left)}-${Math.round(r.right)}` }, id)); if (phone && id === 'imp') await q.screenshot({ path: `${__dirname}/dialog-${process.env.PATCH ?? 'main'}.png` }); await q.keyboard.press('Escape'); await q.waitForTimeout(600) } }
}
