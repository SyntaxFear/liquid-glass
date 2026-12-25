process.env.BARS='1'
const D=__dirname+'/'
module.exports=async({open})=>{
 for(const [n,o] of [['full',{}],['row',{query:'m=row'}],['grid',{query:'m=grid'}],['phone',{phone:true}]]){
  const p=await open('c-chat',{theme:'dark',nogl:true,height:800,...o});p.setDefaultTimeout(5000)
  const box=()=>p.evaluate(()=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');return {top:Math.round(b.scrollTop),h:b.scrollHeight,c:b.clientHeight,w:b.clientWidth,sw:b.scrollWidth,end:Math.round(b.scrollHeight-b.clientHeight-b.scrollTop),page:document.documentElement.scrollWidth-innerWidth}})
  console.log(n,await box());await p.screenshot({path:D+'a-'+n+'-end.png'})
  let i=0;for(const d of [500,1000,1500,2200]){await p.evaluate(d=>{const b=document.querySelector('[data-slot=scroll-area-viewport]');b.scrollTop=b.scrollHeight-b.clientHeight-d},d);await p.waitForTimeout(500);await p.screenshot({path:D+'a-'+n+'-'+(i++)+'.png'})}
  console.log(n,await box());await p.context().close()
 }
}
