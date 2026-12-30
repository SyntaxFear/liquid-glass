const J = JSON.stringify
const put = async (p, s, ms = 900) => { await p.evaluate((x) => put(eval('(' + x + ')')), s); await p.waitForTimeout(ms) }
const html = (p) => p.evaluate(() => { const live = document.querySelector('[data-it]'), out = [], R = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height].map((n) => Math.round(n / 2) * 2).join(',') }
  for (const root of [live, ...document.querySelectorAll('[role=dialog]')]) { if (!root) continue
    out.push('ROOT ' + R(root))
    const t = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (t.nextNode()) { const n = t.currentNode, e = n.parentElement; if (!n.data.trim() || e.closest('.sr-only,[role=status],style,[aria-hidden=true] [style*=translate],[data-glass-letter]')) continue; const g = document.createRange(); g.selectNodeContents(n); const c = getComputedStyle(e); if (!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue; out.push(`T ${n.data.trim().slice(0, 40)} @${R(g)} ${c.color} ${c.fontSize}`) }
    for (const e of root.querySelectorAll('button,input,a,[role]:not([role=status]):not([role=presentation]),[data-mark],[data-poll-share],[data-scanner-frame]')) { if (e.closest('.sr-only')) continue; out.push([e.tagName, e.type, ['checkbox', 'radio'].includes(e.type) ? e.checked : e.value, e.disabled, ...['role', 'aria-label', 'aria-checked', 'aria-pressed', 'aria-expanded', 'aria-valuenow', 'aria-valuetext', 'aria-disabled', 'inert', 'd', 'placeholder'].map((a) => e.getAttribute(a)), e.validationMessage, R(e), e.scrollTop | 0].filter((x) => x !== null && x !== undefined && x !== '' && x !== false && x !== 0).join(' ')) }
  } return out.join('\n') })
const diff = (a, b) => { const x = a.split('\n'), y = b.split('\n'); const X = x.filter((l) => !y.includes(l)), Y = y.filter((l) => !x.includes(l)); return X.length || Y.length || x.length !== y.length ? [`${X.length}/${Y.length}`, ...X.slice(0, 5).map((l) => ' got ' + l.slice(0, 150)), ...Y.slice(0, 5).map((l) => ' new ' + l.slice(0, 150))].join('\n   ') : '' }
const T = {
  treemap: ['{active:5}', '{data:[{label:"A",value:3},{label:"B",value:1}],active:0}', '{data:[],active:null}', '{active:0,height:200}', '{data:[{label:"A",value:3,tone:"red"},{label:"B",value:1}],active:1,tone:"green",height:120}', '{data:[map1[1]],active:1,locale:"de",ofAllLabel:"Von allem"}'],
  ticket: ['{}', '{code:undefined,number:undefined,status:"used"}', '{status:"expired",variant:"glass"}', '{code:undefined,details:[],number:"9"}', '{code:"x",status:"valid",details:[{label:"Name",value:"Maximiliane Musterfrau"}]}', '{code:undefined,number:undefined,description:undefined,details:[]}'],
  hotspot: ['{open:true}', '{open:false,x:80,y:80,label:"Mast"}', '{open:true,x:5,y:95,side:"right",mark:"1"}', '{open:true,x:50,y:50,side:"left",label:"Mast"}', '{open:false,pulse:false,mark:"3"}'],
  poll: ['{value:null}', '{value:"h"}', '{value:"z",options:[{value:"z",label:"Zoo",votes:0},{value:"y",label:"Yard",votes:9}]}', '{multiple:true,value:["h","c"],voters:30}', '{value:"s",ended:true}', '{value:null,options:[]}', '{value:null,results:"always",disabled:true}', '{multiple:true,value:[],voters:30,results:"ended"}'],
  'onboarding-checklist': ['{value:[]}', '{value:["a","b","c","d"],doneTitle:"All set"}', '{value:["a"],steps:steps.slice(0,2)}', '{value:["c"],steps:steps.slice(2)}', '{value:["a"],open:false}', '{value:["a","b"],open:true,readOnly:true}', '{value:[],steps:[]}'],
  'pdf-viewer': ['{src:"A:4",page:4}', '{src:"B:30",page:20}', '{src:"B:30",page:3,zoom:2}', '{src:"B:30",page:25,zoom:"page"}', '{src:"A:4",page:2,zoom:0.5}', '{src:"C:9",page:9,zoom:"width",controls:false}', '{src:null,page:1}', '{src:"A:4",page:3,zoom:1.5,minZoom:1}', '{src:"A:4",page:2,zoom:0.5,minZoom:0.25}'],
  'weather-card': ['{}', '{temperature:-8,hours:[],high:null,low:null}', '{temperature:null,days:[],condition:"storm"}', '{temperature:104,unit:"fahrenheit",hour12:false,locale:"de"}', '{variant:"glass",note:undefined,place:"Reykjavik"}'],
  'dynamic-island': ['{expanded:null}', '{activities:acts.slice(1),expanded:"s"}', '{activities:acts,expanded:"t"}', '{activities:[],expanded:null}', '{activities:[...acts].reverse(),expanded:"t"}', '{activities:[acts[0]],expanded:null,size:"lg"}', '{activities:acts,expanded:"s",size:"sm"}', '{activities:acts,expanded:null,size:"sm"}'],
  'barcode-scanner': ['{}', '{disabled:true}', '{manual:false}', '{labels:{title:"Codigo"}}'],
  'gradient-panel': ['{value:"linear-gradient(90deg, #f00 0%, #0f0 50%, #00f 100%)"}', '{value:"radial-gradient(circle, #f00 0%, #00f 100%)",types:["radial"]}', '{value:"conic-gradient(from 45deg, #f00 0%, #0f0 20%, #ff0 40%, #0ff 60%, #00f 100%)",maxStops:3,disabled:true}', '{value:"linear-gradient(90deg, #f008 0%, #0f0 100%)",alpha:false}', '{value:"linear-gradient(90deg, #f008 0%, #0f0 100%)",alpha:true,presets:["linear-gradient(90deg, #f008 0%, #0f0 100%)"]}'],
  'gradient-picker': ['{value:"linear-gradient(90deg, #f00 0%, #0f0 50%, #00f 100%)"}', '{value:"radial-gradient(circle, #f00 0%, #00f 100%)",size:"lg"}', '{value:"linear-gradient(10deg, #f00 0%, #00f 100%)",showValue:false,disabled:true}'],
  'masked-input': ['{value:"12345678"}', '{value:"ab12",mask:"@@-##",uppercase:true}', '{value:"0412",mask:"##/##",literals:true}', '{value:"",mask:"##/##"}', '{value:"2026-01-02",mask:"####-##-##",literals:true}', '{value:"a1b2",mask:"hhhh",tokens:{h:/[0-9a-f]/i}}', '{value:"5551234",mask:["###-####","(###) ###-####"],disabled:true}'],
  'word-cloud': ['{active:3}', '{data:[{label:"one",value:4},{label:"two",value:2,tone:"red"}],active:1}', '{data:[],active:null}', '{active:0,height:160}', '{data:words.slice(5),active:2}'],
  'time-zone-picker': ['{value:"Asia/Tokyo"}', '{value:"Europe/Berlin",zones:["Europe/Berlin","UTC"]}', '{value:null,zones:["UTC"]}', '{value:"Asia/Calcutta",locale:"de"}', '{value:"Europe/Berlin",size:"lg",disabled:true}'],
  'hold-button': ['{}', '{text:"Hold to approve",tone:"blue",disabled:true}', '{variant:"soft",size:"lg"}', '{iconOnly:true,icon:"x",text:"Delete"}', '{duration:300,againLabel:"Nochmal"}'],
}
module.exports = async ({ open, ok }) => {
  const p = await open('pr/Stage', { nogl: true, width: 1000, height: 900, reduced: !process.env.MOVE })
  for (const k of (process.env.K ?? Object.keys(T).join()).split(',')) {
    const V = T[k], ms = k === 'pdf-viewer' ? 700 : 450, fresh = []
    const S = (v) => `{k:"${k}",at:"page",p:${v}}`
    for (const v of V) { await put(p, '{}', 60); await put(p, S(v), ms); fresh.push(await html(p)) }
    await p.evaluate(() => log.splice(0)); let n = 0
    for (let i = 0; i < V.length; i++) for (let j = 0; j < V.length; j++) if (i !== j) {
      await put(p, '{}', 40); await put(p, S(V[i]), ms); await p.evaluate(() => log.splice(0)); await put(p, S(V[j]), ms)
      const d = diff(await html(p), fresh[j]), l = await p.evaluate(() => log.splice(0)); if (d || l.length) { n++; console.log(k, i, '->', j, d, l.length ? J(l).slice(0, 200) : '') }
    }
    console.log('==', k, n, 'of', V.length * (V.length - 1))
  }
  await p.done()
}
