const H=require('./h.cjs')
module.exports=async({open,browser})=>{
const look=(p)=>p.evaluate(()=>{const e=document.activeElement;return [e.tagName,...[...e.attributes].filter(a=>/^aria|role|value|placeholder/.test(a.name)).map(a=>a.name+'='+a.value)].join(' ')})
for(const [id,keys] of [['glass-color-picker-basic','Tab Enter ArrowDown ArrowRight Tab Tab ArrowRight'],['glass-image-cropper-basic','Tab ArrowRight Tab ArrowDown'],['glass-chart-basic','Tab ArrowRight'],['glass-date-picker-basic','Tab ArrowUp Tab'],['glass-rating-basic','Tab ArrowLeft Space']]){
 const p=await H.withRec(open,browser,id);const c=await p.context().newCDPSession(p);console.log('##',id)
 for(const k of keys.split(' ')){await p.keyboard.press(k);await p.waitForTimeout(500);console.log(k,'|',await look(p),'|',await H.focusAx(c));for(const e of await p.evaluate(()=>__take()))if(e[1]!='FOCUS')console.log('    ',e.join(' | '))}
 await p.context().close()}}
