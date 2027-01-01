const D='dom-snapshot.ts'
// A1: the key knows the colours of the parts and the variables the drawing names
const A=[
[D,"{ key: string; image: HTMLImageElement; before?: HTMLImageElement }>()","{ key: string; names: string[]; image: HTMLImageElement; before?: HTMLImageElement }>()"],
[D,"  const key = `${color}|${cacheKey}|${Math.round(box.w)}x${Math.round(box.h)}`\n  let entry = svgCache.get(svg)\n  if (!entry || entry.key !== key) {\n",
`  const its = getComputedStyle(svg)
  // (A class or a variable further up may colour its parts anew, and nothing of the drawing itself has changed. Of a large one the first hundred parts are asked.)
  const paints = [...svg.querySelectorAll('*')].slice(0, 100).map((part) => {
    const style = getComputedStyle(part)
    return style.animationName === 'none' ? style.fill + style.stroke + style.stopColor : ''
  })
  const keyWith = (names: string[]) => [color, cacheKey, Math.round(box.w), Math.round(box.h), ...paints, ...names.map((name) => its.getPropertyValue(name))].join('|')
  let entry = svgCache.get(svg)
  if (!entry || entry.key !== keyWith(entry.names)) {
`],
[D,"    const its = getComputedStyle(svg)\n    for (const name of new Set(clone.outerHTML.match(/--[\\w-]+/g))) clone","    const names = [...new Set(clone.outerHTML.match(/--[\\w-]+/g))]\n    for (const name of names) clone"],
[D,"entry = { key, image, before","entry = { key: keyWith(names), names, image, before"],
]
// B: what a class gives a part of a drawing
const B=[
[D,"const LINES = ['stroke-width', ","/** Only where a class may have given them. */\nconst SHAPES = ['x', 'y', 'width', 'height', 'cx', 'cy', 'r', 'rx', 'ry', 'd', 'clip-path', 'filter', 'vector-effect', 'paint-order', 'text-transform', 'text-decoration-line']\nconst LINES = ['stroke-width', 'stroke-dashoffset', "],
[D,"...(original instanceof SVGStopElement ? STOPS : [])])\n","...(original instanceof SVGStopElement ? STOPS : []), ...(original instanceof SVGUseElement ? ['color'] : []), ...(still && original.classList.length ? SHAPES : [])])\n"],
]
// B: an icon with room round it (size-10 p-2, border)
const C=[[D,"      drawSvg(ctx, element, style.color, box, onStale, cacheKey)\n",`      // (A drawing lies inside of its own border and the room round it.)
      const [top, right, bottom, left] = (['Top', 'Right', 'Bottom', 'Left'] as const).map((side) => parseFloat(style[\`padding\${side}\`]) + parseFloat(style[\`border\${side}Width\`]))
      drawSvg(ctx, element, style.color, { ...box, x: box.x + left, y: box.y + top, w: box.w - left - right, h: box.h - top - bottom }, onStale, cacheKey)
`]]
// B: a photo in a drawing
const P=[[D,"    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')\n",`    // (An image of a drawing fetches nothing: its photos are put in.)
    clone.querySelectorAll('image').forEach((part) => {
      const src = part.href.baseVal
      if (!src || src.startsWith('data:')) return
      const photo = imageCopy(new URL(src, document.baseURI).href)
      const came = () => {
        const now = svgCache.get(svg)
        if (now) now.key = ''
        onStale?.()
      }
      if (!isLoaded(photo, came) || !isClean(photo)) return
      const sheet = document.createElement('canvas')
      const k = Math.min(1, (2 * Math.max(box.w, box.h)) / Math.max(photo.naturalWidth, photo.naturalHeight))
      sheet.width = Math.max(1, photo.naturalWidth * k)
      sheet.height = Math.max(1, photo.naturalHeight * k)
      sheet.getContext('2d')?.drawImage(photo, 0, 0, sheet.width, sheet.height)
      part.setAttribute('href', sheet.toDataURL())
    })
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
`]]
// B: words of HTML in a drawing (foreignObject)
const F=[[D,"      target.removeAttribute('class')\n","      target.removeAttribute('class')\n      if (!(original instanceof SVGElement)) return void (target.style.cssText = [...style].filter((name) => !/^(-webkit-|animation|transition)/.test(name)).map((name) => `${name}:${style.getPropertyValue(name)}`).join(';'))\n"]]
module.exports=(process.env.ONLY||'ABCPF').split('').flatMap(k=>({A,B,C,P,F})[k])
