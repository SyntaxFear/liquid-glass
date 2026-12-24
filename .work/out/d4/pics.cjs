const T=process.env.TREE||'d4',S=T==='main'?'before':'after',D=__dirname+'/',th=process.env.TH||'dark',X=th==='dark'?'':'-light'
const Q=(process.env.Q||'').split(',')
module.exports=async({open})=>{const go=async(n,d,f,o={})=>{if(Q[0]&&!Q.includes(n))return;const p=await open('s:2:'+d,{theme:th,width:900,height:900,...o});if(f)await f(p);await p.waitForTimeout(500);await p.screenshot({path:D+`${n}-${S}${X}.png`,fullPage:true});await p.context().close()}
 await go('R4-5.1','reelsU',async p=>{await p.locator('input[data-type=hour]').focus();await p.keyboard.type('0930');await p.waitForTimeout(1500)},{height:420})
 await go('R4-5.2','pic2');await go('R4-5.2-max-h','pic2b');await go('R4-5.3','two');await go('R4-5.4','empty');await go('R4-4.2','nav',null,{height:420});await go('R4-6.2','size')}
