const O=__dirname+'/'
module.exports=async({open,ok})=>{
 const shot=async(p,n)=>p.locator('main').screenshot({path:O+n+'.png'})
 const press=async(p,l,n)=>{await l.hover();await p.mouse.down();await p.waitForTimeout(260);console.log('press',n,await l.evaluate(e=>getComputedStyle(e).scale+' '+getComputedStyle(e).backgroundColor));await p.mouse.move(2,2);await p.mouse.up()}
 let p=await open('glass-prompt-input-basic')
 await p.setInputFiles('input[type=file]',{name:'Lease for the flat.pdf',mimeType:'application/pdf',buffer:Buffer.from('x')}); await p.waitForTimeout(500)
 console.log('disc/name',await p.evaluate(()=>{const a=document.querySelector('[data-glass-attachment]'),d=[...a.querySelectorAll('button')].at(-1).getBoundingClientRect();const w=document.createTreeWalker(a,4);const o=[];while(w.nextNode()){const r=new Range();r.selectNodeContents(w.currentNode);const b=r.getBoundingClientRect();o.push([w.currentNode.data,b.left|0,b.top|0,b.right|0,b.bottom|0].join(','))}return JSON.stringify({disc:[d.left,d.top,d.right,d.bottom],o})}))
 await p.locator('[data-glass-attachment]').screenshot({path:O+'z-att.png',scale:'css'})
 await press(p,p.locator('[aria-pressed]').nth(1),'tool'); await press(p,p.getByRole('button',{name:/^Model/}),'model'); await p.context().close()
 p=await open('glass-questionnaire-basic'); await p.locator('[role=radio]').nth(1).click({force:true}); await p.waitForTimeout(900); await p.getByRole('button',{name:'Skip'}).click(); await p.waitForTimeout(800)
 await press(p,p.locator('[role=radio]').nth(2),'scale number'); await p.locator('[role=radio]').nth(3).click(); await p.waitForTimeout(150); await shot(p,'z-scale'); await p.context().close()
 p=await open('glass-trace-basic'); await p.waitForTimeout(5600); const c=p.locator('main a').first(); console.log('chip title',await c.getAttribute('title')); await c.hover(); await p.waitForTimeout(700); await shot(p,'z-src'); await press(p,c,'source'); await p.context().close()
 p=await open('glass-attachment-message'); await press(p,p.locator('a[href="#beds"]'),'row link'); await p.context().close()
 p=await open('glass-message-basic'); await press(p,p.locator('[aria-pressed]').first(),'reaction'); await p.context().close()
 p=await open('glass-marker-basic'); await press(p,p.getByRole('button',{name:'Say hello'}),'markeraction'); await p.context().close()
 p=await open('glass-audio-player-basic'); await press(p,p.getByRole('button',{name:/^Play/}).first(),'play'); await press(p,p.getByRole('button',{name:/1/}).first(),'speed'); await p.context().close()
 // over colour
 for(const theme of ['light','dark']){ p=await open('glass-audio-player-card',{theme}); await p.evaluate(()=>{const s=document.querySelector('[data-stage]');const d=document.createElement('div');d.style.cssText='position:absolute;inset:60px 25%;background:#d9486e;z-index:0';s.prepend(d);[...s.children].slice(1).forEach(e=>{e.style.position='relative';e.style.zIndex=1});dispatchEvent(new Event('scroll'));dispatchEvent(new Event('resize'))}); await p.waitForTimeout(900); await shot(p,'z-card-'+theme); await p.context().close()
 }
}
