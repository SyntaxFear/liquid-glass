const h=require('./h.cjs');h.run(['b'],async({open,ok})=>{const w=process.env.W;const p=await open('b/Candle',{width:620,height:360,timeout:60000,theme:w=='2'?'dark':'light'});await h.rest(p,5000)
 const c=(n)=>h.cmp(p,ok,n,{keep:true})
 if(w=='1'){await h.put(p,{s:'act'});await p.waitForTimeout(4000);await h.put(p,{s:'off'});await p.waitForTimeout(3000);await c('candle active null');await h.put(p,{s:'de'});await p.waitForTimeout(8000);await c('candle de active');await h.put(p,{s:'short'});await p.waitForTimeout(3000);await c('candle short active 20')}
 if(w=='2'){await h.put(p,{s:'act'});await p.waitForTimeout(3000);await h.lang(p,'ar','rtl');await p.waitForTimeout(3000);await c('candle rtl act');await h.put(p,{w:320});await p.waitForTimeout(3000);await c('candle 320 act');await h.put(p,{s:'empty'});await p.waitForTimeout(150);await h.put(p,{s:'act'});await p.waitForTimeout(3000);await c('candle emptied act')}
})
