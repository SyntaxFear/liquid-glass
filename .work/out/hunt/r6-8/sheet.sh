# sheet.sh dir out step cols w [files grep]: 
python3 m.py $2 $4 $5 $(ls $1/*.jpg | grep -E "$3")
