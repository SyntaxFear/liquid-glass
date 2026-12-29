#!/bin/bash
# kit.sh <slug> : the kit's own test of it, with PATCH, in line like the others
cp ../../../new/$1.tsx ../../../new/$1.cjs . && ./run.sh $1 $1; rm -f $1.tsx $1.cjs
