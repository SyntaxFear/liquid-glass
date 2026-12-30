module.exports=async({open,ok,settle,K,V})=>{const p=await open('s/Counter',{width:1100,height:700,wait:3000});await K.count(p);await settle(p,4000)
 const D=async(n,k)=>{const a=[];for(let i=0;i<k;i++)a.push((await p.evaluate(async()=>{draws=pics=0;await new Promise(r=>setTimeout(r,2000));return [draws,pics]})).join('/'));console.log(n,a.join(' '))}
 await D('loaded',3);const B=(n)=>p.getByRole('button',{name:n,exact:true});await B('Start').click();await p.mouse.move(5,5);await D('runs',8);await B('Lap').click();await p.mouse.move(5,5);await D('after a lap',6);await p.done()}
