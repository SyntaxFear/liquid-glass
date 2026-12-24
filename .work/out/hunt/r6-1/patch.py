import re
B='/home/user/liquid-glass/.work/out/hunt/r6-1/fx/src/components/liquid-glass/'
def sub(f,a,b):
    s=open(B+f).read(); assert s.count(a)==1,(f,s.count(a),a); open(B+f,'w').write(s.replace(a,b))
# fields side by side share the row
sub('glass-parts.tsx',"(/(^|[\\s:])!?(w-|size-|min-w-|max-w-(?!full))/.test(className) ? '' : holds)","(!holds || /(^|[\\s:])!?(w-|size-|min-w-|max-w-(?!full)|flex-|grow|basis-)/.test(className) ? '' : `glass-holds ${holds} [.glass-holds~&]:min-w-0! [&:has(~.glass-holds)]:min-w-0!`)")
# breadcrumb as wide as its levels, and no wider than its place
sub('glass-breadcrumb.tsx',"const width = fitWidth(className) ? '' : 'w-full'","const width = `${fitWidth(className) ? '' : 'w-full'} ${noWider(className)}`")
sub('glass-breadcrumb.tsx',"import { fitWidth, FOCUS, Glyph, INK, QUIET,","import { fitWidth, FOCUS, Glyph, INK, noWider, QUIET,")
# more rows at the end of a list do not take it back
sub('glass-select.tsx',"type === 'childList' && [...addedNodes, ...removedNodes].some(isRows)","type === 'childList' && ([...removedNodes].some(isRows) || [...addedNodes].some((node) => isRows(node) && !!node.nextSibling && !mine.has(node.nextSibling)))")
sub('glass-select.tsx',"const keys = new MutationObserver((changes) => (arriving()","const mine = new Set<Node>()\n  const keys = new MutationObserver((changes) => (mine.clear(), changes.forEach((change) => change.addedNodes.forEach((node) => mine.add(node))), arriving()")
# an answer that failed is still heard of
sub('glass-item.tsx',"work.then(settled, settled)","work.then(settled, (error) => {\n        settled()\n        throw error\n      })")
