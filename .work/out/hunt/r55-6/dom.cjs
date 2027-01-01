module.exports = async ({ open, settle }) => { const p = await open('dom/Door', { nogl: true }); await p.getByRole('button', { name: 'No PIN' }).click(); await settle(p, 700)
 console.log(await p.evaluate(() => { let e = document.querySelector('[role=dialog]'), o = []; while (e) { o.push(e.tagName + '.' + (e.className + '').slice(0, 30)); e = e.parentElement } return o.join(' < ') }))
 console.log(await p.evaluate(() => [...document.querySelectorAll('[data-glass-key]')].map((e) => e.dataset.glassKey + ':' + e.tabIndex).join(' '))); await p.done() }
