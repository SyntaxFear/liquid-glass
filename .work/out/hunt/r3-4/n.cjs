module.exports=async({open,ok})=>{
 for(const [d,sel] of [['glass-table-of-contents-pill','button:has-text("dough")'],['site','button:has-text("Getting there")']]){
 const p=await open(d,{theme:'dark',phone:true,deviceScaleFactor:1,width:390,height:600});p.setDefaultTimeout(9000)
 for(let k=0;k<2;k++){
 await p.evaluate(()=>{window.log=[];let l=performance.now(),t0=l,f=0;window.go=true;const r=()=>{const t=performance.now();f++;const b=[...document.querySelectorAll('[data-visible]')].map(e=>{const x=e.previousElementSibling;return (e.closest('[data-glass-popup],[popover]')?'pop':'page')+Math.round(e.getBoundingClientRect().height)+' over='+(x?x.scrollHeight-x.clientHeight:'?')});log.push([Math.round(t-t0),Math.round(t-l),b.join()]);l=t;if(window.go)requestAnimationFrame(r)};r()})
 const b=await p.locator(sel).first().boundingBox();await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await p.waitForTimeout(5000)
 const l=await p.evaluate(()=>{window.go=false;return log});console.log(d,k,'frames',l.length,'median',l.map(x=>x[1]).sort((a,b)=>a-b)[l.length>>1],'max',Math.max(...l.map(x=>x[1])));let prev;for(const x of l)if(x[2]!==prev){console.log('  ',x.join(' | '));prev=x[2]}
 await p.keyboard.press('Escape');await p.waitForTimeout(1500)}
 await p.context().close()}
}
