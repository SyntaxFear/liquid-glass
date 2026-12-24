from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/s/327986534439/scratchpad/r10/'
F=lambda n,b=True:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'%('-Bold' if b else ''),n)
def sheet(src,out,title,rows):
    a,b=(Image.open(f'{D}{src}-{k}.png').convert('RGB') for k in ('now','new')); s=a.width/960; W=760; LX=24; cw=0
    hs=[round((r[1][3]-r[1][1])*min(3,W/(r[1][2]-r[1][0]))) for r in rows]
    S=Image.new('RGB',(2*W+3*LX,110+sum(h+58 for h in hs)+10),'#ffffff'); d=ImageDraw.Draw(S)
    d.text((LX,14),title,fill='#111',font=F(28)); d.text((LX,62),'NOW',fill='#c1121f',font=F(26)); d.text((2*LX+W,62),'AFTER',fill='#0a7d33',font=F(26)); y=106
    for (name,box),h in zip(rows,hs):
        d.text((LX,y+8),name,fill='#444',font=F(20,False)); y+=38
        for k,i in enumerate((a,b)):
            c=i.crop(tuple(round(v*s) for v in box)); z=h/c.height; c=c.resize((round(c.width*z),h),Image.LANCZOS); bg=Image.new('RGB',(W,h),'#ebebed'); bg.paste(c,(0,0)); S.paste(bg,(LX+k*(W+LX),y))
        y+=h+20
    S.save(out); print(S.size)
E='/home/user/evidence/'
sheet('s-wait',E+'choice-A-loading.png','A. The sign that something is loading',[('Action Button (stays as it is)',(8,32,258,84)),('Form button',(304,112,594,162)),('Split Button',(304,32,554,84)),('Copy Button',(600,32,850,84)),('Trace: the AI is working',(600,146,850,174)),('Spinner',(8,212,258,248))])
sheet('s-fold',E+'choice-B-arrows.png','B. The arrow on things that open and close',[('Collapsible, closed (stays as it is)',(10,30,300,96)),('Collapsible, open (stays as it is)',(10,120,300,220)),('Trace, closed',(10,246,220,274)),('Trace, open',(10,302,260,366)),('Sidebar group, open',(318,196,552,342))])
