module.exports=async({open,ok,settle,K,V})=>{const phone=V==='phone',gl=!process.env.NOGL,p=await open('s/Team',{width:phone?390:1100,height:phone?844:800,touch:phone,theme:process.env.TH||'light',wait:gl?3500:900,nogl:!gl,quiet:true}),hit=(l)=>phone?l.tap({force:gl}):l.click({force:gl})
 const f=p.getByRole('region',{name:'Activity'}),bell=p.getByRole('button',{name:/^Notifications/}),go=p.getByRole('button',{name:'Go on'}),txt=async(l)=>(await l.innerText()).replace(/\s+/g,' ')
 const step=async(n,g)=>{try{await g()}catch(e){ok(n+' ran',false,e.message.slice(0,400))}}
 console.log(await txt(f));


 await step('go on',async()=>{for(let i=0;i<2;i++){await hit(go);await settle(p,400)}await settle(p,500);console.log('held',await f.getByRole('button').allInnerTexts(),await bell.getAttribute('aria-label'));await p.screenshot({path:__dirname+'/team1-'+V+'.png'});await hit(bell);await settle(p,1000);await p.screenshot({path:__dirname+'/team2-'+V+'.png'});console.log(await txt(p.getByRole('dialog').first()));await p.keyboard.press('Escape');await settle(p,900);console.log('toasts left',await p.locator('[data-slot*=toast]').count(),await bell.getAttribute('aria-label'),await p.evaluate(()=>news.map(x=>x.read)));await hit(f.getByRole('button',{name:/new/}).first());await settle(p,900);console.log('shown',await txt(f))})
 await p.screenshot({path:__dirname+'/team3-'+V+'.png',fullPage:true});ok('wide',await K.wide(p)===0);await p.done()}
