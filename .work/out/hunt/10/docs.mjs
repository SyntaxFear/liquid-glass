const C=await import('/home/user/liquid-glass/src/docs/content.ts');import fs from 'fs';
console.log(Object.keys(C));fs.writeFileSync('/home/user/liquid-glass/.work/out/hunt/10/pages.json',JSON.stringify({pages:C.PAGES??C.DOCS,releases:C.RELEASES,version:C.VERSION},null,1))
