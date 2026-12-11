cd "$(dirname "$0")"; n=0; for f in px-$1/*.png; do g=px-$2/$(basename $f); if cmp -s $f $g; then n=$((n+1)); else echo "differs $(basename $f)"; fi; done; echo "$n alike"
