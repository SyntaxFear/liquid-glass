module.exports = async ({ open }) => { 
 const see = async (p, n) => { await p.waitForTimeout(1300); const l = await p.evaluate(() => window.log); const a = l.find((x) => x[1]), b = a && l.slice(l.indexOf(a)).find((x) => !x[1]); console.log(n, 'pending', a && b ? b[2] - a[2] : '-', 'ms of 900') }
 let p; if (0) p = await open('Kept', { nogl: true, wait: 900 })
 for (const at of (process.env.AT ?? 'v6x,v7x,v8x,v9x,v10x,v11x,v12x,v13x').split(',')) { p = await open('One', { nogl: true, wait: 500, at }); await p.evaluate(() => { window.log = [] }); await p.locator('form button').first().click(); await see(p, at); await p.context().close() } }
