const O=__dirname+'/'
module.exports=async({open,ok})=>{
 const shot=async(p,n)=>p.locator('main').screenshot({path:O+n+'.png'})
 for(const theme of ['light','dark']){
  let p=await open('glass-prompt-input-basic',{theme})
  await p.locator('textarea').fill('What does it say about pets?'); await p.waitForTimeout(500)
  await p.locator('[aria-pressed]').nth(1).hover(); await p.waitForTimeout(250); await shot(p,'pr-typed-'+theme)
  await p.setInputFiles('input[type=file]',{name:'Lease for the flat.pdf',mimeType:'application/pdf',buffer:Buffer.from('x')}).catch(e=>console.log('file',e.message.slice(0,100))); await p.waitForTimeout(600); await shot(p,'pr-file-'+theme)
  await p.getByRole('button',{name:/^Model/}).click(); await p.waitForTimeout(900); await shot(p,'pr-menu-'+theme); await p.keyboard.press('Escape'); await p.waitForTimeout(500)
  await p.locator('textarea').press('Enter'); await p.waitForTimeout(900); await shot(p,'pr-stop-'+theme); await p.context().close()
  p=await open('glass-prompt-input-lists',{theme}); await p.locator('textarea').click(); await p.keyboard.type('/'); await p.waitForTimeout(900); await shot(p,'pr-list-'+theme); await p.context().close()
  p=await open('glass-questionnaire-basic',{theme}); await shot(p,'q1-'+theme)
  const go=async()=>{const n=p.getByRole('button',{name:/^(Next|Done|Send|Finish)/}); await n.click({timeout:3000}).catch(e=>console.log('next?'))}
  for(let i=2;i<7;i++){ const c=p.locator('[data-left] ~ *, [role=radio],[role=checkbox]').first(); 
   const el=p.locator('[role=radio]:visible,[role=checkbox]:visible').nth(1); if(await el.count()) await el.click({force:true}); else {const t=p.locator('textarea');if(await t.count())await t.fill('Nothing else')} ; await p.waitForTimeout(150); await shot(p,'q'+i+'a-'+theme); await p.waitForTimeout(900); if(await p.locator('[role=checkbox],textarea').count()) await go(); await p.waitForTimeout(700); await shot(p,'q'+i+'-'+theme)}
  await p.context().close()
  p=await open('glass-trace-tools',{theme}); const tb=p.locator('main button'); console.log(await tb.allInnerTexts()); if(await tb.count()>1)await tb.nth(1).hover(); await p.waitForTimeout(700); await shot(p,'tr-tools-'+theme); console.log('titles',await p.locator('main [title]').evaluateAll(x=>x.map(e=>e.title))); await p.context().close()
  p=await open('glass-trace-basic',{theme}); await p.waitForTimeout(1500); await shot(p,'tr-run-'+theme); console.log('titles',await p.locator('main [title]').evaluateAll(x=>x.map(e=>e.tagName+e.title))); await p.context().close()
  p=await open('glass-trace-citations',{theme}); await p.locator('a[aria-label^=Source]').first().hover(); await p.waitForTimeout(1100); await shot(p,'tr-cite-'+theme); await p.context().close()
  p=await open('glass-audio-player-basic',{theme}); const s=p.locator('[data-glass-audio]').first(); const bb=await s.locator('canvas').first().boundingBox(); await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2); await p.mouse.down(); await p.mouse.move(bb.x+bb.width*.6,bb.y+bb.height/2,{steps:4}); await p.waitForTimeout(500); await shot(p,'au-held-'+theme); await p.mouse.up(); await p.context().close()
 }
}
