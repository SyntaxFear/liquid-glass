const K=require(process.env.K)
module.exports=async(x)=>{const{ok}=x;for(const t of(process.env.T||'clinic').split(','))try{await require(process.env.K.replace('kit.cjs','t-'+t+'.cjs'))({...x,K,V:process.env.V||'desk'})}catch(e){ok(t+' to the end',false,e.message.slice(0,700))}}
