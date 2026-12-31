// parcel in real glass, light and dark; the diagram read again and again; parcels changed quickly; a Sheet left in the middle
module.exports = async (x) => { const { open, ok, settle } = x, { J, heard, keys, look, mid } = require('./lib.cjs')(x)
 const p = await open('pg/App', { width: 1280, height: 900 }); const s = () => p.locator('[data-s]').innerText()
 await p.getByRole('button', { name: 'Start the camera' }).click(); await p.evaluate(() => { window.cam = 'WR1002' }); await settle(p, 2600); await p.screenshot({ path: __dirname + '/pg1.png' })
 // scan again: another code
 await p.evaluate(() => { window.cam = 'WR1001' }); await p.getByRole('button', { name: 'Scan again' }).click(); await settle(p, 1800); console.log(await s()); await p.getByRole('button', { name: 'Night' }).click(); await settle(p, 900); await p.screenshot({ path: __dirname + '/pg2.png' })
 // download runs, another parcel is scanned
 await p.getByRole('button', { name: 'Label' }).click(); await settle(p, 400); await p.evaluate(() => { window.cam = 'WR1002' }); await p.getByRole('button', { name: 'Scan again' }).click(); await settle(p, 2500); console.log(await s(), J(await heard(p)))
 // sheet: write, leave with Escape, open again
 await p.getByRole('button', { name: 'Send elsewhere' }).click(); await settle(p, 900); const st = p.getByRole('dialog').getByRole('combobox', { name: /Street/ }); await st.fill('fail road'); await settle(p, 900); await p.screenshot({ path: __dirname + '/pg3.png' }); console.log(J(await look(p)))
 await p.keyboard.press('Escape'); await settle(p, 400); console.log('1 esc', J(await look(p))); await p.keyboard.press('Escape'); await settle(p, 900); console.log('2 esc', J(await look(p))); 
 await p.getByRole('button', { name: 'Send elsewhere' }).click(); await settle(p, 900); console.log('again', await st.inputValue(), await p.getByRole('dialog').getByRole('combobox', { name: /zone/ }).inputValue()); await p.keyboard.press('Escape'); await settle(p, 700); console.log(J(await look(p)))
 await p.done() }
