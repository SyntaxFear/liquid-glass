const B=require('./mx-cls-main-wide.json'),D=require('./mx-def-main-wide.json');const o={}
const fx={'w-60':240,'w-60!':240,'!w-60':240,'w-[13rem]':208,'w-1/2':.5,'sm:w-60':240,'w-full sm:w-60':240,'w-60 shrink':240,'max-h-32 w-60':240,'h-48 w-60 min-w-0':240,'size-40':160,'w-full':1}
const mx={'max-w-40':160,'max-w-[15rem]':240,'w-full max-w-60':240,'max-w-60 flex-1':240,'mx-auto max-w-60':240,'max-w-60 sm:max-w-80':320,'sm:max-w-60':240}
const hh={'h-60':240,'h-24':96,'md:h-60':240,'h-48 w-60 min-w-0':192,'size-40':160}
const add=(id,k,c,t)=>((o[id]??={})[k]??=[]).push(c+':'+t)
for(const key in B){const [c,k]=key.split('|');for(const id in B[key]){const v=B[key][id],d=D[c+'|'][id];if(!Array.isArray(v)){if(d&&Array.isArray(d))add(id,k,c,'ERR'+v);continue}
const [w,h,x,y,bw,bh,s,ov,ob]=v
const free=c==='row'||c==='rowNarrow'
if(k in fx){let e=fx[k];if(e<=1)e*=bw;if(!free&&Math.abs(w-e)>1)add(id,k,c,w+' not '+e);if(free&&(w-e>1))add(id,k,c,w+' over '+e);if(c==='row'&&k!=='w-full'&&e-w>1)add(id,k,c,w+' not '+e)}
if(k in mx&&w>mx[k]+1)add(id,k,c,w+' > '+mx[k]);
if(k in mx&&c==='block'&&d[0]>mx[k]&&w<mx[k]-1)add(id,k,c,w+' < '+mx[k]);
if(k in hh&&c!=='colTall'&&Math.abs(h-hh[k])>1)add(id,k,c,'h '+h+' not '+hh[k]);
if(/max-h-32/.test(k)&&h>129)add(id,k,c,'h '+h+' > 128');
if(k==='min-w-[26rem]'&&w<415)add(id,k,c,w+' < 416');
if(k==='min-h-60'&&h<239)add(id,k,c,'h '+h+' < 240');
if(/flex-1|^grow/.test(k)&&c==='row'&&!/max-w/.test(k)&&Math.abs(w-368)>1)add(id,k,c,w+' not 368');
if(k==='flex-1 min-h-0'&&c==='colTall'&&Math.abs(bh-300)<1&&h>250)add(id,k,c,'h '+h);
if(w<8&&d[0]>8)add(id,k,c,'thin');if(h<4&&d[1]>4)add(id,k,c,'flat '+h);
if(['max-w-none','mx-auto','self-start','w-auto','shrink-0','min-w-0','max-w-full','h-24','h-full'].includes(k)&&c==='block'&&Math.abs(w-d[0])>1)add(id,k,c,`${w} was ${d[0]}`)
}}
for(const id in o)console.log('# '+id+'\n'+Object.entries(o[id]).map(([k,l])=>'   '+k+' | '+l.join(' ; ')).join('\n'))
