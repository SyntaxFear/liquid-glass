module.exports=async({open,ok,settle})=>{
 let p=await open('a/Addr',{nogl:true})
 const street=p.getByLabel('Street address'); await street.click(); await p.keyboard.type('mark',{delay:60}); await settle(p,600)
 ok('list opens under busy parent',await p.getByRole('option').count()===10,await p.getByRole('option').count())
 await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown');await settle(p,700)
 const hi=await p.evaluate(()=>{const a=document.activeElement;return document.getElementById(a.getAttribute('aria-activedescendant')??'')?.textContent})
 ok('highlight stays',/12 Market/.test(hi??''),hi)
 console.log('asks',JSON.stringify(await p.evaluate(()=>window.asked)))
 await p.keyboard.press('Enter');await settle(p,700)
 const vals=()=>p.$$eval('input',x=>x.map(i=>(i.name||'-')+'='+i.value)); console.log(await vals(), JSON.stringify(await p.evaluate(()=>window.addr?.at(-1))))
 ok('focus still in street',await street.evaluate(e=>e===document.activeElement))
 console.log((await p.locator('fieldset').ariaSnapshot()).slice(0,1500))
 // typing fast in city
 const city=p.getByLabel('City'); await city.click(); await city.fill(''); await p.keyboard.type('Los Angeles',{delay:15}); ok('city typed',await city.inputValue()==='Los Angeles',await city.inputValue())
 // country picker open under busy
 const c=p.getByLabel('Country'); await c.click(); await settle(p,400); await p.keyboard.type('ger',{delay:50}); await settle(p,500); console.log('opts',await p.getByRole('option').allTextContents()); await p.keyboard.press('Enter'); await settle(p,300); console.log(await vals())
 // error then retry
 await p.evaluate(()=>window.fail=1); await street.click(); await street.fill(''); await p.keyboard.type('marke',{delay:30}); await settle(p,500); console.log('err',await p.evaluate(()=>document.querySelector('[role=listbox]')?.parentElement?.innerText)); await p.evaluate(()=>window.fail=0); await p.keyboard.press('Enter'); await settle(p,500); console.log('after retry',await p.getByRole('option').count()); await p.done()
 p=await open('a/AddrLate',{nogl:true}); await p.evaluate(()=>window.set({country:'US',line1:'1 A',line2:null,city:'X',region:'CA',postalCode:'1'})); await settle(p,200); console.log(await p.$$eval('input',x=>x.map(i=>i.value)))
 await p.getByLabel('State').click(); await p.keyboard.type('N'); await p.evaluate(()=>window.give({US:[{value:'CA',label:'California'},{value:'NY',label:'New York'}]})); await settle(p,300); console.log('regions came', await p.$$eval('input',x=>x.map(i=>i.value)), await p.evaluate(()=>document.activeElement.tagName)); await p.done()
 p=await open('a/AddrForm',{nogl:true,width:400,lang:'de'}); console.log('wide',await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])); await p.getByRole('button',{name:'Send'}).click(); await settle(p,400); await p.screenshot({path:__dirname+'/af.png',fullPage:true}); await p.done()
 p=await open('a/Addr',{nogl:true,in:'Dialog'}); await p.getByLabel('Street address').click(); await p.keyboard.type('mark',{delay:40}); await settle(p,500); await p.keyboard.press('Escape'); await settle(p,400); ok('esc list only',await p.getByRole('option').count()===0&&await p.getByRole('dialog').count()===1,[await p.getByRole('option').count(),await p.getByRole('dialog').count()].join()); await p.done()
}
