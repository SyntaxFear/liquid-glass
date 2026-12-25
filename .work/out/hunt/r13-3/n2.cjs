const {left}=require(__dirname+'/u.cjs')
module.exports=async({open})=>{
 for(const vt of (process.env.VT??'0,1').split(',')){
  console.log('#### view transitions',vt)
  const p=await open('App&'+(vt==='1'?'vt=1':'x=1'),{nogl:true,theme:'dark',width:1280,height:900});p.setDefaultTimeout(4000);const w=(n)=>p.waitForTimeout(n)
  const t=async(n,f)=>{try{await f()}catch(e){console.log('  STEP',n,e.message.split('\n').slice(0,3).join(' ')+(/[^\n]*intercepts.*/.exec(e.message)?.[0]??''))}}
  const vis=(r,n)=>p.getByRole(r,{name:n,exact:true}).and(p.locator(':visible')).last()
  const fresh=async()=>{await p.evaluate(()=>go('/things'));await w(700)}
  const check=async(n)=>{const s=await left(p),j=JSON.parse(s);const bad=j.seen.length||j.inert.length||j.hid||j.of!=='visible/visible/auto'||j.h1!=='Home page';let c='';try{await p.getByRole('link',{name:'nav /things'}).first().click({timeout:1500});await w(400);c=await p.locator('main').innerText().then(t=>/dialog/.test(t))}catch(e){c='NOT CLICKABLE '+(/[^\n]*intercepts.*/.exec(e.message)?.[0]??'')};console.log(bad||c!==true?'BAD':'ok ',n,bad||c!==true?s:'focus '+j.focus,c)}
  // opened and left from inside; opened and left by the back button; left while it is still opening; left while it closes
  for(const k of ['dialog','sheet','popover','menu','popconfirm','tooltip','hover','Kind']){
    const trig=()=>k==='Kind'?p.getByRole('combobox',{name:'Kind'}):p.locator('main').getByRole(/tooltip|hover/.test(k)?'link':'button',{name:k,exact:true})
    const start=()=>/tooltip|hover/.test(k)?trig().hover():trig().click()
    if(!/tooltip|hover|Kind/.test(k))await t(k+' in',async()=>{await fresh();await start();await w(900);await p.getByText('leave',{exact:true}).and(p.locator(':visible')).last().click();await w(1600);await check(k+' from inside')})
    if(/tooltip|hover/.test(k))await t(k+' in',async()=>{await fresh();await start();await w(1200);await trig().click();await w(1200);await check(k+' click')})
    await t(k+' back',async()=>{await fresh();await start();await w(1200);await p.evaluate(()=>go('/'));await w(1200);await check(k+' by address')})
    await t(k+' opening',async()=>{await fresh();await start();await w(60);await p.evaluate(()=>go('/'));await w(1200);await check(k+' while opening')})
    await t(k+' closing',async()=>{await fresh();await start();await w(900);await p.keyboard.press('Escape');await w(50);await p.evaluate(()=>go('/'));await w(1200);await check(k+' while closing')})
  }
  await p.context().close()
 }
}
