module.exports=async({open,ok})=>{const T=process.env.TAG
 for(const phone of process.env.GL?[false]:[true,false]){const p=await open('toasty',{theme:'dark',nogl:!process.env.GL,phone,width:640,height:420,deviceScaleFactor:1});p.setDefaultTimeout(process.env.GL?40000:5000)
 await p.getByRole('button',{name:'LongToast'}).click();await p.waitForTimeout(1600)
 const d=p.locator('[data-slot=toast-description]');const at=()=>d.evaluate(e=>{const t=e.closest('[data-slot=toast]')||e.closest('[data-glass-toast]');const b=t.getBoundingClientRect();return JSON.stringify({top:e.scrollTop,h:e.scrollHeight,c:e.clientHeight,toast:[b.x,b.y,b.right,b.bottom].map(Math.round),win:innerHeight})})
 const b=await d.boundingBox();await p.mouse.move(b.x+60,b.y+80);await p.mouse.wheel(0,90);await p.waitForTimeout(500);console.log(phone,await at());await p.screenshot({path:`R4.9b-${phone?'phone-':''}${T}.png`})
 ok('fits the window',JSON.parse(await at()).toast[3]<=JSON.parse(await at()).win);ok('scrolls',JSON.parse(await at()).top>0)
 if(phone){const c=await p.context().newCDPSession(p);const sw=async(x,y,dx,dy)=>{await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=10;i++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*i/10,y:y+dy*i/10}]});await p.waitForTimeout(16)}await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(700)}
  const t0=JSON.parse(await at()).top;await sw(200,400,0,-150);const t1=JSON.parse(await at()).top;ok('a finger scrolls it',t1>t0+50,`${t0} ${t1}`);await sw(150,300,220,0);ok('a finger takes it off sideways',await d.count()===0)}
 await p.context().close()}
}
