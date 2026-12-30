const h=require('./h.cjs');h.run(['g'],async({open,ok})=>{for(const s of ['Own','Iso','Free']){const p=await open('g/'+s,{width:760,height:520,nogl:true});
 const see=()=>p.evaluate(()=>{const h=[...document.querySelectorAll('h2')].map(e=>e.textContent)[0];return h+' | '+[...document.querySelectorAll('[role=option]')].map(b=>b.textContent+(b.ariaSelected=='true'?'*':'')).join(' ')+' | '+document.querySelector('input[name=t]').value})
 const day=(n)=>p.evaluate((n)=>{const b=[...document.querySelectorAll('[role=grid] button,[role=gridcell]')].filter(e=>/October/.test(e.ariaLabel||e.getAttribute('aria-label')||'')&&(e.getAttribute('aria-label')||'').includes(' '+n));b[0]?b[0].click():console.log('none',document.querySelector('[role=grid]').innerHTML.slice(0,600))},n)
 const time=(t)=>p.locator('[data-slot-time$="'+t+'"]').click(), w=(n)=>p.waitForTimeout(n)
 await time('09:00');await w(200);console.log(s,'press 9',await see());await p.getByRole('button',{name:'Next'}).click();await w(900);console.log(' next',await see())
 await p.getByRole('button',{name:'Next'}).click();await w(900);console.log(' next (none)',await see());await p.getByRole('button',{name:'Previous'}).click();await w(900);console.log(' prev',await see())
 await time('13:00');await w(300);console.log(' press 13',await see());await p.getByRole('button',{name:'Previous'}).click();await w(900);console.log(' prev',await see())
 if(s!='Free'){await p.evaluate(()=>window.v('2026-10-17T12:00'));await w(500);console.log(' set 17T12',await see());await day(16);await w(300);await p.evaluate(()=>window.v(null));await w(300);console.log(' look 16, null',await see());await p.evaluate(()=>window.v('2026-10-17T12:00'));await w(300);console.log(' again 17T12',await see())}
 if(s!='Iso'){await p.click('button[type=reset]');await w(400);console.log(' reset',await see())}
 await p.done()}})
