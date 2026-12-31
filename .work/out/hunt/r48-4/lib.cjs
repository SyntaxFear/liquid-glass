exports.L=p=>p.evaluate(()=>L.splice(0).join(' | '))
exports.act=p=>p.evaluate(()=>{const a=document.activeElement;return a.tagName+':'+(a.getAttribute('aria-label')||a.innerText||a.id||'').slice(0,50).replace(/\s+/g,' ')})
exports.swipe=async(p,x,y,dx,dy,n=12)=>{const s=await p.context().newCDPSession(p),T=(type,a)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:a?[{x:a[0],y:a[1]}]:[]});await T('touchStart',[x,y]);for(let i=1;i<=n;i++){await T('touchMove',[x+dx*i/n,y+dy*i/n]);await p.waitForTimeout(16)}await T('touchEnd')}
exports.only=()=>{const K=(process.env.S||'').split(',').filter(Boolean);return s=>!K.length||K.includes(s)}
