// tour, command, floating window
module.exports=async({open,ok})=>{
 const act=p=>p.evaluate(()=>document.activeElement?.getAttribute('aria-label')||document.activeElement?.textContent?.trim().slice(0,40))
 let p=await open('glass-tour-basic')
 await p.getByText('Show me around').click();await p.waitForTimeout(900)
 const next=p.locator('[data-glass-tour-next]')
 ok('tour: focus in the card',await p.evaluate(()=>!!document.activeElement.closest('[role=dialog]')))
 await next.click();await p.waitForTimeout(1000);ok('step 2',await p.getByRole('heading',{name:'Narrow it down'}).isVisible())
 await p.keyboard.press('ArrowRight');
 const top=()=>p.evaluate(()=>document.querySelector('#tour-gudauri').getBoundingClientRect().top);for(let was=-1,i=0;i<40;i++){await p.waitForTimeout(700);const now=await top();if(i>1&&Math.abs(now-was)<.5)break;was=now}
 const seen=await p.evaluate(()=>{const e=document.querySelector('#tour-gudauri').getBoundingClientRect(),b=document.querySelector('[aria-label=Trips]').getBoundingClientRect();return[e.top,e.bottom,b.top,b.bottom].map(Math.round)})
 ok('the list has scrolled to the last trip',seen[0]>=seen[2]-1&&seen[1]<=seen[3]+1,String(seen));await p.screenshot({path:__dirname+'/s-tour3.png'})
 await p.keyboard.press('ArrowLeft');await p.waitForTimeout(900);await p.getByRole('button',{name:'Skip'}).click();await p.waitForTimeout(500)
 ok('skip ends it, focus back',await p.getByRole('dialog').count()===0&&/Show me/.test(await act(p)),await act(p));await p.context().close()
 p=await open('glass-tour-basic',{reduced:true});await p.getByText('Show me around').click();await p.waitForTimeout(400);await p.locator('[data-glass-tour-next]').click();await p.waitForTimeout(60)
 const a=await p.getByRole('dialog').boundingBox();await p.waitForTimeout(400);const b=await p.getByRole('dialog').boundingBox();ok('reduced: at once',Math.abs(a.x-b.x)<1&&Math.abs(a.y-b.y)<1,JSON.stringify([a,b]));await p.context().close()
 p=await open('glass-tour-interactive');await p.getByText('How do I').click();await p.waitForTimeout(1100)
 await p.locator('#tour-day button').nth(1).click();await p.waitForTimeout(1300);ok('a day goes on to seats',await p.getByRole('heading',{name:'Seats on that day'}).isVisible());await p.screenshot({path:__dirname+'/s-touri2.png'})
 await p.keyboard.press('Escape');await p.waitForTimeout(400);await p.context().close()

 p=await open('glass-command-basic');await p.getByText('Change theme').click();await p.waitForTimeout(500)
 const back=p.getByRole('button',{name:/Back/});ok('back is 32 tall',Math.round((await back.boundingBox()).height)===32);await back.click();await p.waitForTimeout(500)
 ok('back on the first page, caret in the field',await p.getByText('New trip').isVisible()&&await p.evaluate(()=>document.activeElement.getAttribute('role')==='combobox'))
 ok('field is 16 px',await p.locator('[role=combobox]').evaluate(e=>getComputedStyle(e).fontSize)==='16px');await p.context().close()
 p=await open('glass-command-fetched');await p.locator('[role=combobox]').fill('error');await p.waitForTimeout(1200);await p.getByRole('button',{name:'Retry'}).click();await p.waitForTimeout(100)
 ok('retry: asks again, caret kept',await p.evaluate(()=>document.activeElement.getAttribute('role')==='combobox'));await p.waitForTimeout(900);ok('fails again',await p.getByRole('alert').isVisible());await p.context().close()
 p=await open('glass-command-dialog');await p.keyboard.press('Control+k');await p.waitForTimeout(800);ok('ctrl k opens',await p.getByRole('dialog').isVisible());await p.keyboard.press('Escape');await p.waitForTimeout(400);ok('escape closes',await p.getByRole('dialog').count()===0);await p.context().close()

 p=await open('glass-floating-window-basic')
 const min=p.getByRole('button',{name:'Minimize'});const r=await min.boundingBox();ok('minus 28 px',r.width===28&&r.height===28,JSON.stringify(r))
 await min.click();await p.waitForTimeout(900);ok('folded, focus on the pill',await p.evaluate(()=>document.activeElement.getAttribute('aria-expanded')==='false'));await p.keyboard.press('Enter');await p.waitForTimeout(900)
 ok('open again, focus on minus',await act(p)==='Minimize',await act(p));await p.getByRole('button',{name:'Red'}).click();ok('swatch taken',await p.getByRole('button',{name:'Red'}).getAttribute('aria-pressed')==='true')
 await p.getByRole('button',{name:'Close'}).click();await p.waitForTimeout(400);ok('closed',await p.getByRole('dialog').count()===0);await p.context().close()
 p=await open('glass-floating-window-call');await p.getByText('Call Amina').click();await p.waitForTimeout(900);await p.getByRole('button',{name:'Microphone'}).click();ok('mute',await p.getByRole('button',{name:'Microphone'}).getAttribute('aria-pressed')==='false')
 await p.getByRole('button',{name:'End call'}).click();await p.waitForTimeout(400);ok('hung up',await p.getByRole('dialog').count()===0);await p.context().close()
}
