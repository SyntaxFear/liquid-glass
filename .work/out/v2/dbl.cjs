module.exports=async({open,ok})=>{
 for(const phone of [false,true]){
 const p=await open('over',{theme:'dark',nogl:true,width:1000,height:800,phone});p.setDefaultTimeout(4000)
 const D=()=>p.locator('[role=dialog]:not([data-ending-style]),[role=alertdialog]:not([data-ending-style])').count()
 for(const n of ['Dialog','Sheet','Side','LongDialog','Alert','Tour','Leave','Popover']){
  const b=await p.getByRole('button',{name:n,exact:true}).first().boundingBox();const x=b.x+b.width/2,y=b.y+b.height/2
  for(const gap of [60,140,240]){
  if(phone){await p.touchscreen.tap(x,y);await p.waitForTimeout(gap);await p.touchscreen.tap(x,y)}else{await p.mouse.click(x,y);await p.waitForTimeout(gap);await p.mouse.click(x,y)}
  await p.waitForTimeout(700);ok(`${phone?'phone':'mouse'} ${n} ${gap}ms double click stays open`,await D()===1)
  if(['Dialog','Sheet'].includes(n)){ if(phone)await p.touchscreen.tap(4,4);else await p.mouse.click(4,4);await p.waitForTimeout(600);ok(`   ${n} a press on the dim then closes`,await D()===0)}
  for(let i=0;i<3&&await D();i++){await p.keyboard.press('Escape');await p.waitForTimeout(450)}}
 }
 // open, then at once a press on the dim elsewhere: closes
 {const b=await p.getByRole('button',{name:'Dialog',exact:true}).first().boundingBox();const t=phone?(x,y)=>p.touchscreen.tap(x,y):(x,y)=>p.mouse.click(x,y);await t(b.x+9,b.y+9);await p.waitForTimeout(120);await t(3,3);await p.waitForTimeout(600);ok('a quick press elsewhere on the dim closes',await D()===0)}
 await p.context().close()}
 for(const d of ['glass-command-dialog','glass-lightbox-basic','glass-dialog-basic','glass-dialog-alert','glass-sheet-basic']){const p=await open(d,{theme:'dark',nogl:true,width:1000,height:700});const b=await p.locator('[data-stage] button').first().boundingBox();await p.mouse.dblclick(b.x+b.width/2,b.y+b.height/2,{delay:20});await p.waitForTimeout(900);ok(d+' double click stays open',await p.locator('[role=dialog]:not([data-ending-style]),[role=alertdialog]:not([data-ending-style])').count()===1);await p.context().close()}
}
