const S = JSON.stringify
module.exports = async ({ open, ok, settle }) => { let p = await open('c1/All', { nogl: true })
  const st = async () => S([await p.evaluate(() => window.log), (await p.locator('#s').innerText()).replace(/\n+/g, '|')]); const set = (o) => p.evaluate((o) => window.set(o), o)
  console.log(await p.locator('#s').ariaSnapshot()); await p.getByRole('button', { name: 'Weiter' }).click(); await p.getByRole('button', { name: 'Weiter' }).click(); await settle(p, 700); console.log(await st())
  await p.keyboard.press('End'); await settle(p, 600); await p.keyboard.press('ArrowRight'); await settle(p, 200); console.log('end', await st(), await p.getByRole('button', { name: 'Weiter' }).getAttribute('aria-disabled'))
  await set({ loop: true }); await settle(p, 100); await p.keyboard.press('ArrowRight'); await settle(p, 700); console.log('loop on', await st())
  await set({ value: 2 }); await settle(p, 800); console.log('value 2', await st()); await p.keyboard.press('ArrowRight'); await settle(p, 900); console.log('refused', await st())
  for (const v of [99, -3, null, NaN]) { await set({ value: v, loop: false }); await settle(p, 700); console.log(v, await st()) }
  await set({ value: undefined }); await p.evaluate(() => window.cards((t) => [{ id: 'n', title: 'New', text: 'x' }, ...t])); await settle(p, 500); console.log('one before', await st())
  await p.evaluate(() => window.cards(() => [])); await settle(p, 300); console.log('empty', await st()); await p.evaluate(() => window.cards((t) => t.slice(0, 1))); await settle(p, 300); console.log('one', await st()); await p.evaluate(() => window.cards((t) => t)); await settle(p, 300)
  await set({ controls: false }); await settle(p, 200); await p.keyboard.press('Tab'); console.log('focus', await p.evaluate(() => [document.activeElement.role, document.activeElement.ariaLabel])); await p.keyboard.press('ArrowRight'); await settle(p, 600); console.log(await st())
  const b = await p.locator('#s [role=group][tabindex] , #s').last().boundingBox(); await p.mouse.move(b.x + 100, b.y + 40); await p.mouse.down(); await p.mouse.move(b.x + 20, b.y + 42, { steps: 5 }); await p.mouse.move(b.x - 90, b.y + 42, { steps: 5 }); await p.mouse.up(); await settle(p, 800); console.log('flicked', await st()); await p.done() }
