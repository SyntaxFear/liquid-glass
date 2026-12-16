module.exports=async({open,ok})=>{
 let p; const inp=k=>p.locator(`[data-h=${k}] input:visible`).last()
 const st=k=>p.evaluate(k=>{const f=document.querySelector(`[data-h=${k}]`),i=[...f.querySelectorAll('input:not([type=hidden])')].filter(i=>i.offsetWidth>5).pop();return [new FormData(document.querySelector('form')).getAll(k).filter(Boolean).join('+'),i.value,document.querySelectorAll('[role=option]').length].join('|')},k)
 const T=async(n,k,w,ms)=>{await p.waitForTimeout(ms);const g=await st(k);ok(n,g===w,g+' / '+w)}
 const F=()=>open('fo',{theme:'dark',width:1100,height:900,nogl:true})
 p=await F();await inp('load').click();await p.keyboard.type('Beta');await p.keyboard.press('Tab');await T('waits','load','|Beta|0',300);await T('then chosen','load','b|Beta|0',900)
 p=await F();await inp('load').click();await p.keyboard.type('Beta');await p.keyboard.press('Tab');await p.waitForTimeout(200);await inp('load').click();await p.keyboard.type('Gam');await p.waitForTimeout(1200);await p.keyboard.press('Escape');await T('came back first','load','||0',500)
 p=await F();await inp('load').click();await p.keyboard.type('zzz');await p.keyboard.press('Tab');await T('nothing found','load','||0',1300)
 p=await F();for(const [t,w] of [['zebra','zebra||0'],['night','zebra+night||0']]){await inp('tagsug').click();await p.keyboard.type(t);await p.waitForTimeout(200);await p.keyboard.press('Tab');await T('tags left '+t,'tagsug',w,600)}
 await inp('input').click();await p.evaluate(()=>{const i=document.querySelector('[data-h=tagsug] [data-input-group-lines]>input');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,'boat');i.dispatchEvent(new Event('input',{bubbles:true}))});await T('tags filled','tagsug','zebra+night+boat||0',600)
 await inp('tags').click();await p.keyboard.type('a,b,c');await T('tags typed','tags','a+b|c|0',300)
 p=await open('hy',{theme:'dark',nogl:true});await p.waitForTimeout(500);const g=await p.evaluate(()=>JSON.stringify([...new FormData(document.querySelector('form'))]));ok('hydrated tags',g.includes('"tags","harbour"'),g)
}
