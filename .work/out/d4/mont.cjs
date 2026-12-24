const L=require('../../tools/lib.cjs');(async()=>{const b=await L.launch();const [out,cols,w,...f]=process.argv.slice(2);await L.montage(b,out,+cols,+w,f.map(x=>[x,x]));await b.close()})()
