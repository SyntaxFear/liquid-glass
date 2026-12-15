const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const ids=(process.env.D).split(',')
module.exports=async({open,browser})=>{const f=[]
 for(const id of ids){const p=await open(id,{theme:'dark',width:640,height:620});const T=p.locator('[data-stage] :is([aria-haspopup],input[role=combobox])')
  try{if(/context/.test(id))await p.locator('[data-stage] svg').first().click({button:'right',position:{x:200,y:60}});else await T.nth(/filters/.test(id)?2:0).click({timeout:40000})
  const S=async n=>{const q=`${__dirname}/th-${id}-${n}.png`;await p.screenshot({path:q,animations:'allow'});f.push([id.slice(6)+' '+n,q])}
  await p.waitForTimeout(1600);await S('1dark')
  const sub=p.locator('[role=menu] [aria-haspopup=menu]').first(); if(await sub.count()){await sub.hover();await p.waitForTimeout(900)}
  await p.evaluate(()=>{document.documentElement.dataset.theme='light'});await p.waitForTimeout(1300);await S('2light')
  await p.keyboard.press('Escape');await p.waitForTimeout(300);await p.keyboard.press('Escape');await p.waitForTimeout(1400);await S('3shut')
  }catch(e){console.log(id,e.message.slice(0,150))} await p.context().close()}
 await L.montage(browser,`${__dirname}/S-${process.env.N}.png`,6,330,f)
}
