module.exports=async({open,ok})=>{const p=await open('svg/Svg',{nogl:true,quiet:true,width:1000,height:560,wait:600});await p.evaluate(()=>snap());await p.waitForTimeout(800);
const at=(n)=>p.evaluate((n)=>{const c=document.querySelector(`[data-c="${n}"]`).getBoundingClientRect(),b=document.querySelector('.grid').getBoundingClientRect();return[...document.querySelector('canvas').getContext('2d').getImageData(c.left-b.left+30,c.top-b.top+30,1,1).data]},n)
const teal=(v)=>v[1]>v[0]+60&&v[3]>200,red=(v)=>v[0]>200&&v[1]<80&&v[3]>200
for(const n of ['insty','instyop','shvar','shsty','shpat','symvar','symcls']){const v=await at(n);ok(n+' teal',teal(v),v.join())}
for(const n of ['shcls','shtw','shcur','ringa','styw']){const v=await at(n);ok(n+' red',red(v),v.join())}
const v=await at('styop');ok('styop pale',v[3]>30&&v[3]<80,v.join());await p.screenshot({path:__dirname+'/pic/svg.png'});await p.done()}
