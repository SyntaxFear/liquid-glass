const o=__dirname+'/'
module.exports=async({open,ok})=>{
 for(const [d,w,h] of [['site',1000,700],['app',1000,600],['mob',390,740]])for(const key of ['Tab','Shift+Tab']){const p=await open(d,{theme:'dark',nogl:true,width:w,height:h});p.setDefaultTimeout(4000)
 let last='',cnt=0;for(let i=0;i<75;i++){await p.keyboard.press(key);await p.waitForTimeout(110);const r=await p.evaluate(()=>{const e=document.activeElement;if(e===document.body)return null;const b=e.getBoundingClientRect();const x=b.left+b.width/2,y=b.top+Math.min(b.height/2,200);const t=document.elementFromPoint(x,y);const s=getComputedStyle(e);const ring=s.outlineStyle!=='none'||/rgb\(50, 145, 255\)|inset/.test(s.boxShadow)||!!e.closest('[class*=focus-within],[class*=has-]');return{n:e.tagName+':'+(e.getAttribute('aria-label')||e.textContent).slice(0,22),cover:!(t&&(e.contains(t)||t.contains(e)))&&(t?(t.tagName+':'+(t.className+'').slice(0,40)):'off'),box:[b.left,b.top,b.width,b.height].map(Math.round)+'',ring}});if(!r){if(cnt++>0)break;continue}if(r.cover||!r.ring)console.log(d,key,i,JSON.stringify(r))}
 console.log(d,key,'done');await p.context().close()}
}
