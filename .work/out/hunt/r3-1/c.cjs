module.exports = async ({ open }) => {
 const p=await open('c',{theme:'dark',width:1000,height:900,nogl:true}); p.setDefaultTimeout(4000)
 const get=k=>p.evaluate(k=>[JSON.stringify(new FormData(document.querySelector('form')).getAll(k)),'shown '+[...document.querySelectorAll(`[data-h=${k}] input:not([type=hidden])`)].map(i=>i.value).join('/'),'open '+document.querySelectorAll('[role=listbox]').length].join(' '),k)
 const inp=k=>p.locator(`[data-h=${k}] input:not([type=hidden])`).last()
 const T=async(n,f)=>{try{console.log(n,await f())}catch(e){console.log('ERR',n,e.message.slice(0,200))}}
 const reset=async()=>{await p.keyboard.press('Escape');await p.mouse.click(3,3);await p.click('button[type=reset]');await p.waitForTimeout(150)}
 // typed whole name, tab, wait
 for(const k of process.env.K.split(',')) {
  for (const [t,way,pre] of [['niger','tab',60],['Niger','tab',900],['Atlantis','tab',900],['Atlantis','tab',60],['Niger','away',60],['Niger','enter',900],['Nige','esc',300]]) await T(`${k} ${t} ${way} ${pre}`,async()=>{
   await inp(k).click(); await p.keyboard.type(t,{delay:5}); await p.waitForTimeout(pre)
   if(way==='tab')await p.keyboard.press('Tab'); else if(way==='away')await p.mouse.click(3,3); else if(way==='esc')await p.keyboard.press('Escape'); else await p.keyboard.press('Enter')
   await p.waitForTimeout(150); const a=await get(k); await p.waitForTimeout(pre<900?900:250); const b=await get(k); await reset(); return a===b?a:a+'  THEN  '+b })
 }
}
