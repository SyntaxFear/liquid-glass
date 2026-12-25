// nav menu header in `before`; toc pill long list with bar, double click; navmenu long panel
module.exports=async({open})=>{const t=process.argv[2];for(const w of [390,600]){const p=await open('head',{width:w,height:300,theme:'dark'});await p.waitForTimeout(500);console.log(t,'head',w,'over',await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth))}}
