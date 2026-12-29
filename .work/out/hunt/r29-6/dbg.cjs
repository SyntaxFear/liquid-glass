const { focus } = require('./jobs.cjs')
module.exports = async ({ open, ok }) => {
  let p = await open('more/Head1', { nogl: true }); const y = () => p.evaluate(() => scrollY)
  await p.evaluate(() => scrollTo(0, 900)); console.log(await y()); await p.waitForTimeout(400); console.log('after 400', await y(), await p.evaluate(() => document.documentElement.scrollHeight)); await p.getByRole('button', { name: 'More' }).click(); await p.waitForTimeout(500); console.log('menu open', await y()); await p.keyboard.press('Escape'); await p.waitForTimeout(500); console.log('shut', await y()); await p.done()
  for (const touch of [false, true]) { p = await open('more/HeadSheet', { nogl: true, width: 390, height: 780, touch })
  await p.getByRole('button', { name: 'Open', exact: true }).click(); await p.waitForTimeout(900)
  const st = () => p.evaluate(() => JSON.stringify([...document.querySelectorAll('[role=dialog], [role=dialog] *')].filter((x) => x.scrollTop > 0 || (x.scrollHeight > x.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(x).overflowY))).map((e) => [e.tagName, e.className.slice(0, 40), Math.round(e.scrollTop), e.scrollHeight, e.clientHeight])))
  await p.evaluate(() => { const e = [...document.querySelectorAll('[role=dialog] *')].find((x) => x.scrollHeight > x.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(x).overflowY)); e.scrollTop = 900 }); await p.waitForTimeout(600); console.log(await st())
  const top = p.getByRole('button', { name: 'Back to top' }); console.log(JSON.stringify(await top.boundingBox())); touch ? await top.tap() : await top.click(); for (const ms of [100, 400, 900]) { await p.waitForTimeout(ms); console.log(ms, await st(), await focus(p)) }
  await p.screenshot({ path: __dirname + '/s-top.png' }); await p.done() }
  p = await open('more/Keys', { nogl: true }); await p.getByRole('button', { name: 'Settings' }).click(); await p.waitForTimeout(700); const r = p.locator('[data-glass-recorder]')
  await r.focus(); await p.keyboard.press('Delete'); await p.waitForTimeout(200); console.log('emptied', await r.innerText(), await p.evaluate(() => JSON.stringify(log))); await p.getByRole('button', { name: 'Save' }).click(); await p.waitForTimeout(500); console.log('sent empty', await focus(p), await p.getByText('Needed.').count(), 'rec', await r.getAttribute('data-recording'))
  await p.keyboard.press('Enter'); await p.waitForTimeout(100); console.log('Enter', 'rec', await r.getAttribute('data-recording'), await focus(p)); await p.keyboard.press('Control+b'); for (const ms of [50, 400, 1000]) { await p.waitForTimeout(ms); console.log(ms, await r.innerText(), await p.evaluate(() => [...document.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.textContent === 'Needed.').map((e) => [e.isConnected, getComputedStyle(e.parentElement).opacity, e.getBoundingClientRect().height]).join('|')), 'sent field', await p.evaluate(() => document.querySelector('input[name=a]').value)) }
  await p.done()
}
