module.exports = async ({ open }) => {
 let p=await open('c',{theme:'dark',width:1000,height:900,nogl:true}); p.setDefaultTimeout(4000)
 const get=k=>p.evaluate(k=>[JSON.stringify(new FormData(document.querySelector('form')).getAll(k)),'shown '+[...document.querySelectorAll(`[data-h=${k}] input:not([type=hidden])`)].map(i=>i.value).join('/'),'open '+document.querySelectorAll('[role=listbox][data-open],[aria-expanded=true]').length,'focus '+(document.activeElement.closest('[data-h]')?.dataset.h??document.activeElement.tagName)].join(' '),k)
 const inp=k=>p.locator(`[data-h=${k}] input:not([type=hidden])`).last()
 const T=async(n,f)=>{try{console.log(n,await f()??'')}catch(e){console.log('ERR',n,e.message.slice(0,200))}}
 // as Chrome does it: focus(sim), keydown, value, input, keyup, change, blur(sim); the caret is in another field
 const fill=(k,v)=>p.evaluate(([k,v])=>{const i=[...document.querySelectorAll(`[data-h=${k}] input:not([type=hidden])`)].pop();const E=(C,t,b)=>i.dispatchEvent(new C(t,{bubbles:b}));E(FocusEvent,'focus',false);E(FocusEvent,'focusin',true);E(KeyboardEvent,'keydown',true);Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,v);E(Event,'input',true);E(KeyboardEvent,'keyup',true);E(Event,'change',true);E(FocusEvent,'blur',false);E(FocusEvent,'focusout',true)},[k,v])
 await inp('plain').click(); await p.keyboard.press('Escape')
 for(const [k,vs] of Object.entries({custom:['Niger','nig5','Atlantis'],async:['Niger','Atlantis'],asyncopts:['Georgia','Niger'],asynccustom:['Niger','Atlantis'],refuse:['Niger'],ctl:['TÜRKIYE','Türkiye'],multi:['Niger','Greece','Georgia'],multiasync:['Niger'],tags:['a, b'],tagsugg:['Niger']})) for(const v of vs) await T('fill '+k+' '+v,async()=>{await fill(k,v);await p.waitForTimeout(80);const a=await get(k);await p.waitForTimeout(1000);const b=await get(k);return a===b?a:a+' THEN '+b})
 // early Enter in async; submitted?
 await p.evaluate(()=>{window.n=0;addEventListener('submit',e=>{window.n++;e.preventDefault();e.stopImmediatePropagation()},true)})
 await p.click('button[type=reset]')
 for(const k of ['async','asynccustom','multiasync','plain']) await T('early enter '+k,async()=>{await p.evaluate(()=>window.n=0);await inp(k).click();await p.keyboard.press('Control+a');await p.keyboard.type('Niger');await p.keyboard.press('Enter');await p.waitForTimeout(60);const a=await get(k)+' submits '+await p.evaluate(()=>window.n);await p.waitForTimeout(900);const b=await get(k);await p.keyboard.press('Tab');await p.waitForTimeout(400);return a+' THEN '+b+' TAB '+await get(k)})
 // change of mind: chosen, edited, emptied
 await T('chosen Greece',async()=>{await inp('plain').click();await p.keyboard.press('Control+a');await p.keyboard.type('Greece');await p.keyboard.press('Tab');await p.waitForTimeout(300);return get('plain')})
 await T('backspace one, tab',async()=>{await inp('plain').click();await p.keyboard.press('End');await p.keyboard.press('Backspace');await p.keyboard.press('Tab');await p.waitForTimeout(300);return get('plain')})
 await T('emptied, tab',async()=>{await inp('plain').click();await p.keyboard.press('Control+a');await p.keyboard.press('Backspace');await p.keyboard.press('Tab');await p.waitForTimeout(300);return get('plain')})
 await p.context().close()
 for(const phone of [false,true]) for(const id of ['glass-search-basic','glass-editable-text-basic','glass-editable-text-save','glass-prompt-input-basic','glass-signature-pad-basic','glass-rich-text-editor-basic']) await T((phone?'phone ':'')+id,async()=>{p=await open(id,{theme:'dark',phone,nogl:true});p.setDefaultTimeout(3000);
  const L='Uluslararasılaştırılamayanlardan bir müşteri temsilcisi ile görüşmek istiyorum lütfen'
  if(id.includes('editable')) await p.locator('[data-stage] button').first().click()
  else if(id.includes('signature')) await p.getByRole('button',{name:/Type instead/}).click()
  else await p.locator('[data-stage] :is(input:not([type=hidden]):not([type=file]),textarea,[contenteditable]):visible').first().click()
  await p.waitForTimeout(400); await p.keyboard.type(L); await p.waitForTimeout(700); await p.screenshot({path:__dirname+'/m-'+(phone?'p-':'')+id+'.png'}); const w=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth].join('/')); await p.context().close(); return w})
}
