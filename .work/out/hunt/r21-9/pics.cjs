const fs=require('fs')
const ids='audio-player-basic audio-player-card voice-input-basic voice-input-hold voice-input-transcribe message-scroller-basic message-scroller-answer message-basic message-answer message-status marker-basic marker-sticky attachment-basic attachment-states attachment-message prompt-input-basic prompt-input-suggestions prompt-input-lists prompt-input-draft questionnaire-basic questionnaire-single trace-basic trace-citations trace-tools'.split(' ')
module.exports=async({open,browser})=>{const t=Date.now()
 for(const m of ['light','dark']) for(const id of ids){const f=`${__dirname}/p-${m}-${id}.png`; if(fs.existsSync(f))continue; if(Date.now()-t>480000){console.log('more');return}
  try{const p=await open('glass-'+id,m==='light'?{width:760,height:520}:{theme:'dark',phone:true,deviceScaleFactor:1}); await p.waitForTimeout(700)
   if(/^voice-input-(basic|trans)/.test(id)){await p.locator('[data-glass-voice] button').last().click(); await p.waitForTimeout(1800)}
   if(/lists/.test(id)){await p.locator('textarea').click(); await p.keyboard.type('@'); await p.waitForTimeout(1200)}
   if(/message-basic/.test(id)&&m==='light'){await p.getByText('And coffee').hover(); await p.waitForTimeout(600)}
   if(/citations/.test(id)&&m==='light'){await p.getByRole('link',{name:/Source 2/}).hover(); await p.waitForTimeout(1200)}
   await p.screenshot({path:f}); await p.close()}catch(e){console.log(id,e.message.slice(0,200))}}
 const L=require('/home/claude/liquid-glass/.work/tools/lib.cjs')
 for(const m of ['light','dark']){const f=ids.map(x=>[x,`${__dirname}/p-${m}-${x}.png`]).filter(x=>fs.existsSync(x[1])); const n=m==='light'?12:12; for(let i=0,k=0;i<f.length;i+=n,k++) await L.montage(browser,`${__dirname}/s-${m}-${k}.png`,m==='light'?3:6,m==='light'?560:300,f.slice(i,i+n))}
 console.log('done')}
