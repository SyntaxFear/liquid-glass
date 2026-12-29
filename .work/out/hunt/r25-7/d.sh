#!/bin/bash
cd /home/user/liquid-glass; timeout ${T:-115} node .work/tools/try.cjs main .work/out/hunt/r25-7/d.cjs 2>&1 | cut -c1-1500
