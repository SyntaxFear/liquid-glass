cd /home/user/liquid-glass
set -- $(ls .work/trees/fields/src/docs/demos | grep -E "^glass-(field|form|input-group|number-input|password-input|phone-input|otp-input|tags-input|native-select|combobox|multi-select|textarea)-" | sed 's/.tsx//')
while [ $# -gt 0 ]; do node .work/tools/shoot.cjs fields ${@:1:5}; shift $(( $# < 5 ? $# : 5 )); done
echo DONE
