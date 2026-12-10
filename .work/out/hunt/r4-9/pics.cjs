const wait=ms=>new Promise(r=>setTimeout(r,ms))
module.exports=async({open})=>{ const del=(p,...i)=>p.evaluate(i=>window.rows(w=>w.filter(r=>!i.includes(r.value||r.id))),i)
 let p=await open('z-table&n=7',{nogl:true,theme:'dark',width:560,height:520}); const cd=await p.context().newCDPSession(p); await cd.send('Animation.enable'); await cd.send('Animation.setPlaybackRate',{playbackRate:.04}); await p.screenshot({path:'tab-0.png'}); await del(p,'r01'); await wait(60); await p.screenshot({path:'tab-1.png'}); await p.context().close()
 p=await open('z-sort&k=',{theme:'dark',width:460,height:420}); await p.screenshot({path:'so-0.png'});
 // stop the engine's clock: hold frames
 await p.evaluate(()=>{ const raf=window.requestAnimationFrame.bind(window); let n=0; window.__hold=false; window.requestAnimationFrame=(f)=>raf((t)=>{ if(window.__hold){ if(n++<3) return f(t); (window.__q??=[]).push(f); return } f(t) }); window.__hold=true })
 await del(p,'v1'); await wait(300); await p.screenshot({path:'so-1.png'}); await p.context().close()
 await require('/home/user/liquid-glass/.work/tools/lib.cjs').montage((await (async()=>{const q=await open('z-chips',{nogl:true});return q.context().browser()})()),'pair.png',4,460,[['table',"tab-0.png"],['row 2 deleted, first frames','tab-1.png'],['sortable','so-0.png'],['row 2 deleted','so-1.png']])
}
