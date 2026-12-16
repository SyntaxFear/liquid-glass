const S=require('./site.cjs')
S.run(async({ctx,url})=>{
 for(const [n,o,pre,slugs] of [['en-dark',{theme:'dark',nogl:true},'',['sweep','date-picker','tour','layout']],['en-light',{theme:'light',nogl:true},'',['sweep','button']],['tr-phone-dark',{theme:'dark',phone:true,nogl:true},'/tr',['sweep','date-picker','voice-input']],['tr-phone-light',{theme:'light',phone:true,nogl:true},'/tr',['message']]]){
  const c=await ctx(o)
  for(const s of slugs){const p=await c.newPage();await p.goto(url+pre+'/docs/'+s);await p.waitForTimeout(700)
   const h=p.locator('#installation, h2#installation').first();const has=await h.count()
   const sec=has?h:p.locator('[role=tablist]').first()
   await sec.evaluate(e=>scrollBy({top:e.getBoundingClientRect().top-110,behavior:'instant'}));await p.waitForTimeout(400)
   await p.screenshot({path:`inst-${n}-${s}.png`,clip:{x:0,y:0,width:o.phone?390:1440,height:o.phone?760:620}});await p.close()}
 }})
