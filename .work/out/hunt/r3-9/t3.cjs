const {run,wait}=require('./pr.cjs')
module.exports=({open})=>run(open,[
 ['glass-code-block-tabs',{},async(p,P)=>{const t=p.locator('[role=tab],[data-stage] button'); const n=await t.count(); console.log(await t.allTextContents()); await P('tab2',()=>t.nth(1).click()); await P('tab3',()=>t.nth(Math.min(2,n-1)).click()); await P('fast twice',async()=>{await t.nth(0).click();await wait(80);await t.nth(1).click()})}],
 ['glass-form-summary',{},async(p,P)=>{const b=p.locator('button[type=submit]'); await P('submit',()=>b.click(),1200); await P('submit again',()=>b.click(),1200); const i=p.locator('[data-stage] input:visible').first(); await P('type in first',()=>i.fill('Anna Example'),1000)}],
 ['glass-time-picker-basic',{},async(p,P)=>{const b=p.locator('[data-stage] button').last(); await P('open',()=>b.click()); await P('choose',()=>p.locator('[role=option]').nth(3).click()); await P('open again',()=>b.click()); await P('clear',()=>p.getByRole('button',{name:'Clear'}).click())}],
 ['glass-filters-basic',{},async(p,P)=>{ console.log(await p.locator('[data-stage] button').allTextContents()); await P('clear all',()=>p.getByRole('button',{name:/Clear/}).last().click()); }],
 ['glass-attachment-states',{},async(p,P)=>{const b=p.getByRole('button',{name:/Retry/}); await P('retry',()=>b.first().click(),2500)}],
 ['glass-file-upload-basic',{},async(p,P)=>{const i=p.locator('input[type=file]').first(); await P('add 2',()=>i.setInputFiles([{name:'a.txt',mimeType:'text/plain',buffer:Buffer.from('x')},{name:'very long name of a file that is cut.pdf',mimeType:'application/pdf',buffer:Buffer.alloc(3000)}]),1500); await P('remove',()=>p.getByRole('button',{name:/Remove/}).first().click())}],
 ['glass-data-table-server',{},async(p,P)=>{await p.waitForTimeout(1500); await P('next',()=>p.getByRole('button',{name:/Next/i}).first().click(),1800); await P('sort',()=>p.locator('th button').first().click(),1800)}],
])
