// A1 and A2: DIR=.work/out/hunt/r47-7 S=story node .work/tools/scenes.cjs main b  (fails now; with PATCH=…/patches.cjs it passes)
module.exports = async (x) => { const { open, ok, settle } = x
 for (const o of [{ nogl: true }, { nogl: true, width: 390, height: 844, touch: true }]) { const at = `${o.touch ? 'finger' : 'mouse'}`; let p, box
  const clock = () => p.evaluate(() => { const a = document.querySelector('[role=dialog]')?.getAnimations({ subtree: true }).find((a) => a.effect.getTiming().duration === 2500); return a ? [a.playState, Math.round(a.currentTime)] : null }), where = () => p.evaluate(() => /(\d) of \d: (\w+)/.exec(document.querySelector('[role=dialog]')?.innerText ?? '')?.[2] ?? 'shut')
  const hit = async (l, ms = 700) => { o.touch ? await l.tap() : await l.click(); await settle(p, ms) }
  const press = async (f) => { const x = box.x + box.width * f, y = box.y + box.height * .4; o.touch ? await p.touchscreen.tap(x, y) : await p.mouse.click(x, y); await settle(p, 800) }
  const go = async (name = /Nino/) => { p = await open('b/Friends', o); await hit(p.getByRole('button', { name })); box = await p.getByRole('dialog').getByRole('img').first().boundingBox() }
  await go(); await press(.8); await press(.1); const back = [await where(), await clock()]; ok(`${at}: back at the first story, its line runs`, back[0] === 'Bay' && back[1]?.[0] === 'running', JSON.stringify(back)); await settle(p, 2600); ok(`${at}: and it goes on by itself`, (await where()) === 'Boat', await where())
  await press(.1); await press(.8); await press(.1); ok(`${at}: back, on, back`, (await clock())?.[0] === 'running', JSON.stringify([await where(), await clock()])); await p.done()
  for (const how of ['Escape', 'pick']) { await go(); const more = p.getByRole('dialog').first().getByRole('button', { name: 'Another emoji' }); await hit(more); const c = await clock(); ok(`${at}: under the picker it waits`, c?.[0] === 'paused', JSON.stringify(c)); if (how === 'pick') await hit(p.getByRole('dialog', { name: 'Another emoji' }).getByText('🔥', { exact: true }).first(), 900); else { await p.keyboard.press('Escape'); await settle(p, 900) }
   const t = await clock(); ok(`${at}: after ${how} it goes on`, t?.[0] === 'running', JSON.stringify([await where(), t])); await settle(p, 2600); ok(`${at}: to the next, after ${how}`, (await where()) !== 'Bay', await where()); await p.done() }
  await go(/You/); await hit(p.getByRole('button', { name: 'Delete' }).first()); ok(`${at}: under the question it waits`, (await clock())?.[0] === 'paused', JSON.stringify(await clock())); await hit(p.getByRole('button', { name: 'Keep' })); ok(`${at}: kept, it goes on`, (await clock())?.[0] === 'running', JSON.stringify(await clock())); await p.done()
 }
}
