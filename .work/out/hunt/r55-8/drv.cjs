const fs=require('fs'),path=require('path')
exports.drive=(p,name,o={})=>{let n=0,was={};p.setDefaultTimeout(6000);const dir=path.join(__dirname,'pic',name);fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true})
 const look=async(what)=>{const s=await p.evaluate(()=>{const a=document.activeElement;const st=document.querySelector('output[data-state]');return{f:a===document.body?'BODY':a.tagName+':'+(a.getAttribute('aria-label')||a.name||a.innerText||a.id||'').slice(0,40).replace(/\n/g,' '),st:st&&st.textContent,over:document.documentElement.scrollWidth-innerWidth,y:scrollY}});
  console.log(String(++n).padStart(2),what,'| focus',s.f,s.over>0?'OVERFLOW '+s.over:'','y'+Math.round(s.y),'|',(()=>{const now=JSON.parse(s.st||'{}'),d=Object.keys(now).filter(k=>JSON.stringify(now[k])!==JSON.stringify(was[k])).map(k=>k+'='+JSON.stringify(now[k])).join(' ');was=now;return d})());if(!o.nopic)await p.screenshot({path:path.join(dir,String(n).padStart(2,'0')+'.png')})}
 const act=async(what,fn,ms=700)=>{try{await fn()}catch(e){console.log('!!',what,e.message.split('\n').slice(0,9).join(' ').slice(0,420))}await p.waitForTimeout(ms);await look(what)}
 return act}
