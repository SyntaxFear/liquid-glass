// [file, from, to] tried repairs (PATCH=1 node lab.cjs main <script>)
module.exports = [
 // 1 Lightbox: a finger's tap beside the picture closes it at pointerup; the click that follows it falls on the page under it
 ['glass-lightbox.tsx', "    if (!on) return does().tap(event, 'beside')", "    // (The click a finger's tap still sends would fall on the page, which is there again by then.)\n    if (!on && event.pointerType === 'touch') track?.addEventListener('touchend', (end) => end.preventDefault(), { once: true, passive: false })\n    if (!on) return does().tap(event, 'beside')"],
]
