const T=process.argv[2]
const M=()=>{const pill=document.querySelector('[role=tablist]'),pr=pill.getBoundingClientRect(),c=document.querySelector('[data-glass-carousel]').getBoundingClientRect(),dots=[...document.querySelectorAll('[data-glass-carousel-dot]')],at=dots.findIndex(d=>d.hasAttribute('data-selected')),d=dots[at]?.getBoundingClientRect();const btn=[...document.querySelectorAll('[data-glass-carousel-step],[data-glass-carousel-play]')].map(b=>b.getBoundingClientRect());const all=[pr,...btn]
 return{page:[document.documentElement.scrollWidth-document.documentElement.clientWidth],out:Math.round(Math.max(...all.map(r=>Math.max(r.right-c.right,c.left-r.left,r.bottom-c.bottom,c.top-r.top)))),pill:Math.round(pr.width)+'x'+Math.round(pr.height),btn:btn.map(b=>Math.round(b.width)).join(),at:at+1,n:dots.length,cur:d&&[Math.round(d.x+d.width/2-pr.x-pr.width/2),Math.round(d.y+d.height/2-pr.y-pr.height/2)].join(),edge:(()=>{const b=dots[0]?.parentElement,v=pr.height>pr.width,f=Math.abs(v?b.scrollTop:b.scrollLeft),m=v?b.scrollHeight-b.clientHeight:b.scrollWidth-b.clientWidth;return f<1||f>m-1})(),mask:dots[0]?.parentElement.style.maskImage?1:0,stops:dots.filter(d=>d.tabIndex===0).length}}
const mid=m=>m.edge||m.cur.split(',').every(x=>Math.abs(x)<=2)
module.exports=async({open,ok})=>{
 for(const [q,o] of [['car&n=7',{phone:true}],['car&n=12',{phone:true}],['car&n=12&play=1',{phone:true}],['car&n=24&play=1',{phone:true}],['car&n=60&at=30',{phone:true}],['car&n=60&play=1',{width:900}],['car&n=60&at=60',{phone:true,dir:'rtl'}],['car&n=24&own=1&play=1',{phone:true}],['car&n=12&v=1',{width:900}],['car&n=60&v=1&at=30&play=1',{phone:true}]]){
  const p=await open(q,{...o,nogl:true});const m=await p.evaluate(M);ok(T+' '+q+' '+(o.width||390),m.page[0]<=0&&m.out<=0&&(m.n<24||mid(m)),JSON.stringify(m))
  if(T==='n4'&&m.n>=24){
   const dot=p.locator('[data-glass-carousel-dot][data-selected]');await dot.focus();const v=/v=1/.test(q),nxt=v?'ArrowDown':'ArrowRight'
   for(const [k,w] of [['Home',1],['End',m.n],['Home',1],...Array(12).fill([o.dir==='rtl'?'ArrowLeft':nxt,0])])await p.keyboard.press(k),await p.waitForTimeout(w?1100:180);await p.waitForTimeout(1000)
   const a=await p.evaluate(M);ok(' keys',a.at===13&&mid(a),JSON.stringify(a))
   // press the furthest dot that is seen
   const hit=await p.evaluate(v=>{const b=document.querySelector('[role=tablist] > div').getBoundingClientRect();const ds=[...document.querySelectorAll('[data-glass-carousel-dot]')];let best=-1;ds.forEach((d,i)=>{const r=d.getBoundingClientRect();if(v?r.bottom<=b.bottom&&r.top>=b.top:r.right<=b.right&&r.left>=b.left)best=i});const r=ds[best].getBoundingClientRect();return[best+1,r.x+r.width/2,r.y+r.height/2]},v)
   await p.mouse.click(hit[1],hit[2]);await p.waitForTimeout(1500);const c=await p.evaluate(M);ok(' press dot '+hit[0],c.at===hit[0]&&mid(c),JSON.stringify(c))
   // resize
   if(!v){const s=p.viewportSize();await p.setViewportSize({width:s.width-50,height:s.height});await p.waitForTimeout(500);const r=await p.evaluate(M);ok(' narrower',r.out<=0&&r.at===hit[0]&&(!r.edge||r.at>10)&&mid(r),JSON.stringify(r))}
  }
  await p.context().close()}
}
