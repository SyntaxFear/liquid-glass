module.exports=async({open,ok,settle,K,V})=>{
 const p=await open('s/Counter',{width:390,height:844,touch:true,theme:'dark',wait:2000}); await K.count(p)
 const w=p.getByRole('group',{name:'This order'});await w.scrollIntoViewIfNeeded();await K.quiet(p);await p.screenshot({path:__dirname+'/pink-a.png'})
 const B=(n)=>p.getByRole('button',{name:n,exact:true});await B('Start').tap({force:true});await settle(p,800);await B('Stop').tap({force:true});await settle(p,300);await B('Reset').tap({force:true});await K.quiet(p,14);await p.screenshot({path:__dirname+'/pink-b.png'});await p.done()}
