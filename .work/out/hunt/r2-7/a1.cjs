process.env.BARS='1'
const D=__dirname+'/'
module.exports=async({open,ok})=>{
  const o={theme:'dark',width:900,height:760}
  let p=await open('m-chat',o)
  await p.screenshot({path:D+'chat1.png'})
  await p.mouse.move(400,300); await p.mouse.wheel(0,-2000); await p.waitForTimeout(600)
  await p.screenshot({path:D+'chat2.png'})
  await p.evaluate(()=>add(3)); await p.waitForTimeout(700); await p.screenshot({path:D+'chat3.png'})
  await p.context().close()
  for (const d of ['glass-message-basic','glass-message-status','glass-attachment-basic','glass-attachment-states','glass-file-upload-basic','glass-file-upload-avatar','glass-file-upload-button','glass-file-upload-form','glass-questionnaire-basic','glass-voice-input-basic','glass-trace-tools','glass-image-cropper-basic']) { p=await open(d,o); await p.waitForTimeout(400); await p.screenshot({path:D+'s-'+d+'.png'}); await p.context().close() }
}
