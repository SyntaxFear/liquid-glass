// The opening's landscape: a sky, a sun and a moon, ridges behind ridges and a lake, all of it one
// fragment shader, for an hour of the day. The site's own picture, not the kit's: the kit's glass
// lies over it and bends it (dom-snapshot.ts reads a canvas like any picture).
// It is drawn when the hour or its size changes, and never on its own: at rest it costs nothing.

type Rgb = [number, number, number]
type Hour = { at: number; top: string; middle: string; low: string; glow: string; far: string; near: string }

/** The light of a day, from midnight to midnight; the hours between two are mixed. */
const DAY: Hour[] = [
  { at: 0, top: '#050a1c', middle: '#0d1b3d', low: '#233a68', glow: '#9db8ff', far: '#1b2c54', near: '#040711' },
  { at: 4.5, top: '#0d1738', middle: '#2c3569', low: '#7a5f91', glow: '#ffb59a', far: '#39406f', near: '#090d20' },
  { at: 6, top: '#7f9fdf', middle: '#c9bfe8', low: '#ffc9a8', glow: '#fff0d2', far: '#a79cc9', near: '#28305c' },
  { at: 8, top: '#8fc0f7', middle: '#cfe2fa', low: '#ffe6cf', glow: '#fffaf0', far: '#a9bfe0', near: '#1f4a72' },
  { at: 13, top: '#5fa8f5', middle: '#a9d3fb', low: '#e6f4fd', glow: '#ffffff', far: '#9cc0e2', near: '#14506b' },
  { at: 17, top: '#7fb0ee', middle: '#d3d7ee', low: '#ffdcae', glow: '#fff3d0', far: '#b3aecb', near: '#2b3f66' },
  { at: 19, top: '#4b5fae', middle: '#c78fb4', low: '#ff9d6b', glow: '#ffe2a8', far: '#8f6c9f', near: '#1d1c42' },
  { at: 20.5, top: '#141d49', middle: '#48427f', low: '#c2708a', glow: '#ffc09a', far: '#463f74', near: '#0b0d25' },
  { at: 22, top: '#060c22', middle: '#122148', low: '#2f4677', glow: '#a9c0ff', far: '#20325c', near: '#050815' },
  { at: 24, top: '#050a1c', middle: '#0d1b3d', low: '#233a68', glow: '#9db8ff', far: '#1b2c54', near: '#040711' },
]
const SUN = { rise: 5.2, set: 20.2 }
const COLOURS = ['top', 'middle', 'low', 'glow', 'far', 'near'] as const

const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb
const mix = (a: Rgb, b: Rgb, t: number) => a.map((v, i) => v + (b[i] - v) * t) as Rgb

/** The colours of an hour. */
function lightAt(hour: number) {
  const next = Math.max(1, DAY.findIndex((d) => d.at >= hour))
  const [a, b] = [DAY[next - 1], DAY[next]]
  const t = (hour - a.at) / (b.at - a.at)
  const s = t * t * (3 - 2 * t)
  return Object.fromEntries(COLOURS.map((c) => [c, mix(rgb(a[c]), rgb(b[c]), s)])) as Record<(typeof COLOURS)[number], Rgb>
}

const css = (c: Rgb) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`

/** What stands on the sky is dark while the sky is light, and light while it is dark. */
export const isNight = (hour: number) => {
  const { top, middle } = lightAt(hour)
  const [r, g, b] = mix(top, middle, 0.5).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.24
}

/** The same sky without a shader: what shows before the first drawing, and where there is no WebGL2. */
export const skyOf = (hour: number) => {
  const { top, middle, low, far, near } = lightAt(hour)
  return `linear-gradient(to bottom, ${css(top)}, ${css(middle)} 42%, ${css(low)} 68%, ${css(far)} 68.2%, ${css(near)} 100%)`
}

const VERTEX = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uScale, uNight;
uniform vec3 uSun, uMoon; // x, y in heights from the middle of the foot; z: how much of it there is
uniform vec3 uTop, uMiddle, uLow, uGlow, uFar, uNear;
out vec4 o;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(float x,float s){float i=floor(x),f=x-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(hash(vec2(i,s)),hash(vec2(i+1.,s)),f);}
/* A ridge: long swells, and less and less of the shorter ones. */
float ridge(float x,float s,float rough){
  float h=0.,a=1.,n=0.;
  for(int i=0;i<6;i++){h+=a*noise(x,s+float(i)*7.);n+=a;x=x*2.03+3.1;a*=rough;}
  return h/n;
}
const float SHORE=.235;

vec3 sky(vec2 p){
  float y=clamp((p.y-SHORE)/(1.-SHORE),0.,1.);
  vec3 c=mix(uLow,uMiddle,smoothstep(0.,.42,y));
  c=mix(c,uTop,smoothstep(.3,1.05,y));
  // The light round the sun: a wide breath of it along the horizon, and a close one.
  vec2 round_=vec2(1./uScale,1.); // (the land is squeezed where the page is narrow, a disc is not)
  float d=length((p-uSun.xy)*round_);
  c=mix(c,uGlow,uSun.z*(.55*exp(-d*3.2)+.35*exp(-d*9.)));
  c+=uGlow*uSun.z*.10*exp(-abs(p.y-SHORE-.05)*7.)*exp(-abs(p.x-uSun.x)*1.2);
  float m=length((p-uMoon.xy)*round_);
  c+=uGlow*uMoon.z*(.20*exp(-m*7.)+.08*exp(-m*2.2));
  // Stars, fewer towards the ground.
  vec2 g=p*round_*46.;vec2 id=floor(g);float r=hash(id);
  vec2 at=vec2(hash(id+3.7),hash(id+9.1))*.7+.15;
  float s=smoothstep(.075,.0,length(fract(g)-at))*step(.86,r)*(.35+.65*hash(id+1.3));
  c+=vec3(.86,.91,1.)*s*uNight*smoothstep(.15,.7,y);
  // The discs themselves, their edge one pixel soft.
  float e=1.5/uSize.y;
  c=mix(c,mix(uGlow,vec3(1.),.75),uSun.z*smoothstep(.052+e,.052-e,d));
  float moon=smoothstep(.036+e,.036-e,m);
  float seas=.10*ridge(p.x*34.+p.y*11.,2.,.6)+.06*noise(p.y*60.,4.);
  c=mix(c,vec3(.95,.96,1.)-seas,uMoon.z*moon);
  return c;
}

vec3 land(vec2 p){
  vec3 c=sky(p);
  float px=1.2/uSize.y;
  for(int i=0;i<6;i++){
    float k=float(i)/5.;
    float s=11.+float(i)*17.;
    float wide=mix(1.5,2.6,k);
    float h=ridge(p.x*wide+s*1.7,s,mix(.42,.5,1.-k));
    // Far ones stand tall in the middle distance; near ones open towards the centre, a valley to look through.
    float valley=smoothstep(.0,1.25,abs(p.x-.12+.1*sin(s)));
    float top=SHORE+mix(.10,.012,k)+(h-.28)*mix(.34,.30,k)*mix(1.,.18+1.0*valley,k);
    float in_=smoothstep(px,-px,p.y-top);
    if(in_<=0.)continue;
    vec3 col=mix(uFar,uNear,pow(k,1.25));
    // Haze lies in the valleys and is the colour of the low sky; the sun is in it on its own side.
    float depth=clamp((top-p.y)/mix(.24,.16,k),0.,1.);
    float haze=depth*mix(.62,.10,k);
    vec3 air=mix(uLow,uGlow,uSun.z*.5*exp(-abs(p.x-uSun.x)*1.6));
    col=mix(col,air,haze);
    // A rim of light on the side that looks at the sun.
    float dx=(ridge((p.x+.004)*wide+s*1.7,s,.45)-ridge((p.x-.004)*wide+s*1.7,s,.45))*30.;
    float edge=exp(-(top-p.y)*60.);
    float face=clamp(dx*sign(p.x-uSun.x),-1.,1.);
    col+=uGlow*uSun.z*max(face,0.)*mix(.16,.07,k)*edge;
    col*=1.+min(face,0.)*.08*edge;
    c=mix(c,col,in_);
  }
  // The haze over the water's edge.
  return mix(c,mix(uLow,uGlow,.3),.32*exp(-(p.y-SHORE)*90.));
}

void main(){
  vec2 p=vec2((gl_FragCoord.x-.5*uSize.x)/uSize.y*uScale,gl_FragCoord.y/uSize.y);
  vec3 c;
  if(p.y>SHORE)c=land(p);
  else{
    // The lake: the land upside down, drawn out by small flat waves that grow towards the eye.
    float d=(SHORE-p.y)/SHORE;
    float w=noise(p.y*mix(900.,150.,d)+p.x*2.,3.)-.5+.6*(noise(p.y*mix(420.,70.,d)+p.x*5.,8.)-.5);
    vec2 q=vec2(p.x+w*.028*(.15+d),SHORE+(SHORE-p.y)*1.35+w*.02*d);
    c=land(q);
    c=mix(c,mix(uMiddle,uTop,.35+.4*d),.20+.10*d);
    c*=mix(.97,.80,d);
    // The sun's (and the moon's) road on the water.
    float road=uSun.z*exp(-abs(p.x-uSun.x)*mix(26.,7.,d))+.55*uMoon.z*exp(-abs(p.x-uMoon.x)*mix(30.,9.,d));
    c+=uGlow*road*smoothstep(.05,.5,w+.12)*.55;
    // The shore: a thread of haze where the water begins.
    c=mix(c,mix(uLow,uGlow,.3),.32*exp(-d*70.));
  }
  // A grain finer than one step of the screen's colours, so no band shows in the sky.
  c+=(hash(gl_FragCoord.xy*.71)-.5)/160.;
  o=vec4(clamp(c,0.,1.),1.);
}`

/** Where a light stands on its way over the sky, `along` it from 0 to 1. */
const arc = (along: number): [number, number] => [-0.78 + 1.5 * along, 0.27 + 0.62 * Math.sin(Math.PI * Math.min(1, Math.max(0, along)))]
const share = (along: number) => Math.min(1, Math.max(0, Math.min(along, 1 - along) * 14 + 0.35))

export type Landscape = { draw: (hour: number) => void; stop: () => void }

/** Draws into `canvas`, or gives null where there is no WebGL2. */
export function createLandscape(canvas: HTMLCanvasElement): Landscape | null {
  // (The glass copies the canvas after the frame that drew it: it has to be there still.)
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' })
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
  const at = (name: string) => gl.getUniformLocation(program, name)
  const place = Object.fromEntries(['uSize', 'uScale', 'uNight', 'uSun', 'uMoon', 'uTop', 'uMiddle', 'uLow', 'uGlow', 'uFar', 'uNear'].map((n) => [n, at(n)]))

  return {
    draw(hour) {
      if (gl.isContextLost()) return
      // One and a half pixels to a px are as many as a landscape this soft can show.
      const ratio = Math.min(1.5, devicePixelRatio || 1)
      const w = Math.max(1, Math.round(canvas.clientWidth * ratio))
      const h = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(place.uSize, w, h)
      // On a tall screen the view steps back a little, so the sun does not leave it.
      const scale = Math.max(1, 1.5 / Math.max(0.6, w / h) - 0.35)
      gl.uniform1f(place.uScale, scale)
      const light = lightAt(hour)
      for (const c of COLOURS) gl.uniform3fv(place[`u${c[0].toUpperCase()}${c.slice(1)}`], light[c])
      const day = (hour - SUN.rise) / (SUN.set - SUN.rise)
      const night = ((hour - SUN.set + 24) % 24) / (24 - SUN.set + SUN.rise)
      gl.uniform3f(place.uSun, ...arc(day), day > -0.03 && day < 1.03 ? share(day) : 0)
      gl.uniform3f(place.uMoon, ...arc(0.42 + night * 0.62), night > 0 && night < 1 ? Math.min(1, Math.min(night, 1 - night) * 9) : 0)
      gl.uniform1f(place.uNight, isNight(hour) ? Math.min(1, Math.max(0, Math.min(Math.abs(hour - 4.8), 24 - hour + 4.8, Math.abs(hour - 20)) / 1.4)) : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    // (The context stays the canvas's: React may put the same canvas to work again.)
    stop() {},
  }
}
