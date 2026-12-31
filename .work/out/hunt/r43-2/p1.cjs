module.exports = async ({ open, ok, settle }) => { const J=JSON.stringify
 const heard = (p)=>p.evaluate(()=>{const h=window.heard;window.heard=[];return h})
 let p
 p = await open('p1/Work',{nogl:true}); const b=p.getByRole('button',{name:/Workspace/}); console.log(await b.evaluate(e=>[e.dataset.mine,e.title])); await b.click(); await settle(p,500); console.log(J(await p.getByRole('menu').innerText())); 
 await p.getByRole('menuitem',{name:'More'}).hover(); await settle(p,600); await p.getByRole('menuitem',{name:'Deep'}).click(); await settle(p,500); console.log(J(await heard(p)));
 for (const q of [{side:'top',align:'end'},{side:'right',align:'center'},{side:'left',align:'start'},{side:'start'},{side:'end'},{side:'bottom',align:'end',heading:null,addLabel:'Neu',label:'Team',tempo:'quick'},{compact:true},{variant:'plain'},{workspaces:[]},{workspaces:[],onAdd:undefined}]) { await p.evaluate((q)=>window.use(q),q); await settle(p,200); const t=p.locator('[data-mine]'); const r=await t.boundingBox(); await t.click(); await settle(p,500); const m=await p.getByRole('menu').boundingBox(); console.log(J(q),J(r),J(m),await t.getAttribute('aria-label'),J((await p.getByRole('menu').innerText()).slice(0,60))); await p.keyboard.press('Escape'); await settle(p,400) }
 await heard(p); await p.evaluate(()=>window.use({disabled:true})); ok('ws disabled', await p.locator('[data-mine]').isDisabled()); await p.done()

 p = await open('p1/Tilt',{nogl:true}); const c=p.locator('[data-tilt-card]'); const r=await c.boundingBox(); await p.mouse.move(r.x+10,r.y+10); await settle(p,800); console.log(await c.evaluate(e=>[e===window.el,e.style.transform]), await p.evaluate(()=>getComputedStyle(window.layer).transform)); await p.getByText('Night').click(); console.log(J(await heard(p)));
 await p.evaluate(()=>window.use({variant:'bare',className:'w-60 bg-red-300 p-5'})); await settle(p,300); await p.mouse.move(r.x+15,r.y+10); await settle(p,800); console.log(await c.evaluate(e=>[e===window.el,e.style.transform,getComputedStyle(e).borderRadius])); await p.done()
}
