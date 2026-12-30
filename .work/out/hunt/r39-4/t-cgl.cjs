module.exports=async({open,ok,settle,K,V})=>{
 const t0=Date.now(),say=(...a)=>console.log(Math.round((Date.now()-t0)/1000)+'s',...a),phone=V==='phone',p=await open('s/Clinic',{width:phone?390:1100,height:phone?844:700,touch:phone,theme:process.env.TH||'light',wait:100}); await K.count(p)
 const hit=(l)=>phone?l.tap():l.click()
 await settle(p,3500); const a=[];for(let i=0;i<(process.env.N??0);i++)a.push(await p.evaluate(async()=>{draws=0;await new Promise(r=>setTimeout(r,2000));return draws}));say('draws per 2 s',a)
 await hit(p.getByRole('radio',{name:'Bergen'})); await settle(p,1500)
 await hit(p.getByRole('gridcell',{name:/October 19/})); await settle(p,300); await hit(p.getByRole('option',{name:/9:30/})); await settle(p,300); await hit(p.getByRole('button',{name:'Book',exact:true})); await settle(p,2000); say('booked')
 await hit(p.getByRole('gridcell',{name:/October 22/})); await settle(p,300); await hit(p.getByRole('option',{name:/11:00/})); await settle(p,300)
 await settle(p,2000); say('ready')
 await K.live(p,'clinicgl-'+V+(process.env.TH||'')); say('end'); await p.done()}
