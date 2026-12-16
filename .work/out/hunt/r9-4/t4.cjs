const {run}=require('./h.cjs')
run(async({each})=>{
 await each('glass-file-upload-button',{},async(h,q)=>{await h.press(h.p.getByRole('button',{name:/^Remove/}).first(),700);console.log(await h.txt())})
 await each('glass-image-cropper-dialog',{},async(h,q)=>{await h.press(h.b('Crop'),1500);console.log((await h.state()).out)})
})
