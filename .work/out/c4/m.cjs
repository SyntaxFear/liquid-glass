const L=require('./lib.cjs');const [out,cols,w,...f]=process.argv.slice(2);(async()=>{const b=await L.launch();await L.montage(b,out,+cols,+w,f.map(x=>[x,x+'.png']));await b.close()})()
