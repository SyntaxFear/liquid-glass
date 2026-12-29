const act=p=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.name||e.textContent||'').slice(0,40)+' '+(e.getAttribute('role')||'')})
const dl=p=>p.evaluate(()=>[...document.querySelectorAll('[role=dialog],[role=menu],[role=listbox],[role=alertdialog]')].filter(e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true})).map(e=>(e.getAttribute('role')+':'+(e.getAttribute('aria-label')||e.textContent).slice(0,24))))
const say=(...a)=>console.log(...a.map(x=>typeof x==='string'?x:JSON.stringify(x)))
const T={
async shop({open,ok}){const p=await open('apps/Shop',{width:1100,height:850,nogl:true});const w=ms=>p.waitForTimeout(ms)
 await p.getByRole('button',{name:/add to cart/i}).nth(2).click();await w(900);say('toast',await p.locator('[data-slot*=toast]').count());
 await p.getByRole('button',{name:'Open',exact:true}).click();await w(900);say('open',await dl(p),await act(p))
 const s=p.getByRole('dialog');say((await s.innerText()).replace(/\n/g,'|').slice(0,400));await p.screenshot({path:__dirname+'/pic/cart.png'})
 await s.getByRole('button',{name:/increase|more|plus/i}).first().click();await w(500);say('after +',(await s.innerText()).replace(/\n/g,'|').slice(0,200),await dl(p))
 say(await s.getByRole('button',{name:/remove/i}).evaluateAll(b=>b.map(e=>e.getAttribute('aria-label')+Math.round(e.getBoundingClientRect().width))));await s.getByRole('button',{name:/remove enamel/i}).first().click();await w(700);say('after remove',await act(p),await dl(p));
 await p.keyboard.press('Escape');await w(700);say('esc',await dl(p),await act(p),await p.locator('[data-slot=toast]').count())
 await p.getByRole('button',{name:/^Cart/}).click();await w(700);await p.getByRole('dialog').getByRole('button',{name:/checkout|check out/i}).click();await w(1500);
 say('checkout',await dl(p),await act(p),await p.evaluate(()=>[scrollY,document.getElementById('checkout').getBoundingClientRect().top]));
 await p.getByRole('button',{name:'Pay',exact:true}).click();await w(900);say('errs',await act(p),await p.evaluate(()=>[...document.querySelectorAll('[data-invalid]')].length));await p.screenshot({path:__dirname+'/pic/errs.png'})
 await p.getByLabel('Email').fill('a@b.co');await p.getByLabel('Phone').last().fill('4155552671');await p.getByLabel('Street address').fill('1 Main St');await p.getByLabel('City').fill('Austin');const st=p.locator('input[name="shipping.region"]');await st.click();await st.fill('Tex');await w(500);await p.keyboard.press('Enter');await w(400);await p.getByLabel('ZIP code').fill('78701');
 await p.getByRole('combobox',{name:/Delivery/}).click().catch(()=>p.getByRole('button',{name:/Delivery/}).click());await w(700);await p.getByRole('option',{name:'Express'}).click();await w(500)
 await p.locator('input[autocomplete="cc-number"]').click();await p.keyboard.type('42424242424242421234123');await w(300);
 await p.keyboard.press('Enter');await w(1800);say('sent',await p.locator('#sent').textContent(),await dl(p),await act(p));await p.screenshot({path:__dirname+'/pic/paid.png'})
 await p.keyboard.press('Escape');await w(600);say('closed',await dl(p),await act(p))
 await p.getByRole('button',{name:'Start over'}).click();await w(600);say('reset',await p.evaluate(()=>[...new FormData(document.querySelector('form'))].map(x=>x.join('='))));await p.done()},
async shell({open,ok}){const p=await open('apps/Shell',{width:1100,height:800,nogl:true});const w=ms=>p.waitForTimeout(ms)
 const say2=async n=>say(n,await dl(p),await act(p))
 await p.keyboard.press('Control+k');await w(600);await say2('ctrl k');await p.keyboard.type('sett');await w(300);await p.keyboard.press('Enter');await w(900);await say2('settings from palette')
 await p.getByRole('button',{name:/Keys|Ctrl|record/i}).last().click().catch(e=>say('no rec'));await w(300);await say2('rec');await p.keyboard.press('Control+k');await w(600);await say2('ctrl k in recorder')
 await p.getByRole('dialog').getByRole('combobox',{name:'Country'}).click();await w(600);await say2('country');await p.keyboard.press('Escape');await w(500);await say2('esc1');await p.keyboard.press('Escape');await w(500);await say2('esc2')
 if(0){await p.keyboard.press('Escape');await w(500);await say2('esc3')}
 await p.keyboard.press('Control+Shift+L');await w(700);say('toast',await p.locator('[data-slot=toast]').allInnerTexts());
 await p.getByRole('button',{name:/notif/i}).first().click();await w(700);await say2('bell');await p.keyboard.press('Control+k');await w(700);await say2('ctrl k over bell');await p.keyboard.press('Escape');await w(700);await say2('esc');await p.keyboard.press('Escape');await w(700);await say2('esc')
 await p.getByRole('button',{name:/Ana Beridze/}).last().click();await w(600);await say2('user');await p.keyboard.press('Control+k');await w(700);await say2('ctrl k over user');await p.keyboard.press('Escape');await w(600);await say2('esc');await p.keyboard.press('Escape');await w(600);await say2('esc')
 await p.getByRole('button',{name:/Ana Beridze/}).last().click();await w(600);await p.getByRole('menuitem',{name:'Settings'}).click();await w(800);await say2('settings from menu');await p.keyboard.press('Escape');await w(700);await say2('esc back')
 await p.mouse.wheel(0,500);await w(500)
 await p.keyboard.press('Escape');await w(500);await p.getByRole('button',{name:'More',exact:true}).click();await w(500);await p.getByRole('menuitem',{name:'Close'}).click();await w(900);await say2('closed tab from inside');say(await p.getByRole('tab').allInnerTexts(),await p.getByRole('tab',{selected:true}).allInnerTexts())
 await p.keyboard.press('Control+b');await w(700);say('folded',await p.locator('[data-sidebar-folded]').count());await p.done()}}
Object.assign(T,{
async settings({open,ok}){const p=await open('apps/Settings',{width:1100,height:1100,nogl:true});const w=ms=>p.waitForTimeout(ms);const fd=()=>p.evaluate(()=>[...new FormData(document.querySelector('form'))].map(x=>x.join('=')).join(' & '))
 say('start',await fd())
 for(const l of ['Name','Country','City','Time zone','Teams','Font','Department','Billing month','Due','Starts at','Number plate','Open search','Seats','Accent','Cover']){await p.locator('label',{hasText:new RegExp('^'+l+'$')}).first().click();await w(250);say('label',l,'->',await act(p),await dl(p));await p.keyboard.press('Escape');await w(300)}
 await p.getByRole('button',{name:'Save'}).click();await w(900);say('invalid',await p.evaluate(()=>[...document.querySelectorAll('[data-slot=field][data-invalid]')].map(e=>e.innerText.split('\n')[0])),await act(p));await p.screenshot({path:__dirname+'/pic/serr.png'})
 await p.getByRole('combobox',{name:'Country'}).fill('geor');await w(400);await p.keyboard.press('Enter');await p.getByRole('combobox',{name:'City'}).fill('bat');await w(400);await p.keyboard.press('Enter');await w(300)
 await p.locator('label',{hasText:/^Billing month$/}).click();await w(200);await p.keyboard.press('Enter');await w(700);say('month',await act(p),await dl(p));await p.keyboard.press('m');await w(200);say(await act(p));await p.keyboard.press('Enter');await w(600);
 await p.locator('label',{hasText:/^Due$/}).click();await p.keyboard.type('02142027');await w(300);await p.locator('label',{hasText:/^Starts at$/}).click();await p.keyboard.type('0230p');await w(300);await p.locator('label',{hasText:/^Number plate$/}).click();await p.keyboard.type('ab123cd');
 say('before',await fd());await p.keyboard.press('Enter');await w(1200);say('sent',await p.locator('#sent').textContent());await p.screenshot({path:__dirname+'/pic/sset.png'})
 await p.getByRole('button',{name:'Undo'}).click();await w(700);say('reset',await fd());await p.screenshot({path:__dirname+'/pic/sreset.png'});await p.done()},
async music({open,ok}){const p=await open('apps/Music',{width:1100,height:900,nogl:true});const w=ms=>p.waitForTimeout(ms);const st=()=>p.evaluate(()=>{const a=document.querySelector('audio');return [a.paused,+a.currentTime.toFixed(1),document.querySelector('[data-slot*=lyrics] [aria-current],[aria-current=true],[aria-current=time]')?.textContent]})
 await p.getByRole('button',{name:'Play',exact:true}).first().click();await w(4000);say('play',await st());
 await p.getByRole('radio',{name:'Equalizer'}).click({force:true}).catch(()=>p.getByText('Equalizer',{exact:true}).click());await w(700);await p.screenshot({path:__dirname+'/pic/eq.png'});const s=p.getByRole('slider');say('sliders',await s.evaluateAll(a=>a.map(e=>e.getAttribute('aria-label')||e.id).length));
 await p.getByText('Lyrics',{exact:true}).click();await w(1200);say('lyrics again',await st());
 await p.getByRole('button',{name:/And neither have we/}).click();await w(500);say('press line',await st());
 await p.getByText('Rain on Rustaveli').click();await w(900);say('2nd',await st(),await p.evaluate(()=>document.querySelector('audio').src.slice(-6)));
 await p.getByRole('button',{name:/^More/}).last().click();await w(500);say(await dl(p));await p.getByRole('menuitem').first().click();await w(600);say('toast',await p.locator('[data-slot=toast]').allInnerTexts());
 await p.getByRole('button',{name:/Mail/}).click();await w(900);await p.keyboard.press('ArrowRight');say(await act(p));await p.screenshot({path:__dirname+'/pic/mus.png'});await p.done()},
async dash({open,ok}){const p=await open('apps/Dash',{width:1100,height:900,nogl:true});const w=ms=>p.waitForTimeout(ms);const F=p.locator('[tabindex="0"]').filter({has:p.locator('xpath=self::*')});
 const names=['Nights','Bars','Funnel','Where','Spent','Houses','Guests by the hour','Money'];for(const n of names){const e=p.getByLabel(n,{exact:true}).locator('visible=true').last();await e.scrollIntoViewIfNeeded();await w(900);const t=await p.evaluate(n=>{const a=[...document.querySelectorAll('[tabindex="0"]')].find(e=>{const l=e.getAttribute('aria-label')||(e.getAttribute('aria-labelledby')||'').split(' ').map(i=>document.getElementById(i)?.textContent).join(' ');return l===n});if(!a)return 'none';a.focus();return a.getAttribute('role')+' '+a.tagName},n);await p.keyboard.press('ArrowRight');await w(500);const g=()=>p.evaluate(()=>[...document.querySelectorAll('[data-glass-reading]')].filter(e=>e.checkVisibility()).map(e=>e.innerText.replace(/\n/g,'|')+' op'+getComputedStyle(e.lastElementChild).opacity));const a=await g();await p.keyboard.press('Escape');await w(400);say(n,t,a,'esc',await g())}
 await p.getByRole('button',{name:'Filter',exact:true}).click();await w(500);say(await dl(p));await p.getByRole('menuitem',{name:'Placed'}).click();await w(700);say(await dl(p),await act(p));await p.screenshot({path:__dirname+'/pic/filt.png'});await p.keyboard.press('Escape');await w(500);await p.done()}})
Object.assign(T,{
async pops({open}){const th=process.env.TH||'light';let p=await open('apps/Settings',{width:760,height:900,theme:th,wait:2500});const w=ms=>p.waitForTimeout(ms);const names=[]
 const shot=async n=>{await w(1600);await p.screenshot({path:__dirname+'/pic/p-'+n+'.png'});await p.keyboard.press('Escape');await w(500);}
 for(const l of ['Country','City','Font','Teams']){const c=p.locator('label',{hasText:new RegExp('^'+l+'$')});await c.click();await p.keyboard.press('ArrowDown');await shot(l)}
 for(const l of ['Department','Billing month']){await p.locator('label',{hasText:new RegExp('^'+l+'$')}).click();await shot(l.slice(0,4))}
 await p.locator('label',{hasText:/^Due$/}).click();await p.getByRole('button',{name:/calendar|choose a date/i}).first().click();await shot('Due')
 await p.getByRole('button',{name:/English/}).click();await shot('Lang');await p.done()
},
async pops2({open}){const th=process.env.TH||'light';const p=await open('apps/Shell',{width:1000,height:640,theme:th,wait:2500});const w=ms=>p.waitForTimeout(ms);
 const shot=async n=>{await w(1500);await p.screenshot({path:__dirname+'/pic/q-'+n+'.png'});await p.keyboard.press('Escape');await w(500);}
 await p.keyboard.press('Control+Shift+L');await w(700);await p.getByRole('button',{name:/^Notif/}).click();await shot('bell');await p.getByRole('button',{name:/^Apps/}).click();await shot('apps');await p.getByRole('button',{name:/Ana Beridze/}).last().click();await shot('user');await p.getByRole('button',{name:'More',exact:true}).click();await shot('more');await p.getByRole('button',{name:/Ana Beridze/}).first().click();await shot('user2');await p.done()}})
module.exports=async x=>{for(const n of (process.env.S||'shop,shell').split(','))try{await T[n](x)}catch(e){x.ok(n,false,e.message.slice(0,500))}}
