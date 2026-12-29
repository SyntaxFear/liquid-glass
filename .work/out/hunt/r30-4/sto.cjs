// A dialog opened from `actions` by state of the page's own: the stories go on behind it, and with the last one all is shut, words and all
const foc = (p) => p.evaluate(() => document.activeElement === document.body ? 'BODY' : `${document.activeElement.tagName} ${document.activeElement.getAttribute('aria-label') || document.activeElement.innerText.slice(0, 20)}`)
module.exports = async ({ open, ok, settle }) => {
  for (const s of (process.env.ONLY ?? 'StoryOwn,StoryReport,StoryBeside').split(',')) for (const o of [{ width: 900 }, { width: 390, touch: true, theme: 'dark' }]) {
    const at = `${s} ${o.width}: `, p = await open('sto/' + s, { nogl: !process.env.GL, timeout: 9000, wait: 700, ...o }), said = () => p.locator('[data-glass-story-viewer] > [role=status]').textContent({ timeout: 300 }).catch(() => 'gone')
    await p.locator('nav button').first().click(); await settle(p, 700)
    if (s === 'StoryReport') { await p.getByRole('button', { name: 'More', exact: true }).click(); await settle(p, 600); await p.getByRole('menuitem').click() } else await p.getByRole('button', { name: 'Reply', exact: true }).click()
    await settle(p, 900); const a = await said(), f = p.getByRole('textbox', { name: 'What is wrong' })
    if (s !== 'StoryReport') await f.fill('It is my picture')
    if (process.env.INFO) console.log(await p.evaluate(() => { const r = document.querySelector('[data-glass-story-viewer]'); const out = []; for (let e = r; e; e = e.parentElement) out.push(e.tagName + (e.inert ? ' INERT' : '') + ' ' + (e.dataset.slot ?? '')); return out.join(' < ') + ' | modal at ' + (() => { const o = []; for (let e = document.activeElement; e; e = e.parentElement) o.push(e.tagName); return o.join('<') })() }))
    await settle(p, 8000); const b = await said(), there = await p.getByRole('dialog', { name: 'Report a story' }).isVisible()
    ok(at + 'the story waits, the dialog is there with what was written', a === b && there && (s === 'StoryReport' || (await f.inputValue()) === 'It is my picture'), `${a} -> ${b}, dialog ${there}, focus ${await foc(p)}`)
    if (there) { await p.keyboard.press('Escape'); await settle(p, 900); const c = await said(); ok(at + 'Escape shuts it alone', c === b && c !== 'gone' && !(await p.getByRole('dialog', { name: 'Report a story' }).isVisible().catch(() => false)), `${c} ${await foc(p)}`); await settle(p, 3500); const d = await said(); ok(at + 'and the stories go on', d !== c, `${c} -> ${d}`) }
    await p.done()
  }
}
