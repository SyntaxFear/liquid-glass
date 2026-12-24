cd /home/user/liquid-glass/.work/out/s6
node ../../tools/sizes.cjs s6 > ../s6-final.txt 2>&1
for a in 0 1 2; do PART=$a/3 node ../../tools/try.cjs s6 demos.cjs > d-s6-$a.txt 2>&1; done
node cmpd.cjs > cmpd.txt
node ../../tools/sizes.cjs main > ../s6-main-final.txt 2>&1
cd ../../..; CHECKER=1 node .work/tools/check.cjs s6 date-picker date-range-picker time-picker breadcrumb menubar listbox sortable-list tree-view signature-pad file-upload image-cropper password-input input-group native-select tab-bar chip rating action-bar toggle-group split-button toolbar code-block description-list audio-player color-picker emoji-picker > .work/out/s6/check.txt 2>&1
