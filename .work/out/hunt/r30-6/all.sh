#!/bin/bash
cd "$(dirname "$0")"; export HEIGHT=600
for x in "$@"; do ./go.sh $x "Page;Popover;Dialog;Sheet" light; GL=1 TAG=-gl ./go.sh $x "Page,Popover;Dialog,Sheet" dark; echo "== $x done"; done
