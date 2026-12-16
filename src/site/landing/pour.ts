import { getGlassEngine } from '@/components/liquid-glass/engine'
import { drawDom } from '@/components/liquid-glass/dom-snapshot'

import { colours } from './liquid'

// One content poured over another: a ring of liquid glass opens from where the visitor pressed. Ahead
// of it stands the old, behind it the new, and in it both are seen bent, with the colours of the page's
// liquid in the glass and a few ripples that run after it. Only the ring is drawn here, out of a picture
// of each content; what is ahead and behind is the page itself, cut along the ring's two edges.
// The site's own effect, not the kit's. One canvas for the page: there is one pour at a time.

const VERTEX = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`

/** The ring is not quite round: waves run along it. The same sum in the shader and in `reach`. */
const WAVES = [
  [5, 1.9, 0.4, 0.4],
  [8, -2.6, 2.1, 0.26],
  [13, 3.3, 4.4, 0.13],
] as const

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uOld,uNew;
uniform vec2 uSize;               // the canvas, in px
uniform float uRatio,uEdge;       // pixels to a px; how far the canvas stands out over the pictures
uniform vec4 uOldBox,uNewBox;     // the size of each picture, in px, and how much of it is filled
uniform vec2 uFrom;               // where it was pressed
uniform float uFar,uWide,uTail,uSway,uTime,uDark;
uniform vec3 uC[5];
out vec4 o;

vec3 ramp(float v){
  v=clamp(v,0.,1.)*4.;
  vec3 c=uC[0]*uC[0];
  for(int i=1;i<5;i++){vec3 n=uC[i];c=mix(c,n*n,smoothstep(0.,1.,v-float(i-1)));}
  return sqrt(c);
}
vec4 look(sampler2D s,vec2 p,vec2 box){
  vec2 q=p/box;
  vec2 in_=step(vec2(0.),q)*step(q,vec2(1.));
  return textureLod(s,vec2(q.x,q.y),0.)*in_.x*in_.y;
}
/* Both contents as they are seen at a point: the new one behind the ring's middle, the old one before it. */
vec4 both(vec2 p,float d){
  float is=smoothstep(.22*uWide,-.22*uWide,d);
  return mix(look(uOld,p,uOldBox.xy),look(uNew,p,uNewBox.xy),is);
}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uSize.y*uRatio-gl_FragCoord.y)/uRatio-uEdge;
  vec2 v=p-uFrom;float r=length(v);
  float a=atan(v.y,v.x);
  float sway=${WAVES.map(([k, pace, at, much]) => `${much.toFixed(2)}*sin(${k}.*a+${pace.toFixed(1)}*uTime+${at.toFixed(1)})`).join('+')};
  float d=r-uFar-uSway*sway;
  float cover=clamp((uWide-d)*uRatio+1.,0.,1.)*clamp((d+uTail)*uRatio+1.,0.,1.);
  if(cover<=0.){o=vec4(0.);return;}
  vec2 way=v/max(r,1.);

  // The glass is a thick round rod: what lies under it is drawn together, most at its shoulders.
  float u=clamp(d/uWide,-1.,1.);
  float m=1.-u*u;float body=m*m;
  float bend=d*.78*body;
  // What it leaves behind on the new: ripples, that die away before the tail's end.
  float t=clamp(-d/uTail,0.,1.);
  float calm=smoothstep(0.,.18,t)*(1.-smoothstep(.3,1.,t));
  float ripple=sin(d/uWide*7.5);
  bend+=ripple*calm*uWide*.085;
  // At the sides of the place it all goes out softly.
  vec2 side=min(p+uEdge,uSize-uEdge-p);
  float in_=smoothstep(0.,uEdge+26.,min(side.x,side.y));
  bend*=in_;

  float split=(.10*body+.05*calm*abs(ripple))*in_;
  vec4 r_=both(p-way*bend*(1.-split*1.8),d-bend);
  vec4 g_=both(p-way*bend,d-bend);
  vec4 b_=both(p-way*bend*(1.+split*1.8),d-bend);
  vec4 c=vec4(r_.r,g_.g,b_.b,max(g_.a,max(r_.a,b_.a)));

  // The liquid's own colours, folded along the ring.
  float fold=sin(a*3.+uTime*2.2+u*1.7)+.6*sin(a*7.-uTime*1.7+u*2.6);
  vec3 ink=ramp(.5+.31*fold);
  float much=body*mix(.62,.66,uDark)*(.72+.28*sin(a*4.-uTime*2.9+u*2.));
  much+=.10*calm*max(ripple,0.);
  much=clamp(much*in_,0.,1.);
  c=c*(1.-much)+vec4(ink,1.)*much;
  // Light along its two shoulders, stronger towards the sun; and the shade the rod casts inwards.
  float sun=.5+.5*dot(way,normalize(vec2(-.42,-.91)));
  float fore=exp(-pow((u-.62)/.10,2.))*mix(.35,1.,sun);
  float aft=exp(-pow((u+.66)/.08,2.))*mix(1.,.3,sun);
  float light=clamp((fore*.75+aft*.55)*in_,0.,1.)*mix(1.,.8,uDark);
  c=c*(1.-light)+vec4(light);
  c.rgb+=(hash(gl_FragCoord.xy)-.5)/255.*c.a;
  o=clamp(c,0.,1.)*cover;
}`

type Rgba = { canvas: HTMLCanvasElement; width: number; height: number }
/** How far the canvas stands out over the place, so that the ring is not cut at its sides. */
export const EDGE = 16

let made: ReturnType<typeof create> | undefined
let pouring = false

function create() {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  canvas.setAttribute('data-glass-skip', '')
  canvas.setAttribute('data-pour', '')
  canvas.style.cssText = `position:absolute;left:-${EDGE}px;top:-${EDGE}px;max-width:none;pointer-events:none;z-index:1`
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.error(gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join('\n'))
    return null
  }
  gl.useProgram(program)
  gl.bindVertexArray(gl.createVertexArray())
  const names = ['uOld', 'uNew', 'uSize', 'uRatio', 'uEdge', 'uOldBox', 'uNewBox', 'uFrom', 'uFar', 'uWide', 'uTail', 'uSway', 'uTime', 'uDark', 'uC']
  const u = Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(program, n)]))
  const textures = [0, 1].map((unit) => {
    const texture = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, texture)
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value)
    return texture
  })
  gl.uniform1i(u.uOld, 0)
  gl.uniform1i(u.uNew, 1)
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
  return { canvas, gl, u, textures }
}

/** Puts the shader together ahead of the first pour. */
export const warmPour = () => void (made ??= create())

/** Where the visitor last pressed, and when. */
let pressed = { x: 0, y: 0, at: -Infinity }
if (typeof window !== 'undefined') addEventListener('pointerdown', (e) => (pressed = { x: e.clientX, y: e.clientY, at: performance.now() }), { capture: true, passive: true })

/** Where a pour begins: at the press, or at what has the focus if a key did it, or in the middle of the place. */
function origin(box: DOMRect) {
  if (performance.now() - pressed.at < 1500) return { x: pressed.x - box.left, y: pressed.y - box.top }
  const has = document.activeElement
  if (has?.matches(':focus-visible') && has !== document.body && !has.matches('input[type=search]')) {
    const r = has.getBoundingClientRect()
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }
  }
  return { x: box.width / 2, y: Math.min(box.height, innerHeight - box.top) / 2 }
}

function picture(el: HTMLElement, ratio: number): Rgba {
  const box = el.getBoundingClientRect()
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(box.width * ratio))
  canvas.height = Math.max(1, Math.round(box.height * ratio))
  const pen = canvas.getContext('2d')!
  pen.scale(ratio, ratio)
  // (Only what is on the screen, and a little more for a scroll on the way: the rest is never seen.)
  drawDom(pen, el, { origin: box, region: { left: box.left, right: box.right, top: Math.max(box.top, -200), bottom: Math.min(box.bottom, innerHeight + 200) } })
  return { canvas, width: box.width, height: box.height }
}

const POINTS = 132
/** The ring's edge at `far`, as a closed path in px; `off` px outside its middle. */
function around(from: { x: number; y: number }, far: number, sway: number, time: number, off: number) {
  let path = ''
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * Math.PI * 2 - Math.PI
    let wave = 0
    for (const [k, pace, at, much] of WAVES) wave += much * Math.sin(k * a + pace * time + at)
    const r = Math.max(0, far + sway * wave + off)
    path += `${i ? 'L' : 'M'}${(from.x + Math.cos(a) * r).toFixed(1)} ${(from.y + Math.sin(a) * r).toFixed(1)}`
  }
  return `${path}Z`
}

/** How long a pour takes, in seconds, whatever the size of the place. */
const TAKES = 1.05

export type Pour = { /** Something else is waiting: the rest goes by quickly. */ hurry: () => void; stop: () => void }

/**
 * Pours `next` over `old` in `box`; both lie in it already, `next` unseen (`opacity: 0`). Null where it
 * cannot be: no WebGL2, one is under way elsewhere, or the place is out of sight. `done` is called once,
 * when all is as the page has it again.
 */
export function pour(box: HTMLElement, old: HTMLElement, next: HTMLElement, hue: number, done: () => void): Pour | null {
  const engine = getGlassEngine()
  const at = box.getBoundingClientRect()
  if (!engine || pouring || at.bottom < 0 || at.top > innerHeight || !at.width) return null
  made ??= create()
  if (made?.gl.isContextLost()) made = create()
  if (!made) return null
  const { canvas, gl, u, textures } = made
  // (In the ring everything is bent and on its way: a phone's third pixel to a px would be drawn for nobody.)
  const ratio = Math.min(matchMedia('(pointer: coarse)').matches ? 1.5 : 2, devicePixelRatio || 1)
  let pictures: Rgba[]
  try {
    // (Seen for the picture alone: nothing is painted between these lines.)
    next.style.opacity = ''
    pictures = [picture(old, ratio), picture(next, ratio)]
    pictures.forEach((p, i) => {
      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, textures[i])
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.canvas)
    })
  } catch {
    next.style.opacity = '0'
    return null
  }
  pouring = true
  const from = origin(at)
  const width = at.width + 2 * EDGE
  const height = Math.max(...pictures.map((p) => p.height)) + 2 * EDGE
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  const full = Math.max(56, Math.min(120, at.width * 0.13))
  const tail = full * 2.2
  // From the nearest point of the place (it may have been pressed outside it) to past its furthest corner.
  const [bx, by] = [Math.max(-from.x, 0, from.x - at.width), Math.max(-from.y, 0, from.y - height)]
  const start = Math.max(0, Math.hypot(bx, by) - full - 8)
  const end = Math.hypot(Math.max(from.x, at.width - from.x), Math.max(from.y, height - from.y)) + tail + 24
  const ink = getComputedStyle(box).color.match(/[\d.]+/g)?.map(Number) ?? [0]
  const dark = /^(lab|oklab|lch|oklch)/.test(getComputedStyle(box).color) ? ink[0] > (ink[0] > 1 ? 50 : 0.5) : ink[0] > 128
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.uniform2f(u.uSize, width, height)
  gl.uniform1f(u.uRatio, ratio)
  gl.uniform1f(u.uEdge, EDGE)
  gl.uniform4f(u.uOldBox, pictures[0].width, pictures[0].height, 0, 0)
  gl.uniform4f(u.uNewBox, pictures[1].width, pictures[1].height, 0, 0)
  gl.uniform2f(u.uFrom, from.x, from.y)
  gl.uniform1f(u.uDark, dark ? 1 : 0)
  gl.uniform3fv(u.uC, colours(hue).flat())

  let [gone, time, pace, live] = [0, 0, 1, true]
  const draw = () => {
    // Off gently, then on at an even pace: it leaves the place, and does not stop in it.
    const s = gone / TAKES
    const share = s < 0.4 ? (s * s) / 0.64 : 0.25 + (s - 0.4) * 1.25
    const far = start + (end - start) * share
    const grown = Math.min(1, far / (full * 2.5) + (start > 0 ? 1 : 0.12))
    const wide = full * grown
    const back = tail * grown
    const sway = Math.min(26, far * 0.09) * grown
    gl.uniform1f(u.uFar, far)
    gl.uniform1f(u.uWide, wide)
    gl.uniform1f(u.uTail, back)
    gl.uniform1f(u.uSway, sway)
    gl.uniform1f(u.uTime, time)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    next.style.clipPath = `path("${around(from, far, sway, time, -back)}")`
    const big = 6000
    old.style.clipPath = `path(evenodd, "M${-big} ${-big}H${big}V${big}H${-big}Z${around(from, far, sway, time, wide)}")`
  }
  const stop = () => {
    if (!live) return
    live = pouring = false
    canvas.remove()
    next.style.clipPath = ''
    old.style.clipPath = ''
  }
  draw()
  box.append(canvas)
  engine.drive((dt) => {
    if (!live) return false
    const d = Math.min(dt, 0.05) * pace
    gone += d
    time += d
    if (gone < TAKES) return draw(), true
    // (The old one goes with the render that `done` asks for: until then it stays out of sight.)
    const hide = old.style
    stop()
    hide.visibility = 'hidden'
    done()
    return false
  })
  return { hurry: () => (pace = 2.6), stop }
}
