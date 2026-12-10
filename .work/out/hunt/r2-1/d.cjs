const D=__dirname+'/'
const ks='input,textarea,group,grouparea,native,select,combobox,multi,password,phone,number,numberstack,otp,tags,rich,sign'.split(',')
module.exports = async ({ open, ok }) => {
  let p = await open('f&cols=3&filled', { theme: 'dark', width: 1100, height: 1300, nogl:true })
  await p.addStyleTag({content:'main{max-width:1080px!important}'}); p.setDefaultTimeout(5000)
  const st=()=>p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-h]')].map(f=>[f.dataset.h,(f.hasAttribute('data-invalid')?'INV ':'')+(f.querySelector('[data-slot=field-error]')?.textContent??'')])))
  const val=()=>p.evaluate(()=>{const fd=new FormData(document.querySelector('form'));return JSON.stringify([...new Set(fd.keys())].map(k=>[k,fd.getAll(k).map(x=>String(x).slice(0,24)).join('|')]))})
  const act=()=>p.evaluate(()=>{const a=document.activeElement;return a===document.body?'body':(a.closest('[data-h]')?.dataset.h??'-')+' '+a.tagName+' '+(a.getAttribute('aria-label')??a.textContent.slice(0,14))+(a.getAttribute('aria-expanded')==='true'?' OPEN':'')})
  // label, edges, cursor
  for(const k of ks){ const out=[]
    await p.locator(`[data-h=${k}] [data-slot=field-label]`).first().click(); await p.waitForTimeout(80); out.push('label> '+await act()); await p.keyboard.press('Escape'); await p.waitForTimeout(250); await p.evaluate(()=>document.activeElement.blur())
    const b=await p.evaluate(k=>{const f=document.querySelector(`[data-h=${k}]`);const h=(f.querySelector('input:not([type=hidden]):not([aria-hidden=true]),textarea:not([aria-hidden=true]),select,[contenteditable]')??f).closest('[data-glass-host]')??f.querySelector('[data-glass-host]');const r=h.getBoundingClientRect();return [r.left,r.top,r.width,r.height]},k)
    for(const [n,x,y] of [['left',5,b[3]/2],['foot',b[2]/2,b[3]-4],['top',b[2]/2,3]]){ const X=b[0]+x,Y=b[1]+y; const cur=await p.evaluate(([x,y])=>getComputedStyle(document.elementFromPoint(x,y)).cursor,[X,Y]); await p.mouse.click(X,Y); await p.waitForTimeout(80); out.push(n+'('+cur+')> '+await act()); await p.keyboard.press('Escape'); await p.waitForTimeout(150); await p.evaluate(()=>document.activeElement.blur()) }
    console.log(k.padEnd(11),out.join(' ; ')) }
  console.log('after clicks',await val())
  // tab stops
  await p.evaluate(()=>{document.activeElement.blur();getSelection().removeAllRanges();scrollTo(0,0)}); await p.mouse.click(5,5); const t=[]; for(let i=0;i<60;i++){await p.keyboard.press('Tab');const a=await act();t.push(a);if(/Submit/.test(a))break}; console.log('TABS',t.join(' | '))
  await p.context().close()
}
