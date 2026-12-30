const h=require('./h.cjs');h.run(['f'],async({open,ok})=>{const [k,t]=process.env.W.split(',');
 const S={Poll:['a','none','ended','more','multi','off','empty'],Book:['a','chosen','nov','none','load','plain','off'],List:['a','none','many','order','tall','gone'],Json:['a','shut','none','many','lg','bare','list'],Like:['a','on','big','none','soft','off'],Down:['a','big','icon','soft','tint','off']}
 const o={Poll:{height:500},Book:{width:760,height:520},List:{height:620},Json:{height:480},Like:{width:400,height:300},Down:{width:400,height:300}}[k]
 if(t=='r')await h.round(open,ok,'f/'+k,process.env.S||'a',{o});else await h.tour(open,ok,'f/'+k,S[k],{o})
})
