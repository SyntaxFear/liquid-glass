const h=require('./h.cjs');h.run(['a'],async({open,ok})=>{const w=process.env.W||'';
 if(!w||w=='1'){await h.tour(open,ok,'a/Rec',['a','empty','many','order','bare','noprint'],{o:{height:620}})}
 if(!w||w=='2')await h.round(open,ok,'a/Rec','a',{o:{height:640}})
 if(!w||w=='3')await h.tour(open,ok,'a/Foot',['a','none','more','plain'],{o:{width:760}})
 if(!w||w=='4')await h.round(open,ok,'a/Foot','a',{o:{width:760}})
})
