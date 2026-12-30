// The server's pages of b.tsx (made in Auckland, German): what stands there before any script. node ssr.cjs
process.env.DIR=__dirname
const s=require('../../../tools/scenes.cjs')
s.run('main',['b'],async({ok,html,open,settle})=>{
 const t=(k)=>html[k].replace(/<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
 ok('flip: with at and timeZone the time is there',/6 6 00 00/.test(t('b/Zones'))||/18/.test(t('b/Zones')),t('b/Zones'))
 for(const k of ['b/Zones','b/Mason','b/Country','b/Lang','b/Ws','b/Been']){const p=await open(k,{nogl:true,ssr:true}); const e=await p.evaluate(()=>window.errs); ok('hydrates '+k,e.length===0,JSON.stringify(e)); if(k==='b/Mason'){await p.route(/\.js/,r=>r.abort());await p.reload();await settle(p,500);const a=await p.evaluate(()=>[...document.querySelectorAll('#x > *')].map(e=>[e.offsetLeft,e.offsetTop,e.offsetWidth].join()).join(' '));ok('no script: rows, same columns',new Set(a.split(' ').map(x=>x.split(',')[0])).size===4&&!a.includes('NaN'),a)} await p.done()}
},{ssr:true})
