module.exports=async({open,ok,settle,K,V})=>{
 const phone=V==='phone',t0=Date.now(),say=(...a)=>console.log(Math.round((Date.now()-t0)/1000)+'s',...a),p=await open('s/Counter',{width:phone?390:1100,height:phone?844:700,touch:phone,theme:process.env.TH||'light',wait:2500,lang:'en#'+encodeURIComponent(JSON.stringify({name:'mi',sum:7,orders:[{name:'jo',sum:3}],laps:[998,780]}))}); await K.count(p);say('there')
 const hit=async(l)=>{phone?await l.tap({force:true}):await l.click({force:true});say('.')}, B=(n)=>p.getByRole('button',{name:n,exact:true}),kb=p.getByRole('group',{name:'Keyboard'}),ca=p.getByRole('group',{name:'Calculator'})
 await hit(p.getByRole('textbox'));
 await hit(B('Start'));await settle(p,900);await hit(B('Lap'));await hit(B('Stop'));await hit(kb.getByText('order'));await hit(B('Reset'));await hit(B('Done').first());
 await p.evaluate(()=>document.activeElement.blur());await K.live(p,'countergl-'+V+(process.env.TH||''));say('end');await p.done()}
