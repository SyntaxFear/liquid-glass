const fs=require('fs')
for(const s of process.argv.slice(2)){let t=fs.readFileSync('/home/claude/liquid-glass/public/docs/'+s+'.md','utf8')
 let sec='',code=0,out=[];for(const l of t.split('\n')){if(/^## /.test(l)&&!code)sec=l.slice(3);if(/^```/.test(l)){code=!code;if(sec==='Usage')out.push(l);continue}
 if(code&&sec!=='Usage')continue;if(!l.trim()||/^The code on this page|^\| ---|^\| Prop|^Source:|^> The .*UI SDK/.test(l))continue;out.push(l)}
 console.log('\n##### '+out.join('\n'))}
