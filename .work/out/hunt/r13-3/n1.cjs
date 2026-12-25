const {left}=require(__dirname+'/u.cjs')
module.exports=async({open})=>{
  const touch=!!process.env.TOUCH
  const p=await open('App',{nogl:true,theme:'dark',width:touch?390:1280,height:844,touch});p.setDefaultTimeout(4000);const w=(n)=>p.waitForTimeout(n)
  const t=async(n,f)=>{try{await f()}catch(e){console.log('  STEP',n,e.message.split('\n').slice(0,3).join(' ')+(/intercepts.*/.exec(e.message)?.[0]??''))}}
  const L=async(n)=>console.log(n,await left(p))
  const vis=(r,n)=>p.getByRole(r,{name:n,exact:true}).and(p.locator(':visible')).last()
  await L('start')
  // layout: something open with links in it
  for(const [n,trig,item,role] of [['menu','Lay menu','menu /slow','menuitem'],['navmenu','More','more /slow','link'],['pop','Lay pop','pop /slow','link'],['cmd','Cmd','Go /slow','option'],...(touch?[['sidebar','Toggle sidebar','side /slow','link'],['navbar','Menu','nav /slow','link']]:[['sidebar','','side /slow','link'],['navbar','','nav /slow','link']])]){
    await t(n,async()=>{await p.evaluate(()=>go('/'));await w(400);if(trig)await vis('button',trig).click();await w(900);await vis(role,item).click();await w(500);await L(n+' +500');await w(2000);await L(n+' end');})
  }
  await p.context().close()
}
