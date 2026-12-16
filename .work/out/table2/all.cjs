module.exports=async(x)=>{process.env.FINAL=1;for(const f of ["./corner.cjs","./pick.cjs","./prove.cjs"])try{await require(f)(x)}catch(e){x.ok(f,false,e.message.slice(0,400))}}
