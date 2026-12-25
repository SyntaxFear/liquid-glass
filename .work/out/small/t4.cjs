module.exports=async({open,ok})=>{
 let p=await open('glass-copy-button-places',{permissions:['clipboard-read','clipboard-write']}); const b=p.getByRole('button',{name:'Copy',exact:true}); console.log((await b.boundingBox()).width); await b.click()
 for(let i=0;i<6;i++){await p.waitForTimeout(250);console.log(JSON.stringify(await b.evaluate(e=>[e.getBoundingClientRect().width,e.offsetWidth,e.textContent,[...e.querySelectorAll('path')].map(x=>x.getAttribute('d').slice(0,12)+getComputedStyle(x).strokeDasharray+' '+getComputedStyle(x).strokeDashoffset)])))}
 await p.context().close()
 p=await open('glass-floating-action-button-extended'); const f=p.getByRole('button',{name:'Write'}), l=p.getByRole('list',{name:'Inbox'}); for(let k=0;k<2;k++){await l.evaluate((e,y)=>e.scrollTo(0,y),150+k*100); for(let i=0;i<4;i++){await p.waitForTimeout(500); console.log((await f.boundingBox()).width,await l.evaluate(e=>[e.scrollTop,JSON.stringify(e.getBoundingClientRect())]+''),JSON.stringify(await f.boundingBox()))}}
}
