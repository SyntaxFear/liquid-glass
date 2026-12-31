const F=require('./finger.cjs')
module.exports=async({open,ok,settle})=>{for(const s of (process.env.S||'Page,InDialog,InSheet').split(',')){const touch=!!process.env.TOUCH,o=touch?{touch:true,width:390,height:760}:{width:1280,height:800};
const p=await open('fo/'+s,{nogl:true,...o}),f=await F(p),said=()=>p.evaluate(()=>said.splice(0).join('|'));const press=async l=>{await l.scrollIntoViewIfNeeded();touch?await f.tapOn(l,450):(await l.click(),await settle(p,350))}
const J=(n,c,x)=>ok(`${s}: ${n}`,c,x);const save=()=>p.getByRole('button',{name:s==='Page'?'Join':'Save',exact:true})
if(s!=='Page'){await press(p.getByRole('button',{name:'Join us'}));await settle(p,700);await said()}
await press(save());await settle(p,600);J('empty: nothing sent, focus on Name',!(await said())&&await p.evaluate(()=>document.activeElement.name)==='name',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,200)));
await p.screenshot({path:`${__dirname}/fo-${s}${touch?'-t':''}.png`});
await p.keyboard.type('taken');await press(p.getByLabel('Email'));await p.keyboard.type('a@b');
await p.keyboard.type('.ge');
if(await p.getByLabel('Name').inputValue()!=='taken'){await press(p.getByLabel('Name'));await p.keyboard.type('taken')}await press(p.getByRole('combobox',{name:/Delivery/}));await settle(p,500);await press(p.getByRole('option',{name:'Express'}));await settle(p,400);
await press(p.getByRole('combobox',{name:/Flying/}));await p.keyboard.type('lon');await settle(p,400);J('narrowed',await p.getByRole('option').count()===1,await p.getByRole('option').count());await p.keyboard.press('Enter');await settle(p,300);J('field says London',await p.getByRole('combobox',{name:/Flying/}).inputValue()==='London');
const g=p.getByRole('group',{name:'Due'});await press(g.getByRole('spinbutton').first());await p.keyboard.type('02');await settle(p,200);
await press(save());await settle(p,600);let t=await said();J('half a date: not sent',!t,t);J('focus in the date',await g.evaluate(e=>e.contains(document.activeElement)),await p.evaluate(()=>document.activeElement.outerHTML.slice(0,160)));
await press(g.getByRole('spinbutton').nth(1));await p.keyboard.type('142027');await settle(p,300);
await press(p.getByRole('radio',{name:/Pro/}));
const sl=p.getByRole('slider');await sl.scrollIntoViewIfNeeded();await sl.focus();for(let i=0;i<5;i++)await p.keyboard.press('ArrowRight');
await press(p.getByRole('switch'));await press(p.getByText('I agree').first());
J('switch, check',await p.getByRole('switch').getAttribute('aria-checked')==='true'&&await p.getByRole('checkbox').getAttribute('aria-checked')==='true');
await press(save());await settle(p,1200);t=await said();J('sent whole',t==='{"name":"taken","email":"a@b.ge","speed":"express","to":"LON","due":"2027-02-14","plan":"pro","seats":"25","news":"on","agree":"on"}',t);
J('server word under Name, focus there',await p.getByText('That name is taken.').count()>0&&await p.evaluate(()=>document.activeElement.name)==='name',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,160)));
if(s==='Page'){await p.keyboard.press('Control+A');await p.keyboard.type('Nino');await p.keyboard.press('Enter');await settle(p,1200);t=await said();J('Enter sends',/"Nino"/.test(t),t);J('You are in',await p.getByText('You are in.').isVisible());await press(p.getByRole('button',{name:'Reset'}));await settle(p,600);J('reset',await p.evaluate(()=>JSON.stringify([...new FormData(document.querySelector('form'))]))==='[["name",""],["email",""],["speed",""],["to",""],["due",""],["seats","20"]]',await p.evaluate(()=>JSON.stringify([...new FormData(document.querySelector('form'))])))}
else{await p.keyboard.press('Control+A');await p.keyboard.type('Nino');await press(save());await settle(p,1600);t=await said();J('sent, shut',/"Nino"/.test(t)&&!await p.getByRole('dialog').count(),t);J('toast',await p.getByText('Joined').count()>0);J('focus back',await p.evaluate(()=>document.activeElement.innerText)==='Join us',await p.evaluate(()=>document.activeElement.outerHTML.slice(0,100)));
await press(p.getByRole('button',{name:'Join us'}));await settle(p,800);J('again: empty',await p.getByLabel('Email').inputValue()==='');await p.keyboard.press('Escape');await settle(p,600);J('Escape',!await p.getByRole('dialog').count())}
await p.done()}}
