module.exports = async ({ open, ok, settle }) => { const J=JSON.stringify
 let p
 p=await open('p2b/Tilt',{nogl:true}); const c=p.locator('[data-tilt-card]'); await p.getByRole('combobox').click(); await settle(p,900); await p.getByRole('option',{name:'Why'}).hover(); await settle(p,900); ok('flat under an open list', await c.evaluate(e=>e.style.transform)===''); await p.getByRole('option',{name:'Why'}).click(); await settle(p,900); console.log(await p.getByRole('combobox').innerText(), await c.evaluate(e=>e.style.transform)); await p.done()
}
