const L = require('./lib.cjs')
module.exports = async ({ open }) => { const p = await open('wind/App', { nogl: true, width: 1280, height: 860 }); const B=(n)=>p.getByRole('button',{name:n,exact:true}); await B('Curve').click(); await p.getByRole('textbox').click(); await p.keyboard.press('End'); await p.keyboard.type(' ');
 const s = async (w)=>console.log(w, await p.locator('p[role=status]').textContent(), '|', await p.getByRole('button',{name:/Send|Not sent|Sent/}).last().innerText())
 await B('Send').click(); for (const t of [300,600,800]) { await p.waitForTimeout(t); await s(t) }
 await p.getByRole('button',{name:/Send|Not sent/}).last().click(); for (const t of [300,600,800,3000]) { await p.waitForTimeout(t); await s(t) }
 await p.done() }
