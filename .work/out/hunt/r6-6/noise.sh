sed 's/^glass-//' $1 | grep -v "date-reel.*HIDDEN\|placeholder\|on 0,136,255\|on 0,122,255\|ink 255,255,255 on \(0\|1\),1[0-9]*,2[0-9]*" | cut -c1-210
