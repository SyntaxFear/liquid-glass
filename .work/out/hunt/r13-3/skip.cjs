module.exports=async({open})=>{
  for(const touch of [false,true])for(const how of ['mouse','key'])for(let k=0;k<2;k++){if(touch&&how==='key')continue
   const p=await open('App',{nogl:true,theme:'dark',width:touch?390:1280,height:844,touch});p.setDefaultTimeout(8000);const w=(n)=>p.waitForTimeout(n)
   await p.evaluate(()=>{const f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){if(/Skip/.test(this.textContent)&&this.tagName==='A')window.st=new Error().stack+' opts '+JSON.stringify(o);return f.call(this,o)}})
   await p.evaluate(()=>go('/things'));await w(700);const b=p.locator('main').getByRole('button',{name:'dialog'});if(touch)await b.tap();else await b.click();await w(1000)
   const l=p.getByRole('button',{name:'leave'});if(how==='key'){await l.focus();await p.keyboard.press('Enter')}else if(touch)await l.tap();else await l.click()
   for(const ms of [100,400,1500]){await w(ms);console.log(touch?'finger':how,ms,await p.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect(),c=getComputedStyle(a);return [a.tagName,a.textContent.slice(0,16),a.matches(':focus-visible'),Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),c.opacity,c.clipPath,c.position].join(' ')}))}
   if(k===0){await p.screenshot({path:`skip-${touch?'finger':how}.png`,clip:{x:0,y:0,width:touch?390:700,height:200}});console.log((await p.evaluate(()=>window.st??'none')).split('\n').slice(0,9).join('\n'))}
   await p.context().close()}
}
