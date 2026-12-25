process.env.BARS='1'
const T=process.env.T,W=(process.env.W||'').split(','),TH=process.env.TH||'dark'
module.exports=async({open})=>{
 const O={theme:TH,width:560,height:420}
 const S=async(p,n,sel='[data-stage]')=>{await p.waitForTimeout(900);const b=await p.locator(sel).first().boundingBox();const v=p.viewportSize();await p.screenshot({path:`${__dirname}/${n}-${T}${TH==='light'?'-light':''}.png`,clip:{x:Math.max(0,b.x),y:Math.max(0,b.y),width:Math.min(b.width,v.width-b.x),height:Math.min(b.height,v.height-b.y)}})}
 const J={
 'R1.2':async()=>{const p=await open('fo',{...O,width:900,height:640});for(const k of ['many','tags'])await p.evaluate(k=>{const i=[...document.querySelectorAll(`[data-h=${k}] input:not([type=hidden])`)].filter(i=>i.offsetWidth>5).pop();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,k==='many'?'Beta':'harbour');i.dispatchEvent(new Event('input',{bubbles:true}))},k);await p.waitForTimeout(800);await S(p,'R1.2')},
 'R1.5':async()=>{const p=await open('f&only=combobox,multi&cols=2',O);for(const k of ['combobox','multi']){await p.locator(`[data-h=${k}] input:visible`).last().click();await p.keyboard.type('Beta');await p.waitForTimeout(300);await p.keyboard.press('Tab');await p.waitForTimeout(500)}await p.mouse.click(5,5);await S(p,'R1.5')},
 'R1.6':async()=>S(await open('f&only=textarea,rich&filled&disabled&cols=1',{...O,height:560}),'R1.6'),
 'R1.7':async()=>S(await open('long&ph&cols=2',{...O,width:760,height:2600,nogl:true}),'R1.7','[data-h=rich]'),
 'R1.8':async()=>{const p=await open('long&ph&cols=2',{...O,width:760,height:2600,nogl:true});await S(p,'R1.8-number','[data-h=number]');await S(p,'R1.8-password','[data-h=password]')},
 'R1.4':async()=>S(await open('long&cols=2',{...O,width:760,height:2600,nogl:true}),'R1.4','[data-h=select]'),
 'R2.3':async()=>{const p=await open('sl',O);await S(p,'R2.3')},
 'R2.2':async()=>{const p=await open('glass-filters-views',{...O,width:760,height:560});await p.getByRole('radio',{name:/Amara/}).click();await p.waitForTimeout(500);await p.locator('[data-glass-chip] button[aria-haspopup=menu]',{hasText:'is under'}).first().click();await p.waitForTimeout(700);await p.getByRole('menuitemradio',{name:'is between'}).click();await p.waitForTimeout(900);await S(p,'R2.4');await p.keyboard.press('Escape');await p.waitForTimeout(500);await S(p,'R2.2')},
 'R2.5':async()=>{const p=await open('fi',{...O,width:760,height:700});await p.getByRole('button',{name:'Filter',exact:true}).click();await p.waitForTimeout(700);await p.getByRole('menuitem',{name:'Owner'}).click();await p.waitForTimeout(900);await p.keyboard.type('qqq');await p.waitForTimeout(900);await p.screenshot({path:`${__dirname}/R2.5-${T}.png`})},
 'R2.6':async()=>{const p=await open('glass-filters-views',{...O,width:760,height:560});await p.getByRole('radio',{name:/Amara/}).click();await p.waitForTimeout(500);await p.locator('[data-glass-chip] button[aria-haspopup=dialog]',{hasText:'3'}).first().click();await p.waitForTimeout(700);await p.keyboard.type('0');await p.keyboard.press('Escape');await p.waitForTimeout(600);await S(p,'R2.6')},
 'R2.7':async()=>{for(const id of ['color-picker','emoji-picker','popconfirm']){const p=await open(`glass-${id}-basic`,{...O,nogl:true});await p.keyboard.press('Tab');console.log(id,await p.evaluate(()=>{const c=getComputedStyle(document.activeElement);return [document.activeElement.hasAttribute('data-glass-host'),c.outline,c.outlineOffset,c.boxShadow.slice(0,90)]}));await S(p,'R2.7-'+id)}},
 }
 for(const k of W){try{await J[k]()}catch(e){console.log(k,e.message.slice(0,300))}}
}
