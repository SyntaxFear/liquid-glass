const fs=require('fs'),path=require('path');const {ROOT}=require('./site.cjs');const red=new Set(fs.readFileSync(ROOT+'/_redirects','utf8').split('\n').map(l=>l.split(/\s+/)[0]))
const files=[];(function w(d){for(const f of fs.readdirSync(d)){const p=d+'/'+f;if(fs.statSync(p).isDirectory()){if(!/assets$/.test(p))w(p)}else if(f.endsWith('.html'))files.push(p)}})(ROOT)
const ids={};const get=u=>{const c=u==='/'?ROOT+'/index.html':[ROOT+u,ROOT+u+'.html'].find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());return c}
const bad={}
for(const f of files){const h=fs.readFileSync(f,'utf8').replace(/<script[\s\S]*?<\/script>/g,'');const me=f.slice(ROOT.length).replace(/\.html$/,'').replace(/^\/index$/,'/');
for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){let u=m[1].replace(/&amp;/g,'&');if(/^(https?:|data:|mailto|tel|blob)/.test(u)){continue}
let [p,a]=u.split('#');p=p.split('?')[0]||me;if(!p.startsWith('/'))p=path.posix.join(path.posix.dirname(me),p);if(p.length>1)p=p.replace(/\/$/,'');const g=get(p);const k=u;if(!g&&!red.has(p)){(bad[k]??=new Set).add(me);continue}
if(a&&g&&g.endsWith('.html')){ids[g]??=new Set([...fs.readFileSync(g,'utf8').matchAll(/ id="([^"]+)"/g)].map(x=>x[1]));if(!ids[g].has(a))(bad[k]??=new Set).add(me)}}}
for(const k in bad)console.log(k,[...bad[k]].slice(0,4).join(' '),bad[k].size)
console.log(files.length)
