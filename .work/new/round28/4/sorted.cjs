// Story Viewer over a row that puts whoever was seen at the end, as such rows do: one after the other all five come, and then it closes.
module.exports = async ({ open, ok, settle }) => {
  for (const dir of ['ltr', 'rtl']) { const p = await open('sorted/Sorted', { nogl: true, width: 1280, dir })
    const says = () => p.locator('[role=dialog] [role=status]').last().innerText({ timeout: 500 }).catch(() => 'closed')
    await p.getByRole('button', { name: /Night Tram/ }).first().click(); await settle(p, 900); const seen = [await says()]
    for (let i = 0; i < 8; i++) { await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'); await settle(p, 700); seen.push(await says()) }
    ok(dir + ': all nine pictures, one after the other', new Set(seen).size === 9 && !seen.includes('closed'), seen.join(' | '))
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'); await settle(p, 900); ok(dir + ': closed after the last', (await p.locator('[role=dialog]').count()) === 0)
    await p.done() }
  const p = await open('sorted/Sorted', { nogl: true, width: 390, height: 844, touch: true })
  const says = () => p.locator('[role=dialog] [role=status]').last().innerText({ timeout: 500 }).catch(() => 'closed')
  await p.getByRole('button', { name: /Night Tram/ }).first().tap(); await settle(p, 5000 + 1800); ok('by itself the next person comes', /Lighthouse/.test(await says()), await says()); await p.done()
}
