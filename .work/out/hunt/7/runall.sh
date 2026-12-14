cd /home/user/liquid-glass/.work
for k in "TH=light NOGL=1" "TH=light NOGL=1" "TH=dark NOGL=1" "TH=dark NOGL=1" "TH=light" "TH=light" "TH=light" "TH=light" "TH=light"; do env $k timeout 500 node tools/try.cjs main out/hunt/7/gl.cjs | tail -1; done
