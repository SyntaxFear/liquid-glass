// picture of one spot of a scene: SPOT="times side de 1280 light"
const D=__dirname+'/pics/'
module.exports=async({open},list)=>{for(const s of list){const [f,spot,lang,w,theme]=s.split(' ');const p=await open(f+'/Sp',{nogl:true,lang,width:+w,theme,wait:500,shape:2,dir:lang==='ar'?'rtl':'ltr'});await p.locator(`[data-spot=${spot}]`).screenshot({path:`${D}s-${f}-${spot}-${lang}-${w}.png`});await p.done()}}
