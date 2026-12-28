#!/bin/bash
# install.sh <main|tree>: the command a page shows, with the real shadcn CLI, in projects made today by create-next-app and create-vite.
# From the tree's BUILT registry (run `pnpm build` in it first). Ten projects: Next.js and Vite, a base style (the CLI's own default)
# and new-york, the whole kit and single items; and the whole kit in both as their makers made them a year ago (`npm --before`). Per project: the CLI's files are the tree's own, byte for byte, under the header the
# registry puts; the versions written down are exact; `npm run build` passes with the demos of what was installed on a page; the linter
# has no word on the kit; a wrong prop in the project's own code is still found. The whole kit in Next.js (today's, and a year old): every example
# of the docs, as its page shows it, on pages of the server's, and every `asChild` on elements a server component wrote, opened in a browser from
# `next start` and `next dev`: no error, no overlay, no hydration message (install-open.cjs). PASS or FAIL per project.
# HAND=1: where ui.shadcn.com cannot be reached, the files and packages are put in as the registry says, without the CLI (install-hand.cjs). It then proves nothing of the CLI: say so.
# ONLY=<part of a name> runs some of them; KEEP=1 keeps the projects; FRESH=1 makes the empty projects anew (else once a day).
W=/home/user/liquid-glass/.work; T=$W/..; [ "$1" = main ] || T=$W/trees/$1; T=$(realpath "$T")
R=$T/.output/public/r; [ -f $R/liquid-glass.json ] || { echo "no built registry in $T: pnpm build first"; exit 1; }
B=${INSTALL_DIR:-/tmp/liquid-glass-install}; S=$B/seed; mkdir -p $S $B/config; export NEXT_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 CI=1 XDG_CONFIG_HOME=$B/config # (create-next-app keeps the last answers there: here it has none.)
export NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS=1 # (An older Next.js fetches its fonts through this machine's proxy.)
CLI=$(grep -o "SHADCN_VERSION = '[^']*'" $T/src/site/config.ts | cut -d"'" -f2)
AGO=$(date -d '1 year ago' +%F)
SINGLES="button select date-picker field" # (Field is what Date Picker's own page has one install with it.)

# ── The empty projects, as their makers' own answers make them ──
seed() { # next|vite|next-ago|vite-ago
  local d=$S/$1; [ -z "$FRESH" ] && [ -f $d/.made ] && [ "$(cat $d/.made)" = "$(date +%F) $CLI" ] && return
  rm -rf $d; cd $S; echo "making $1"; local then=(); [[ $1 == *-ago ]] && then=(env npm_config_before=$AGO)
  if [[ $1 == next* ]]; then "${then[@]}" npx -y create-next-app@latest $1 --yes --use-npm --disable-git > $1.log 2>&1 || return 1
  else
    "${then[@]}" npm create -y vite@latest $1 -- --template react-ts > $1.log 2>&1 && cd $1 && "${then[@]}" npm install >> ../$1.log 2>&1 && "${then[@]}" npm install tailwindcss @tailwindcss/vite >> ../$1.log 2>&1 || return 1
    # (What Tailwind's and shadcn's own guides for Vite say to add.)
    node -e "
      const fs=require('fs'),on=(f,g)=>fs.writeFileSync(f,g(fs.readFileSync(f,'utf8')))
      on('vite.config.ts',s=>\"import tailwindcss from '@tailwindcss/vite'\nimport path from 'node:path'\n\"+s.replace('plugins: [react()],',\"plugins: [react(), tailwindcss()],\n  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },\"))
      on('src/index.css',s=>\"@import 'tailwindcss';\n\"+s)
      const paths='\"paths\": { \"@/*\": [\"./src/*\"] }'
      on('tsconfig.json',s=>s.replace('{','{ \"compilerOptions\": { '+paths+' },'))
      on('tsconfig.app.json',s=>s.replace('\"compilerOptions\": {','\"compilerOptions\": { '+paths+','))"
  fi
  [ -n "$HAND" ] && { cd $d && echo '{"style": "base-nova"}' > components.json && npm install @hugeicons/react @hugeicons/core-free-icons >> ../$1.log 2>&1 && echo "$(date +%F) $CLI" > .made; return; }
  cd $d && npx -y shadcn@$CLI init -y -b base -p nova < /dev/null >> ../$1.log 2>&1 && npm install @hugeicons/react @hugeicons/core-free-icons >> ../$1.log 2>&1 && echo "$(date +%F) $CLI" > .made
}
for k in next vite next-ago vite-ago; do seed $k || { echo "FAIL: no empty $k project, see $S/$k.log"; tail -5 $S/$k.log; exit 1; }; done

# ── The registry, on an address as the site's is ──
rm -f $B/port; node -e "const h=require('http'),fs=require('fs');h.createServer((q,a)=>fs.readFile('$R/'+q.url.split('/').pop(),(e,d)=>{a.writeHead(e?404:200,{'content-type':'application/json'});a.end(d)})).listen(0,'127.0.0.1',function(){console.log(this.address().port)})" > $B/port & SRV=$!; trap "kill $SRV" EXIT
until [ -s $B/port ]; do sleep .1; done; PORT=$(cat $B/port); bad=0

for style in base-nova new-york; do for kind in next vite next-ago vite-ago; do for what in whole single; do
  [[ $kind == *-ago && $style$what != base-novawhole ]] && continue
  cd $B; name=$kind-$style-$what; [[ $name == *"$ONLY"* ]] || continue
  P=$B/$name; rm -rf $P; cp -a $S/$kind $P; cd $P; t0=$SECONDS; no=()
  sed -i "s/\"style\": \"[^\"]*\"/\"style\": \"$style\"/" components.json
  items=$SINGLES; [ $what = whole ] && items=liquid-glass
  # (PDF Viewer's own page has one put pdf.js in, at this version. The examples read the site's own guide.)
  PDF=$(node -p "require('$T/package.json').devDependencies['pdfjs-dist'] ?? ''"); [ $what = whole ] && [ -n "$PDF" ] && { npm install --save-exact pdfjs-dist@$PDF > pdf.log 2>&1 || no+=("pdfjs-dist"); cp $T/public/guide.pdf public/; }
  [ -n "$HAND" ] && { node $W/tools/install-hand.cjs $R $P $items > add.log 2>&1 || no+=("add by hand: $(tail -1 add.log)"); } || for i in $items; do npx -y shadcn@$CLI add http://127.0.0.1:$PORT/r/$i.json < /dev/null > add-$i.log 2>&1 || no+=("add $i"); done
  open=; [[ $kind == next* && $what$style == wholebase-nova ]] && open=1
  PAGES=$open node $W/tools/install-check.cjs $T $R $P $items > check.log 2>&1 || no+=("$(tail -1 check.log)")
  npm run build > build.log 2>&1 || no+=("build: $(grep -m1 -iE 'error' build.log | cut -c1-200)")
  # (The linter the project came with, ESLint or Oxlint: only the kit's files count here.)
  npx --no-install $(node -p "require('./package.json').scripts.lint.split(' ')[0]") $(ls -d {src/,}components/liquid-glass 2>/dev/null) > lint.log 2>&1; grep -qE "^Error|Usage|not found|canceled" lint.log && no+=("no linter ran: $(head -1 lint.log | cut -c1-160)"); grep -qE "(error|warning)s? *(\(|$)|^✖|[1-9][0-9]* (error|warning)" lint.log && no+=("lint: $(tail -3 lint.log | tr '\n' ' ' | cut -c1-160)")
  # Every example on a page of the server's, from `next start` and from `next dev`, in a browser.
  [ -n "$open" ] && { OLD=$([[ $kind == *-ago ]] && echo 1) node $W/tools/install-open.cjs $P > open.log 2>&1 || no+=("$(tail -1 open.log)"); }
  # A wrong prop in the project's own file.
  D=app; [[ $kind == vite* ]] && D=src; echo "import { GlassButton } from '@/components/liquid-glass/glass-button'; export const Wrong = () => <GlassButton material=\"wood\">x</GlassButton>" > $D/wrong.tsx
  npx --no-install tsc --noEmit $([[ $kind == vite* ]] && echo "-p tsconfig.app.json") > tsc.log 2>&1; rm $D/wrong.tsx
  { grep -q "wrong.tsx.*TS2322" tsc.log && [ "$(grep -c 'error TS' tsc.log)" = 1 ]; } || no+=("types: $(grep -v wrong.tsx tsc.log | head -1 | cut -c1-160)")
  if [ ${#no[@]} = 0 ]; then echo "PASS $name ($((SECONDS-t0)) s, $(head -1 check.log)${open:+; $(tail -1 open.log)})"; [ -n "$KEEP" ] || rm -rf $P; else bad=1; echo "FAIL $name (kept: $P)"; printf '     %s\n' "${no[@]}"; fi
done; done; done
[ $bad = 0 ] && echo "$1: ALL PASS" || echo "$1: FAILED"; exit $bad
