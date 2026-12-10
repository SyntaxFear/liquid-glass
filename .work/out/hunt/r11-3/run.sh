#!/bin/sh
cd "$(dirname "$0")"; SCENES=nest timeout ${LIMIT:-400} node lab.cjs ${TREE:-main} "$1" 2>&1 | grep -v "38;5\|^$\|IMPORT" | cut -c1-420
