// TAG=before|after
const T=process.env.TAG,fs=require('fs');const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,ok,browser})=>{const shots=[];const N=process.env.N
 const snap=async(p,n)=>{const f=`${__dirname}/tmp-${T}-${shots.length}.png`;await p.screenshot({path:f});shots.push([n,f])}
 const frames=async(p,n,k,gap=60)=>{for(let i=0;i<k;i++){await snap(p,n+' '+i);await p.waitForTimeout(gap)}}
 for(const theme of (process.env.THEMES||'light,dark').split(',')){
 if(N==='2'){const p=await open('mine&x=search&g=1',{width:460,height:420,theme});await snap(p,'closed');await p.locator('input').click();await p.waitForTimeout(900);await snap(p,'droplets');await p.locator('input').pressSequentially('li');await frames(p,'opening',3,30);await p.waitForTimeout(2500);await snap(p,'open');await p.keyboard.press('Escape');await frames(p,'closing',3,60);await p.waitForTimeout(2500);await snap(p,'shut');await p.context().close()}
 if(N==='4'){const p=await open('mine&x=split&g=1',{width:560,height:420,theme});await snap(p,'rest');await p.getByRole('button',{name:'More options'}).nth(1).click();await frames(p,'opening',4,20);await p.waitForTimeout(2000);await snap(p,'open');await p.keyboard.press('Tab');await p.mouse.click(520,400);await frames(p,'closing',3,20);await p.waitForTimeout(1500);await snap(p,'shut');await p.context().close()}
 if(N==='11'){const p=await open('mine&x=fields&s=liquid'+(process.env.G?'&g=1':''),{width:780,height:620,theme});await snap(p,'rest');const f=p.getByRole('combobox').first();await f.click();await frames(p,'opening',4,20);await p.waitForTimeout(2000);await snap(p,'open');await p.mouse.click(770,610);await frames(p,'closing',3,20);await p.waitForTimeout(1500);await snap(p,'shut');await p.context().close()}
 }
 await L.montage(browser,`${__dirname}/${N}-${T}.png`,+process.env.COLS||4,+process.env.CW||460,shots);for(const [,f] of shots)fs.unlinkSync(f)}
