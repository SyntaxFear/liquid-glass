const D=__dirname
module.exports=async({open})=>{
 const shot=async(id,o,sel,name,keys=[],tab=true)=>{try{const p=await open(id,o);if(tab)await p.keyboard.press('Tab');if(sel)await p.locator(sel).first().focus();for(const k of keys){await p.keyboard.press(k);await p.waitForTimeout(600)}await p.waitForTimeout(500);const b=await p.evaluate(()=>{const b=document.activeElement.getBoundingClientRect();return [b.x,b.y,b.width,b.height,getComputedStyle(document.activeElement).boxShadow.slice(0,160),getComputedStyle(document.activeElement).outline]});console.log(name,b.slice(4));const x=Math.max(0,b[0]-20),y=Math.max(0,b[1]-20);await p.screenshot({path:`${D}/gl-${name}.png`,clip:{x,y,width:Math.min(b[2]+40,400),height:Math.min(b[3]+40,330)}});await p.context().close()}catch(e){console.log(name,e.message.slice(0,100))}}
 await shot('glass-copy-button-basic',{theme:'dark'},null,'button-dark')
 await shot('glass-alert-basic',{theme:'dark'},null,'soft-dark')
 await shot('glass-navigation-menu-basic',{theme:'light'},null,'nav',['Enter','ArrowDown','End'])
 await shot('glass-emoji-picker-basic',{theme:'light'},null,'emoji',['Enter','Tab','Tab'])
}
