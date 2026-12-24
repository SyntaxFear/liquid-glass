# sh.sh mode from to : two sheets
f=$(ls s-$1/*.jpg | awk -F/ -v a=$2 -v b=$3 '{n=substr($2,1,3)+0; if(n>=a&&n<=b)print}'); python3 m.py x.jpg 10 280 $f; python3 -c "
from PIL import Image;i=Image.open('x.jpg');print(i.size);h=i.height//2
i.crop((0,0,i.width,h)).save('x1.jpg');i.crop((0,h,i.width,i.height)).save('x2.jpg')"
