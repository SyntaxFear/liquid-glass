module.exports = async ({ open, ok }) => {
  const p = await open('flip/Station', { nogl: true, wait: 3500 })
  const read = () => p.evaluate(() => ({ plates: [...document.querySelectorAll('[data-flip-plate]')].map((x) => [...new Set([...x.querySelectorAll('span')].filter((s) => !s.children.length && s.textContent).map((s) => s.textContent))].join('/')), said: document.querySelector('[data-c] time')?.textContent, w: document.querySelector('[data-c]>div').getBoundingClientRect().width }))
  for (let i = 0; i < 3; i++) { console.log(JSON.stringify(await read())); await p.waitForTimeout(1700) }
  await p.waitForTimeout(5000); console.log('past midnight', JSON.stringify(await read()))
  await p.getByRole('radio', { name: 'New York' }).click(); await p.waitForTimeout(700); console.log('NY', JSON.stringify(await read()))
  await p.getByRole('radio', { name: 'Large' }).click(); await p.getByRole('switch').first().click(); await p.waitForTimeout(700); console.log('24, lg', JSON.stringify(await read()))
  await p.getByRole('switch').nth(1).click(); await p.waitForTimeout(700); console.log('no s', JSON.stringify(await read())); await p.done()
}
