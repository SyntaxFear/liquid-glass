const T=process.argv[2]
module.exports=async({open,ok})=>{
 for(const q of ['faq','faq&q=long','faq&t=quick','faq&beside=1','faq&w=240','faq&beside=1&q=long','faq&q=short'])for(const o of [{phone:true},{width:900,height:700}])for(const dir of ['ltr','rtl']){
  const p=await open(q,{...o,dir,nogl:true});const m=await p.evaluate(()=>{const l=document.querySelector('[role=list]'),c=document.querySelector('[data-col]').getBoundingClientRect();const r=[...l.children].map(e=>e.getBoundingClientRect());return{page:document.documentElement.scrollWidth-document.documentElement.clientWidth,out:Math.round(Math.max(...r.map(x=>Math.max(x.right-c.right,c.left-x.left)))),pills:r.map(x=>x.width.toFixed(1)+'x'+x.height).join(' ')}})
  ok(q+' '+(o.width||390)+dir,m.page<=0&&m.out<=0,JSON.stringify(m));await p.context().close()}
}
