module.exports = async ({ open }) => {
  let p = await open('Show', { nogl: true, height: 1400, wait: 3500 })
  console.log(await p.evaluate(() => [...document.querySelectorAll('[data-v]')].map((r) => [...r.children].map((c) => (c.querySelector('.sr-only')?.textContent || c.innerText).replace(/\s+/g, ' ').slice(0, 70)).join(' | ')).join('\n')))
  await p.screenshot({ path: __dirname + '/show.png' }); await p.context().close()
  p = await open('Pages', { nogl: true }); console.log(await p.evaluate(() => [...document.querySelectorAll('[data-p]')].map((r) => r.dataset.p + ': ' + r.innerText.replace(/\s+/g, ' ') + ' disabled ' + [...r.querySelectorAll('button')].filter((b) => b.disabled || b.ariaDisabled === 'true').map((b) => b.ariaLabel)).join('\n'))); await p.screenshot({ path: __dirname + '/pages.png' }); await p.context().close()
  p = await open('Times', { nogl: true, height: 1500 }); await p.screenshot({ path: __dirname + '/times.png' }); await p.context().close()
  p = await open('Charts', { nogl: true, height: 1900, wait: 3000 }); await p.screenshot({ path: __dirname + '/charts.png', fullPage: true }); await p.context().close()
}
