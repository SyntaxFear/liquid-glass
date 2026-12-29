#!/bin/bash
cd /home/user/liquid-glass; timeout ${T:-230} node .work/tools/try.cjs main .work/out/hunt/r25-4/$1.cjs 2>&1 | cut -c1-500
