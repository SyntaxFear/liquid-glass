const h=require('./h.cjs');h.run(['b'],async({open,ok})=>{const w=process.env.W;
 if(w=='1')await h.tour(open,ok,'b/Pad',['a','moved','axes','off','bare','small'])
 if(w=='2')await h.round(open,ok,'b/Pad','a')
 if(w=='3')await h.tour(open,ok,'b/PadIn',['a','card','moved'])
 if(w=='4')await h.tour(open,ok,'b/Clock',['a','none','more','order','sec','lg','bare'])
 if(w=='5')await h.round(open,ok,'b/Clock','lg')
 if(w=='6')await h.tour(open,ok,'b/Candle',['a','empty','many','big','tones','de','act'])
 if(w=='7')await h.round(open,ok,'b/Candle','act')
})
