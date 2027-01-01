module.exports = async (x) => {
  const { settle } = x, { p, step, b, hit, pic, key } = await require('/home/user/liquid-glass/.work/out/hunt/r56-7/lib.cjs').start(x, 'board/App', 'w2', process.env.W ? { width: +process.env.W } : {})
  const P = process.env.PHONE, opt = (n) => p.getByRole('radio', { name: n }).or(p.getByRole('tab', { name: n })).first()
  const at = async (name, fx, fy) => { const g = p.getByRole('slider', { name, exact: true }); await g.scrollIntoViewIfNeeded(); const r = await g.boundingBox(); P ? await p.touchscreen.tap(r.x + r.width * fx, r.y + r.height * fy) : await p.mouse.move(r.x + r.width * fx, r.y + r.height * fy, { steps: 4 }) }
  const order = () => p.evaluate(() => [...document.querySelectorAll('[aria-label=People] button')].map((e) => e.getAttribute('aria-label') + (e.getAttribute('aria-pressed') === 'true' ? '*' : '') + ':' + [...e.querySelectorAll('span')].map((s) => s.textContent).join(' ').slice(0, 0)).join(' '))
  const arts = () => p.evaluate(() => [...document.querySelectorAll('article')].map((a) => a.innerText.replace(/\s+/g, ' ').slice(0, 42)).join(' ~ '))
  await settle(p, 600); await pic('home'); console.log(await order())
  await step('talk', () => hit(opt('Talk')), 700, 'talk')
  await step('answer Ana', async () => { await hit(p.locator('article', { hasText: 'ladder' }).first().getByRole('button', { name: /^Reply/ }).first()); await p.keyboard.type('It was me, sorry') }, 300)
  await step('news while writing', async () => { await p.evaluate(() => { window.news(); window.news('1') }); await settle(p, 500); await p.keyboard.type(' and thanks') }, 500, 'news'); console.log(await arts())
  await step('most liked', async () => { await hit(p.getByRole('combobox', { name: 'First' })); await settle(p, 400); await hit(p.getByRole('option', { name: /liked/ })) }, 800, 'liked'); console.log(await p.locator('textarea').evaluateAll((l) => l.map((e) => e.value)))
  await step('send', () => hit(p.locator('button:enabled').filter({ hasText: /^Send/ }).first()), 1100, 'sent'); console.log(await arts())
  await step('like goes up', () => hit(b(/^Like/).nth(1)), 900); console.log(await arts())
  await step('answer, then the one is taken away', async () => { await hit(p.locator('article', { hasText: 'plum trees' }).first().getByRole('button', { name: /^Reply/ }).first()); await p.keyboard.type('How many?'); await p.evaluate(() => window.gone('3')) }, 700, 'gone'); console.log(await p.locator('textarea').evaluateAll((l) => l.map((e) => e.value)))
  await step('edit while it is liked by others', async () => { await hit(b(/more/i).first()); await settle(p, 400); await hit(p.getByRole('menuitem', { name: 'Edit' })); await settle(p, 300); await p.keyboard.type('Now '); await p.evaluate(() => window.news()); await p.keyboard.type('or never'); }, 500, 'edit'); console.log(await p.locator('textarea').evaluateAll((l) => l.map((e) => e.value)))
  await step('tab away and back', async () => { await hit(opt('Street')); await settle(p, 600); await hit(opt('Talk')) }, 800, 'backt')
  await p.done()
}
