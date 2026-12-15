const {P}=require('./pr.cjs'); const {run,wait}=require('./pr.cjs'); const re=/BLINK|BACK|JUMP|LATE|FLASH|PAGE/
module.exports=({open})=>run(open,[
 ['glass-toast-types',{},async(p,P)=>{ const b=p.locator('[data-stage] button'); const n=await b.count(); for(let i=0;i<Math.min(3,n);i++) await P('toast '+i,()=>b.nth(i).click(),1300,re); await P('close newest',()=>p.getByRole('button',{name:/^Close/}).first().click(),900,re); await P('two at once',async()=>{await b.nth(0).click();await wait(60);await b.nth(1).click()},1500,re) }],
 ['glass-hover-card-list',{},async(p,P)=>{ const a=p.locator('[data-stage] a,[data-stage] [data-slot=hover-card-trigger]'); console.log(await a.count()); await P('hover',()=>a.nth(0).hover(),1600,re); await P('next',()=>a.nth(1).hover(),900,re); await P('leave',()=>p.mouse.move(3,3),900,re) }],
 ['glass-sheet-basic',{phone:true},async(p,P)=>{ await P('open',()=>p.locator('[data-stage] button').first().tap(),1300,re); await P('esc',()=>p.keyboard.press('Escape'),900,re)}],
 ['glass-command-dialog',{},async(p,P)=>{ await P('open',()=>p.locator('[data-stage] button').first().click(),1200,re); await P('type',()=>p.keyboard.type('s'),700,re); await P('esc esc',async()=>{await p.keyboard.press('Escape');await wait(50);await p.keyboard.press('Escape')},900,re)}],
 ['glass-questionnaire-basic',{},async(p,P)=>{ await P('1',()=>p.keyboard.press('1'),1200,re); const nx=p.getByRole('button',{name:/Next|Skip/}).first(); await P('next',()=>nx.click(),1200,re); await P('back',()=>p.getByRole('button',{name:/Back|Previous/}).first().click(),1200,re)}],
 ['glass-alert-basic',{},async(p,P)=>{ const b=p.getByRole('button',{name:/Close|Dismiss/}); if(await b.count()) await P('close',()=>b.first().click(),900) }],
])
