const{px,measure}=require('/home/user/liquid-glass/.work/out/over2/lib2.cjs')
module.exports=async({open,ok})=>{
 // popconfirm C
 for(const theme of ['light','dark']){
  const blue=theme==='light'?[[0,136,255],[0,129,242]]:[[0,145,255],[0,160,255]],is=c=>blue.some(b=>b.every((v,i)=>Math.abs(v-c[i])<=4))
  const p=await open('glass-popconfirm-basic',{theme});await p.locator('main button').first().click();await p.waitForTimeout(4000)
  const b=p.getByRole('dialog').getByRole('button',{name:'Send',exact:true}),r=await b.boundingBox(),at=[r.x+22,r.y+r.height/2]
  const S={rest:await px(p,...at)};await p.mouse.move(r.x+r.width-20,at[1]);await p.mouse.down();for(const t of [1,2,3]){await p.waitForTimeout(80);S['down'+t]=await px(p,...at)}
  const f=await p.evaluate(()=>getComputedStyle(document.querySelector('[role=dialog] [data-glass-list]')).filter+' | '+document.querySelector('[role=dialog] [data-glass-list]').style.getPropertyValue('--glass-list-lit'))
  await p.mouse.up();for(const t of [1,2,3]){await p.waitForTimeout(120);const c=await px(p,...at).catch(()=>null);if(await b.count()&&await b.getAttribute('aria-busy')==='true')S['busy'+t]=c}
  ok(`${theme}: blue stays blue, pressed and pending`,Object.values(S).filter(Boolean).every(is),JSON.stringify(S)+' '+f);await p.context().close()}
}
