const h=require('./h.cjs');h.run(['k'],async({open,ok})=>{const [k,t]=process.env.W.split(',');
 const S={Call:['a','muted','names','xl','md','off'],Spot:['a','glass','more','none','col'],Casc:['a','other','none','find','order','shut','off']}
 const o={Call:{height:300},Spot:{height:440},Casc:{height:440}}[k]
 if(t=='r')await h.round(open,ok,'k/'+k,process.env.S||'a',{o});else await h.tour(open,ok,'k/'+k,process.env.ST?process.env.ST.split(' '):S[k],{o,rush:!process.env.NR})
})
