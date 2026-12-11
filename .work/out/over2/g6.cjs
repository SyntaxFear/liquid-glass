const{measure}=require('/home/user/liquid-glass/.work/out/over2/lib2.cjs')
module.exports=async({open,ok})=>{for(const theme of ['light','dark']){const p=await open('glass-editable-text-save',{theme,deviceScaleFactor:2})
 await p.locator('main button').first().click({force:true});await p.waitForTimeout(800);await p.keyboard.press('Control+a');await p.keyboard.type('Packing');await p.keyboard.press('Enter')
 const pill=p.locator('main [role=alert] + [aria-hidden] > span').first();await pill.waitFor({timeout:20000});await p.waitForTimeout(700);const c=await pill.evaluate(e=>{const s=getComputedStyle(e);return[s.color,s.backgroundColor,s.opacity]});console.log(theme,JSON.stringify(c));ok(theme+' pill has its dense ground',/^rgb\(/.test(c[1]));const r=await pill.boundingBox();await p.screenshot({path:__dirname+`/s-pill-${theme}.png`,clip:{x:Math.max(0,r.x-40),y:r.y-60,width:420,height:200}})
 const n=await pill.evaluate(e=>null).catch(()=>1);await p.context().close()}}
