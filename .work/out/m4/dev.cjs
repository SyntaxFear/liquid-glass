const wait=ms=>new Promise(r=>setTimeout(r,ms))
module.exports=async({open,ok})=>{
 { const p=await open('z-sort',{nogl:true}); ok('development build',await p.evaluate(async()=>{const s=[...document.scripts].map(x=>x.src).concat(performance.getEntriesByType('resource').map(r=>r.name)).filter(u=>/\.js/.test(u));for(const u of new Set(s))if((await (await fetch(u)).text()).includes('react-dom-client.development'))return true;return false})); await p.context().close() }
 const go=async(id,o,fn)=>{const p=await open(id,{nogl:true,...o});const logs=[];p.on('console',m=>/error|warning/.test(m.type())&&logs.push(m.text().slice(0,300)));await fn(p);await wait(600);console.log(id,'console:',logs.length?logs:'none');await p.context().close()}
 await go('z-lay',{},async p=>{for(const j of ['names(w=>w.slice(1))','names(w=>w.slice(0,-1))','names([])','names(["Kofi"])']){await p.evaluate(j);await wait(200)}})
 await go('z-lay&att=1',{},async p=>{for(const j of ['names(w=>w.slice(1))','names([])']){await p.evaluate(j);await wait(200)}})
 await go('z-sort',{},async p=>{for(const j of ['rows(w=>w.slice(1))','rows(w=>w.slice(1))','rows([])']){await p.evaluate(j);await wait(100)}})
 await go('z-table&n=7',{},async p=>{for(const j of ['rows(w=>w.slice(1))','rows(w=>w.slice(1))','rows([])']){await p.evaluate(j);await wait(100)}})
 await go('z-tree',{},async p=>{await p.getByRole('treeitem',{name:'Row a'}).focus();await p.keyboard.press('Alt+Shift+ArrowRight')})
 await go('glass-item-basic',{},async p=>{await p.locator('[data-glass-item-more]').first().click();await wait(400);await p.getByRole('menuitem',{name:'Archive'}).click();await wait(500);ok('item gone',await p.locator('[data-glass-item-row]').count()===3)})
 await go('glass-multi-select-basic',{},async p=>{const b=p.getByRole('button',{name:/^Remove/});while(await b.count()){await b.first().click();await wait(250)}})
 for(const id of ['glass-tags-input-basic','glass-filters-basic','glass-message-basic','glass-kanban-basic','glass-sortable-list-group']) await go(id,{},async()=>{})
}
