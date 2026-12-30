module.exports=async({open,ok,settle,K,V})=>{const phone=V==='phone',t0=Date.now(),say=(...a)=>console.log(Math.round((Date.now()-t0)/1000)+'s',...a),p=await open('s/Record',{width:phone?390:1100,height:phone?844:860,touch:phone,theme:process.env.TH||'light',wait:2500});await K.count(p);say('there')
 const hit=async(l)=>{phone?await l.tap({force:true}):await l.click({force:true});say('.')},B=(n)=>p.getByRole('button',{name:n,exact:true})
 await hit(B('Boat'));await K.quiet(p,3);await p.screenshot({path:__dirname+'/recspot-'+V+'.png'});await hit(B('Done'))
 await hit(B('Other side'));await hit(B('Next song'));await hit(B('Into the bag'))
 if(!phone){const b=await p.getByAltText('The back of it').first().boundingBox();await p.mouse.move(b.x+90,b.y+90);await settle(p,1500);await p.screenshot({path:__dirname+'/reclens.png'})}
 await p.evaluate(()=>document.activeElement.blur());await K.live(p,'recgl-'+V+(process.env.TH||''));say('end');await p.done()}
