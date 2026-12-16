s=open('.work/out/jd/t3.cjs').read()
a=s.index(' const V={');b=s.index('\n',a)
BOX='X>div'
v=''' const F="X>div>div>span>span",Sd="X>span:last-child";const V={box:'X>div{border-radius:inherit}',boxgrid:'X>div,X>div>div{border-radius:inherit}',noiso:'X>div{isolation:auto}',nomaskside:'X>span{mask:none!important;-webkit-mask:none!important} td::after,th::after,X>div>div>span{display:none!important}',ownclip:'X>span{clip-path:inset(16px 16px 16px 0 round 0 20px 20px 0)} X>div>div>span>span{clip-path:inset(16px round 20px 20px 0 0)} thead th:first-child::after{clip-path:inset(16px 16px 16px 16px round 20px 0 0 0)!important}',panelauto:'[data-glass-panel],[data-glass-host]{isolation:auto!important}'}'''
s=s[:a]+v+s[b:]
s=s.replace("'v-'","'w-'").replace("trOut:","tlIn:P(x+2,y+2),tlOut:P(x-5,y+2),trOut:")
open('.work/out/jd/t4.cjs','w').write(s)
