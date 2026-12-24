const T=process.argv[2],D=__dirname
module.exports=async({open})=>{for(const job of process.env.JOBS.split(' ')){const [d,theme,w]=job.split(',');const p=await open(d,{theme,phone:w==='390',width:900,height:760,deviceScaleFactor:1});await p.waitForTimeout(+process.env.MS||2500);await p.screenshot({path:`${D}/px/${T}-${d.replace(/\W/g,'_')}-${theme}-${w}.png`});await p.context().close()}}
