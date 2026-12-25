// The landing page's liquid: a few drops that hang together, drawn as one body by one fragment
// shader. Inside, colours fold into each other like silk; at the edge the body bends them as thick
// glass does. Its drops are moved here by springs, so it can be pulled, split and splashed.
// The site's own picture, not the kit's. It is drawn only while it is seen.

type Rgb = [number, number, number]
export type Shape = 'one' | 'many' | 'ring' | 'wave'
/** What the visitor has made of it: the same for every body on the page. */
export type Mood = { shape: Shape; /** 0 to 360 */ hue: number; /** 0 to 1 */ wild: number }

const DROPS = 8
const TAU = Math.PI * 2

/** An OKLCH colour as linear-light-free sRGB, clamped. */
export function oklch(l: number, c: number, hue: number): Rgb {
  const h = (hue * Math.PI) / 180
  const [a, b] = [c * Math.cos(h), c * Math.sin(h)]
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S, -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S, -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S].map((v) => {
    const x = Math.min(1, Math.max(0, v))
    return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055
  }) as Rgb
}
/** The body's five colours round the one that was chosen, in their order: a light one before it, and three after it. */
export const colours = (hue: number) => [oklch(0.88, 0.12, hue - 52), oklch(0.62, 0.22, hue), oklch(0.6, 0.25, hue + 38), oklch(0.72, 0.21, hue + 88), oklch(0.86, 0.13, hue + 138)]
export const css = (c: Rgb) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')})`

const STRIP = 128
/**
 * The colours between the five, as light: mixed as light is and squared, so only neighbours ever meet
 * and none turns grey. Mixed here once for a colour and not for every pixel, six times over.
 */
function strip(five: Rgb[]) {
  const out = new Float32Array(STRIP * 4)
  for (let i = 0; i < STRIP; i++) {
    const v = (i / (STRIP - 1)) * 4
    const from = Math.min(3, Math.floor(v))
    const t = v - from
    const much = t * t * (3 - 2 * t)
    for (let c = 0; c < 3; c++) out[i * 4 + c] = five[from][c] ** 2 * (1 - much) + five[from + 1][c] ** 2 * much
    out[i * 4 + 3] = 1
  }
  return out
}

const VERTEX = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;      // the canvas, in its own pixels
uniform float uRatio;    // pixels to a px
uniform float uR,uTime,uFlow,uWild,uDark;
uniform vec2 uMid;
uniform vec3 uDrop[${DROPS}]; // x, y, radius, in px
uniform vec4 uRing;      // a splash: x, y, how far it has come (px), how strong it still is
uniform sampler2D uStrip;
out vec4 o;

/* How readily the drops melt: less melts from further away. */
const float MELT=2.1;
/* The body's field at a point s=z*z over the page, and its slope there: 0 on the body's skin, above it inside.
   Every drop adds the logarithm's sum, so the body is smooth wherever two of them meet. */
vec2 field(vec2 p,float s){
  float sum=0.,slope=0.;
  for(int i=0;i<${DROPS};i++){
    float r=uDrop[i].z;if(r<1.)continue;
    vec2 v=p-uDrop[i].xy;float a=MELT/(r*r);
    float w=exp(min(MELT-(dot(v,v)+s)*a,40.));sum+=w;slope+=w*a;
  }
  return vec2(log(sum+1e-20),-slope/(sum+1e-20));
}
/* The way out of the body, at a point on it. */
vec3 way(vec2 p,float z){
  vec3 g=vec3(0.);
  for(int i=0;i<${DROPS};i++){
    float r=uDrop[i].z;if(r<1.)continue;
    vec2 v=p-uDrop[i].xy;float a=MELT/(r*r);
    g+=exp(min(MELT-(dot(v,v)+z*z)*a,40.))*a*vec3(v,z);
  }
  return g;
}
/* The five colours one after another, as a strip that is mixed ahead (see strip). */
vec3 ramp(float v){return textureLod(uStrip,vec2((clamp(v,0.,1.)*${STRIP - 1}.+.5)/${STRIP}.,.5),0.).rgb;}
/* Colours folded into each other: a point is carried along by waves of waves. */
vec2 folds(vec2 q){
  float t=uFlow;
  for(float i=1.;i<5.;i++){
    q.x+=(.42+.34*uWild)/i*sin(i*1.25*q.y+t*.62+i*1.7);
    q.y+=(.40+.34*uWild)/i*cos(i*1.15*q.x+t*.47+i*2.3);
  }
  return q;
}
float tone(vec2 q){q=folds(q);return .5+.5*sin(q.x*1.5+q.y*1.25+uFlow*.13);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uSize.y-gl_FragCoord.y)/uRatio;
  // Slow swells in it, and a splash that runs over it as a ring.
  vec2 q0=(p-uMid)/uR;
  vec2 at=p+uR*(.02+.06*uWild)*vec2(sin(q0.y*2.9+uTime*.9),cos(q0.x*2.5-uTime*.75));
  vec2 out_=p-uRing.xy;float far=length(out_);
  float wave=(far-uRing.z)/(uR*.22);
  at+=out_/max(far,1.)*uRing.w*uR*.07*sin(wave*2.6)*exp(-wave*wave);

  vec2 f=field(at,0.);
  if(f.x<-9.){o=vec4(0.);return;} // (too far for even its light)
  vec3 g0=way(at,0.);
  float steep=length(g0.xy)*2./max(exp(f.x),1e-6);
  float d=-f.x/max(steep,1e-5); // about how many px outside the edge
  float edge=clamp(.5-d*uRatio*.8,0.,1.);

  // The light it lets through, on the page under it: its own colours, soft.
  vec2 low=at-vec2(0.,uR*.20);
  float under=field(low,0.).x;
  float glow=exp(min(under,3.)*.62-.35);glow/=1.+.75*glow;
  vec4 back=vec4(0.);
  if(glow>.004){
    vec3 shed=sqrt(ramp(.15+.7*tone(q0*.7)));
    float much=(glow-.004)*mix(.34,.42,uDark);
    back=vec4(shed*much,much)+(hash(gl_FragCoord.xy)-.5)/255.;
  }
  if(edge<=0.){o=max(back,0.);return;}

  // How high the skin stands over the page here (Newton's way, which never steps past it).
  float s=0.;vec2 k=f;
  for(int i=0;i<5;i++){s+=max(k.x,0.)/max(-k.y,1e-7);k=field(at,s);}
  float z=sqrt(max(s,0.));
  vec3 n=normalize(way(at,z)+vec3(0.,0.,1e-7));
  float rim=1.-n.z,deep=z/uR;

  // Through the skin: light turns towards the middle, more the steeper it comes in, each colour by its own measure.
  vec2 q=q0*.95;
  vec2 turn=-n.xy*(.25+.9*rim)*(.35+deep);
  float v=tone(q+turn);
  float part=.05*rim;
  vec3 col=vec3(ramp(v-part).r,ramp(v).g,ramp(v+part).b);
  // Milk in it: folds of a second cloth, lit from behind.
  vec2 cloth=folds(q*1.25+turn*1.2+4.);
  float fold=.5+.5*sin(cloth.x*1.5-cloth.y*1.3);
  float lit=fold*fold*(3.-2.*fold);
  col=mix(col,vec3(1.),lit*mix(.42,.10,uDark)*n.z);
  col*=mix(1.,.55+.6*lit,mix(.18,.62,uDark)*n.z);
  // The edge is where the glass is seen the long way: deeper colour, then the light that runs round it.
  col=mix(col,col*col*1.15,smoothstep(.15,.75,rim)*.55);
  // Light that has gone through and gathers on the far side.
  vec2 sun=normalize(vec2(-.42,-.91));
  float to=dot(n.xy,sun);
  col+=ramp(v+.25)*pow(clamp(-to,0.,1.),2.2)*.75*(1.-.4*rim)+.22*pow(clamp(-to,0.,1.),5.);
  // What it mirrors: a pale sky, a long lamp that lies along its shoulder, that lamp's echo at the foot, and the room at a slant.
  vec3 m=vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);
  float sky=smoothstep(-.2,1.,dot(m,normalize(vec3(-.40,-.86,.32))));
  col=mix(col,vec3(1.),sky*sky*sky*.30);
  float side=length(n.xy);
  float facing=smoothstep(.62,1.,dot(n.xy/max(side,1e-4),sun));
  float arc=exp(-pow((side-.80)/.075,2.));
  col=mix(col,vec3(1.),arc*facing*.80);
  float back_=smoothstep(.80,1.,-dot(n.xy/max(side,1e-4),sun));
  col=mix(col,vec3(1.),exp(-pow((side-.90)/.045,2.))*back_*.55);
  float slant=pow(rim,3.2);
  col=mix(col,mix(vec3(1.),ramp(v+.12)*1.5,mix(.25,.45,uDark)),slant*(.35+.55*smoothstep(-.2,.9,abs(to))));
  col=sqrt(clamp(col,0.,1.))+(hash(gl_FragCoord.xy)-.5)/255.;
  o=vec4(clamp(col,0.,1.),1.)*edge+max(back,0.)*(1.-edge);
}`

/** Where each drop of a shape belongs: x, y and radius, in radii of the whole. */
function placeOf(shape: Shape, i: number, t: number, wild: number, out: number[]) {
  const n = DROPS - 2 // (the last one is the visitor's own; the first is the middle)
  const turn = ((i - 1) / n) * TAU
  const sway = 1 + 0.35 * wild
  if (shape === 'one') {
    if (!i) return set(out, 0, 0, 0.62)
    const a = turn + t * 0.22
    const far = (0.3 + 0.07 * Math.sin(t * 0.7 + i * 2.1)) * sway
    return set(out, Math.cos(a) * far, Math.sin(a) * far * 0.9, 0.36 + 0.05 * Math.sin(t * 0.9 + i * 1.3))
  }
  if (shape === 'many') {
    if (!i) return set(out, 0.03 * Math.sin(t * 0.5), 0.03 * Math.cos(t * 0.6), 0.36)
    const a = turn + t * 0.16 + 0.25 * Math.sin(t * 0.4 + i)
    const far = 0.7 + 0.12 * Math.sin(t * 0.55 + i * 1.9) * sway
    return set(out, Math.cos(a) * far * 1.1, Math.sin(a) * far * 0.92, 0.13 + 0.045 * ((i * 7) % 4) * 0.8)
  }
  if (shape === 'ring') {
    const a = ((i ? i : 0) / (n + 1)) * TAU + t * 0.25
    return set(out, Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.33 + 0.04 * Math.sin(a * 2 - t * 0.9) * sway)
  }
  // (wave: a row that rises and falls)
  const x = -0.82 + (1.64 * i) / n
  return set(out, x, 0.2 * sway * Math.sin(x * 3.3 - t * 1.1), 0.23 + 0.04 * Math.cos(x * 2 + t * 0.7))
}
const set = (out: number[], x: number, y: number, r: number) => ((out[0] = x), (out[1] = y), (out[2] = r))

export type Home = { x: number; y: number; r: number; shape: Shape }
export type Liquid = {
  /** (Both say whether it is there: the shader may still be put together.) One step on: where the body belongs, how the visitor has set it, and the picture of it. */
  step: (dt: number, home: Home, mood: Mood, dark: boolean) => boolean
  /** The body as it rests, at once and with no way there: for reduced motion. */
  rest: (home: Home, mood: Mood, dark: boolean) => boolean
  /** The pointer, in the canvas's px; `null` when it has gone. */
  point: (at: { x: number; y: number } | null, held: boolean) => void
  splash: (x?: number, y?: number) => void
  /** The page has moved under the canvas by this much: the body goes along, and lags a little. */
  carry: (dy: number) => void
  /** Whether a point lies on the body. */
  hits: (x: number, y: number) => boolean
  /** The pixels to a px, at the most. */
  sharp: number
  /** The shader could not be put together here. */
  failed: boolean
}

/** Draws into `canvas`, or gives null where there is no WebGL2. */
export function createLiquid(canvas: HTMLCanvasElement): Liquid | null {
  // (Glass over it copies the canvas after the frame that drew it: it has to be there still.)
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  // The browser puts it together beside the page where it can: asked too early, the page would stand still for it.
  const beside = gl.getExtension('KHR_parallel_shader_compile')
  let u: Record<string, WebGLUniformLocation | null> | undefined
  let shown = NaN
  const ready = () => {
    if (u) return true
    if (beside && !gl.getProgramParameter(program, beside.COMPLETION_STATUS_KHR)) return false
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (import.meta.env.DEV) console.error(gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join('\n'))
      liquid.failed = true
      return false
    }
    gl.useProgram(program)
    gl.bindVertexArray(gl.createVertexArray())
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, name, value)
    u = Object.fromEntries(['uSize', 'uRatio', 'uR', 'uTime', 'uFlow', 'uWild', 'uDark', 'uMid', 'uDrop', 'uRing'].map((n) => [n, gl.getUniformLocation(program, n)]))
    return true
  }

  const x = new Float32Array(DROPS)
  const y = new Float32Array(DROPS)
  const r = new Float32Array(DROPS)
  const vx = new Float32Array(DROPS)
  const vy = new Float32Array(DROPS)
  // Where each drop belongs, in radii of the whole: another shape is gone over to, not jumped to.
  const px = new Float32Array(DROPS)
  const py = new Float32Array(DROPS)
  const pr = new Float32Array(DROPS)
  const packed = new Float32Array(DROPS * 3)
  const goal = [0, 0, 0]
  let born = false
  /** How much of its size it has: it comes up from a small drop, once. */
  let grown = 0.4
  let [time, flow] = [40, 12]
  // What the visitor chose is gone to and not jumped to.
  let [hueX, hueY, wild, size] = [0, 0, 0, 0]
  let mid = { x: 0, y: 0 }
  let pointer: { x: number; y: number } | null = null
  let held = false
  const ring = { x: 0, y: 0, far: 0, left: 0 }

  const liquid: Liquid = {
    sharp: 2,
    failed: false,
    step(dt, home, mood, dark) {
      if (gl.isContextLost() || !ready() || !u) return false
      const w = Math.max(1, Math.round(canvas.clientWidth * Math.min(liquid.sharp, devicePixelRatio || 1)))
      const ratio = w / Math.max(1, canvas.clientWidth)
      const h = Math.max(1, Math.round(canvas.clientHeight * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const angle = (mood.hue * Math.PI) / 180
      const ease = born ? 1 - Math.exp(-dt * 5) : 1
      hueX += (Math.cos(angle) - hueX) * ease
      hueY += (Math.sin(angle) - hueY) * ease
      wild += (mood.wild - wild) * ease
      grown += (1 - grown) * (1 - Math.exp(-dt * 2.6))
      size += (home.r * grown - size) * (born ? 1 - Math.exp(-dt * 7) : 1)
      const pace = 0.55 + 2.1 * wild
      time += dt * pace
      flow += dt * (0.5 + 1.5 * wild)

      const over = born ? 1 - Math.exp(-dt * 3.4) : 1
      const near = pointer && Math.hypot(pointer.x - home.x, pointer.y - home.y) < home.r * 1.75
      for (let i = 0; i < DROPS; i++) {
        const mine = i === DROPS - 1
        let [stiff, damp] = [38 + (i % 3) * 9, 8.2 - 2.4 * wild]
        if (mine && pointer && (near || held)) {
          goal[0] = pointer.x
          goal[1] = pointer.y
          goal[2] = size * (held ? 0.3 : 0.15)
          ;[stiff, damp] = held ? [190, 21] : [70, 12]
        } else {
          placeOf(home.shape, mine ? 0 : i, time, wild, goal)
          px[i] += (goal[0] - px[i]) * over
          py[i] += (goal[1] - py[i]) * over
          pr[i] += (goal[2] - pr[i]) * over
          goal[0] = home.x + px[i] * size
          goal[1] = home.y + py[i] * size
          goal[2] = mine ? 0.12 * size : pr[i] * size
          // Held, the whole body leans after the hand; else the drops near it only a little.
          if (pointer && (held || near)) {
            const [dx, dy] = [pointer.x - goal[0], pointer.y - goal[1]]
            const pull = held ? 0.2 : 0.06
            goal[0] += dx * pull
            goal[1] += dy * pull
          }
        }
        if (!born) {
          x[i] = goal[0]
          y[i] = goal[1]
          r[i] = goal[2]
        }
        for (let left = dt; left > 0; left -= 0.008) {
          const d = Math.min(left, 0.008)
          vx[i] += ((goal[0] - x[i]) * stiff - vx[i] * damp) * d
          vy[i] += ((goal[1] - y[i]) * stiff - vy[i] * damp) * d
          x[i] += vx[i] * d
          y[i] += vy[i] * d
        }
        r[i] += (goal[2] - r[i]) * (1 - Math.exp(-dt * 6))
        packed.set([x[i], y[i], r[i]], i * 3)
      }
      // (The silk hangs in the middle of the drops, so it goes with them.)
      let [mx, my] = [0, 0]
      for (let i = 0; i < DROPS - 1; i++) (mx += x[i] / (DROPS - 1)), (my += y[i] / (DROPS - 1))
      mid = { x: mx, y: my }
      ring.far += dt * size * 1.9
      ring.left *= Math.exp(-dt * 2.3)
      if (ring.left < 0.004) ring.left = 0
      born = true

      gl.viewport(0, 0, w, h)
      gl.uniform2f(u.uSize, w, h)
      gl.uniform1f(u.uRatio, ratio)
      gl.uniform1f(u.uR, size)
      gl.uniform1f(u.uTime, time)
      gl.uniform1f(u.uFlow, flow)
      gl.uniform1f(u.uWild, wild)
      gl.uniform1f(u.uDark, dark ? 1 : 0)
      gl.uniform2f(u.uMid, mid.x, mid.y)
      gl.uniform3fv(u.uDrop, packed)
      gl.uniform4f(u.uRing, ring.x, ring.y, ring.far, ring.left)
      const hue = Math.round((Math.atan2(hueY, hueX) * 1800) / Math.PI) / 10
      if (hue !== shown) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, STRIP, 1, 0, gl.RGBA, gl.FLOAT, strip(colours((shown = hue))))
      // Only where the body and its light are: the rest of the canvas is empty, and costs nothing.
      let [left, top, right, foot] = [w, h, 0, 0]
      for (let i = 0; i < DROPS; i++) {
        const far = r[i] * 2.1 + size * 0.35
        left = Math.min(left, (x[i] - far) * ratio)
        right = Math.max(right, (x[i] + far) * ratio)
        top = Math.min(top, (y[i] - far) * ratio)
        foot = Math.max(foot, (y[i] + far + size * 0.2) * ratio)
      }
      const within = (v: number, most: number) => Math.round(Math.min(most, Math.max(0, v)))
      ;[left, right, top, foot] = [within(left, w), within(right, w), within(top, h), within(foot, h)]
      gl.disable(gl.SCISSOR_TEST)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      if (right <= left || foot <= top) return true
      gl.enable(gl.SCISSOR_TEST)
      gl.scissor(left, h - foot, right - left, foot - top)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      return true
    },
    rest(home, mood, dark) {
      born = false
      grown = 1
      const drawn = liquid.step(0, home, mood, dark)
      size = home.r
      return drawn
    },
    point(at, down) {
      pointer = at
      held = down && !!at
    },
    splash(sx = mid.x, sy = mid.y) {
      Object.assign(ring, { x: sx, y: sy, far: 0, left: 1 })
      for (let i = 0; i < DROPS; i++) {
        const a = Math.hypot(x[i] - sx, y[i] - sy) < size * 0.08 ? (i / DROPS) * TAU : Math.atan2(y[i] - sy, x[i] - sx)
        vx[i] += Math.cos(a) * size * 4.2
        vy[i] += Math.sin(a) * size * 4.2
      }
    },
    carry(dy) {
      for (let i = 0; i < DROPS; i++) y[i] += dy * (0.86 + (i % 4) * 0.045)
    },
    hits: (px, py) => {
      for (let i = 0; i < DROPS; i++) if (Math.hypot(px - x[i], py - y[i]) < r[i] + size * 0.1) return true
      return false
    },
  }
  return liquid
}
