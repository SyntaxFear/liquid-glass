// the default look of whatever stands on the changed files, at rest and open: the same picture in both trees?
const T=process.env.TAG,fs=require('fs');const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
module.exports=async({open,browser})=>{fs.mkdirSync(`${__dirname}/same-${T}`,{recursive:true})
 const save=(p,n)=>p.screenshot({path:`${__dirname}/same-${T}/${n}.png`,animations:'allow',caret:'hide'})
 const off=[];for(const theme of ['light','dark']){const p=await open('off',{width:760,height:110,theme});const f=`${__dirname}/o-${theme}-${T}.png`;await p.screenshot({path:f});off.push([theme,f])
  if(theme=='light'){for(const n of ['A link','A link, off',"A router's Link, off",'A button, off']){await p.evaluate((n)=>{location.hash='';[...document.querySelectorAll('a,button')].find(e=>e.textContent===n).click()},n);console.log(n,'->',await p.evaluate(()=>location.hash))}}
  await p.context().close()}
 await L.montage(browser,`${__dirname}/3-${T}.png`,1,760,off);for(const [,f] of off)fs.unlinkSync(f)
 for(const theme of ['light','dark']){
 for(const [x,act] of [['fields&g=1',(p)=>p.getByRole('combobox').first().click()],['fields&s=frosted&g=1',null],['split&g=1',(p)=>p.getByRole('button',{name:'More options'}).first().click()],['searchclear&g=1',async(p)=>{await p.locator('input').click();await p.waitForTimeout(900);await p.locator('input').pressSequentially('li')}]]){
  const p=await open('mine&x='+x,{width:780,height:620,theme});await p.waitForTimeout(2500);const n=x.replace(/\W/g,'')+theme;await save(p,n+'-rest');if(act){await act(p);await p.waitForTimeout(3500);await save(p,n+'-open')}await p.context().close()}}
}
