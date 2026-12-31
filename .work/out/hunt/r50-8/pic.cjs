module.exports=async({open,settle})=>{const p=await open('pic/Fields',{width:440,height:900,theme:'dark',wait:9000});await p.screenshot({path:__dirname+'/pic.png',timeout:60000});await p.done()}
