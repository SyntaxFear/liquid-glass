const D=__dirname+'/'
module.exports = async ({ open }) => {
 const T=async(n,f)=>{try{console.log(n,await f()??'')}catch(e){console.log('ERR',n,e.message.slice(0,200))}}
 for(const nogl of [true,false]){const p=await open('glass-search-basic',{theme:'dark',nogl});await p.locator('[data-stage] input').first().click();await p.waitForTimeout(400);await p.keyboard.type('Uluslararasılaştırılamayanlardan bir müşteri temsilcisi ile');await p.waitForTimeout(3000);await p.screenshot({path:D+'n-search-'+(nogl?'nogl':'gl')+'.png'});await p.context().close()}
 for(const loc of ['en-US','tr','sv']){const p=await open('g&cols=3&loc='+loc,{theme:'dark',width:1100,height:1100,nogl:true});p.setDefaultTimeout(4000);
  for(const t of {'en-US':['101620260930a','10/16/26 9:30 pm','1016261430'],tr:['161020260930','16.10.26 14:30'],sv:['202610160930','26-10-16 14:30']}[loc]) await T(loc+' datetime '+t,async()=>{await p.locator('[data-h=datetime] [role=group] input:not([type=hidden])').first().focus();await p.keyboard.type(t,{delay:25});await p.waitForTimeout(100);await p.keyboard.press('Tab');await p.mouse.click(3,3);await p.waitForTimeout(150);const r=await p.evaluate(()=>new FormData(document.querySelector('form')).get('datetime')+' shown '+[...document.querySelectorAll('[data-h=datetime] [role=group] input:not([type=hidden])')].map(i=>i.value||'_').join('/'));await p.click('button[type=reset]');await p.waitForTimeout(150);return r})
  await p.context().close()}
}
