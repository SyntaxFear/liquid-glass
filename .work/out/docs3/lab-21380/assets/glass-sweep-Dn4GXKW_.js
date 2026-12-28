import { E as surfaceColorOf, _ as getGlassEngine, h as clamp } from "./engine-BkCMjP0V.js";
import { w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { i as leanPage, t as GATHER } from "./glass-gather-BW-c9UYK.js";
//#region src/components/liquid-glass/glass-wave-model.ts
var PALETTES = {
	colorful: {
		colors: [
			[
				255,
				201,
				21
			],
			[
				126,
				196,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				100,
				160
			],
			[
				255,
				176,
				122
			],
			[
				154,
				160,
				255
			],
			[
				127,
				217,
				238
			]
		],
		ahead: [
			255,
			122,
			182
		],
		behind: [
			90,
			190,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				140,
				235,
				90
			],
			[
				0,
				196,
				110
			],
			[
				190,
				250,
				130
			],
			[
				40,
				160,
				60
			],
			[
				110,
				225,
				160
			],
			[
				90,
				210,
				40
			]
		],
		ahead: [
			196,
			255,
			120
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				90,
				200,
				255
			],
			[
				20,
				80,
				200
			],
			[
				120,
				230,
				240
			],
			[
				60,
				150,
				255
			],
			[
				150,
				180,
				255
			],
			[
				0,
				180,
				220
			]
		],
		ahead: [
			150,
			230,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				255,
				200,
				80
			],
			[
				240,
				70,
				90
			],
			[
				255,
				170,
				120
			],
			[
				220,
				90,
				200
			],
			[
				255,
				120,
				80
			]
		],
		ahead: [
			255,
			220,
			120
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				240,
				240,
				245
			],
			[
				200,
				205,
				215
			],
			[
				255,
				255,
				255
			],
			[
				170,
				175,
				190
			],
			[
				225,
				228,
				235
			],
			[
				190,
				195,
				205
			],
			[
				245,
				245,
				250
			]
		],
		ahead: [
			255,
			255,
			255
		],
		behind: [
			160,
			165,
			180
		]
	}
};
/** The palettes on a light surface: the same hues less their pale tints. On
white the pale greens and blues, and the lighter fringe riding ahead of the
front, read as a milky ring rather than as colour, so the fringe ahead is
the palette's own mid colour. Mono, near-white for a dark screen, is mid
greys, lighter ahead of the front and deeper behind it. */
var LIGHT_PALETTES = {
	colorful: {
		colors: [
			[
				255,
				186,
				0
			],
			[
				70,
				160,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				90,
				150
			],
			[
				255,
				140,
				80
			],
			[
				120,
				110,
				255
			],
			[
				40,
				190,
				220
			]
		],
		ahead: [
			235,
			90,
			150
		],
		behind: [
			70,
			160,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				40,
				160,
				60
			],
			[
				0,
				196,
				110
			],
			[
				90,
				210,
				40
			],
			[
				0,
				150,
				70
			],
			[
				60,
				200,
				120
			],
			[
				70,
				180,
				20
			]
		],
		ahead: [
			53,
			186,
			0
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				20,
				80,
				200
			],
			[
				60,
				150,
				255
			],
			[
				0,
				140,
				220
			],
			[
				30,
				70,
				220
			],
			[
				90,
				130,
				255
			],
			[
				0,
				160,
				230
			]
		],
		ahead: [
			60,
			150,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				240,
				150,
				40
			],
			[
				240,
				70,
				90
			],
			[
				255,
				120,
				80
			],
			[
				220,
				90,
				200
			],
			[
				235,
				100,
				60
			]
		],
		ahead: [
			255,
			140,
			60
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				150,
				154,
				162
			],
			[
				120,
				124,
				134
			],
			[
				175,
				178,
				186
			],
			[
				105,
				109,
				118
			],
			[
				140,
				144,
				152
			],
			[
				165,
				168,
				176
			],
			[
				128,
				132,
				140
			]
		],
		ahead: [
			175,
			178,
			186
		],
		behind: [
			100,
			104,
			112
		]
	}
};
/** A palette's light-surface version: a built-in palette's own light one; any
other palette as it is. */
function lightPalette(p) {
	for (const name in PALETTES) if (PALETTES[name] === p) return LIGHT_PALETTES[name];
	return p;
}
/** How the wave changes on a light surface. Its colour is 40% fainter (the
front, the edges, the edge line and the glow gathering at the source); the
lens's blur is about a third, and its trail behind the front half as long,
since blurred dark text on white turns to a grey fog where on a dark screen
it hardly shows. Mono has no edge line there. The shaders draw the edge line
and the particles near-black instead of white and leave out the near-white
core behind the front (`FrameOptions.light`). */
var LIGHT = {
	colour: .6,
	blur: .35,
	trail: .5
};
/** The style for a light surface (see `LIGHT`), with its palette's light
version. Applied over everything else, so a style tuned on one surface
keeps its proportions on the other. */
function lightStyle(s) {
	const o = { ...s };
	o.strength *= LIGHT.colour;
	o.rimStrength *= LIGHT.colour;
	o.hairlineOpacity *= LIGHT.colour;
	o.gatherGlow *= LIGHT.colour;
	o.blur *= LIGHT.blur;
	o.blurBehind *= LIGHT.trail;
	if (s.palette === PALETTES.mono || s.palette === LIGHT_PALETTES.mono) o.hairlineOpacity = 0;
	o.palette = lightPalette(s.palette);
	return o;
}
/** The tuned defaults for a type, as DistortionWaveStyle(type:). */
function defaultStyle(type) {
	const base = {
		type,
		anticipation: .5,
		travel: 2.28,
		launchGap: 0,
		linger: -.35,
		rimFade: 3.03,
		returnSpeed: 1.45,
		pull: 24,
		inhale: 56,
		gatherGlow: .33,
		gatherDots: 1,
		amplitude: 34,
		lensWidth: 150,
		aberration: .78,
		swell: 22,
		blur: 18,
		blurAhead: 90,
		blurBehind: 240,
		lead: 130,
		tail: 300,
		strength: .92,
		rimWidth: 14,
		rimUnevenness: 1,
		rimStrength: .82,
		rimSoftness: 343,
		cornerRadius: 62,
		rimPulse: .6,
		hairlineWidth: 1.5,
		hairlineOpacity: .9,
		hairlineWhite: .95,
		hairlineLinger: .47,
		hairlineFade: 3,
		orientation: .5,
		particleCount: 64,
		particleSize: 1.8,
		particleReach: 150,
		particleFlight: 30,
		particleGap: 24,
		particleLife: 2.19,
		particleSpread: 1,
		palette: PALETTES.colorful
	};
	if (type !== "center") return base;
	return {
		...base,
		anticipation: .25,
		travel: 3.43,
		rimFade: 2.51,
		hairlineLinger: .96,
		strength: .6,
		rimStrength: .6,
		aberration: 0,
		gatherGlow: 0,
		gatherDots: 0,
		particleCount: 89,
		particleLife: 3.93,
		particleSpread: .64,
		palette: PALETTES.green,
		cornerRadius: 48,
		pull: 14.4,
		inhale: 33.6,
		amplitude: 20.4,
		lensWidth: 90,
		swell: 13.2,
		blur: 10.8,
		blurAhead: 54,
		blurBehind: 144,
		lead: 78,
		tail: 180,
		rimSoftness: 205.8,
		particleReach: 90,
		particleFlight: 18,
		particleGap: 11
	};
}
/** Seconds for the whole of it, by when the swell has settled, the edges have
cleared and the last dot has faded. */
function duration(s) {
	return s.anticipation + Math.max(s.travel * .6, s.linger + s.rimFade, s.linger + s.hairlineLinger + s.hairlineFade, s.particleLife);
}
/** CSS cubic-bezier(), solved by halving as the Swift easing does. */
function bezierEase(x1, y1, x2, y2) {
	const b = (s, a, c) => {
		const r = 1 - s;
		return 3 * r * r * s * a + 3 * r * s * s * c + s * s * s;
	};
	return (x) => {
		if (x <= 0) return 0;
		if (x >= 1) return 1;
		let lo = 0;
		let hi = 1;
		for (let i = 0; i < 24; i++) {
			const s = (lo + hi) / 2;
			if (b(s, x1, x2) < x) lo = s;
			else hi = s;
		}
		return b((lo + hi) / 2, y1, y2);
	};
}
var EASING = bezierEase(.22, 1, .36, 1);
var curve = [
	.22,
	1,
	.36,
	1
];
var curveFn = EASING;
/** The front's travel curve: the style's own, or the default. */
function frontEasing(s) {
	const a = s.easeX1 ?? .22;
	const b = s.easeY1 ?? 1;
	const c = s.easeX2 ?? .36;
	const d = s.easeY2 ?? 1;
	if (a === .22 && b === 1 && c === .36 && d === 1) return EASING;
	if (a !== curve[0] || b !== curve[1] || c !== curve[2] || d !== curve[3]) {
		curve = [
			a,
			b,
			c,
			d
		];
		curveFn = bezierEase(Math.min(Math.max(a, 0), 1), b, Math.min(Math.max(c, 0), 1), d);
	}
	return curveFn;
}
var RIM_EASING = bezierEase(.42, 0, .58, 1);
var smooth = (a, b, x) => {
	const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
	return t * t * (3 - 2 * t);
};
/** A front to hand to `waveFront` as `out`, and keep for the next frame. */
function newFront() {
	return {
		ox: 0,
		oy: 0,
		tilt: 0,
		spine: 0,
		radius: 0,
		moved: 0,
		squash: 1,
		time: 0,
		energy: 0,
		swell: 0,
		width: 0,
		height: 0,
		gravity: 0,
		glow: 0,
		clearRadius: 0,
		hairClearRadius: 0,
		rim: 0,
		sparkle: 0,
		flying: 0,
		launched: false,
		hasCleared: false,
		ring: false,
		sideways: false,
		hold: 0
	};
}
var ARC_SQUASH = 1.4;
var RELEASE = .22;
var GATHERED_GLOW = .5;
var OVERSHOOT = 100;
var MAX_TILT = .45;
var SETTLE_START = .2;
var SETTLE_END = .55;
/** Where the wave is at `progress`, 0–1 of its duration (WaveFront.init).
Give `out` to have it filled in rather than a new front made: a frame
loop keeps one, and leaves the collector nothing to pick up. */
function waveFront(progress, source, width, height, style, focus, out) {
	const dur = duration(style);
	const t = Math.min(Math.max(progress, 0), 1) * dur;
	const sinceLaunch = t - style.anticipation;
	const gathered = smooth(0, Math.max(style.anticipation, .001), t);
	const x = Math.min(Math.max(sinceLaunch / style.travel, 0), 1);
	const moved = frontEasing(style)(x);
	const ring = style.type === "center";
	const sideways = style.type === "horizontal";
	const fullSquash = ring ? 1 : ARC_SQUASH;
	const midX = source.x + source.w / 2;
	const midY = source.y + source.h / 2;
	const startRadius = Math.min(source.w, source.h) / 2;
	const length = sideways ? source.h : source.w;
	const startSpine = ring ? 0 : Math.max(0, length / 2 - startRadius);
	const turned = sideways ? Math.PI / 2 : 0;
	const ax = Math.cos(turned);
	const ay = Math.sin(turned);
	let lean = 0;
	if (!ring && focus) {
		const off = sideways ? focus.y - midY : focus.x - midX;
		lean = Math.min(Math.max(off / Math.max(length / 2, 1), -1), 1);
	}
	const fullShift = lean * length / 2 * style.orientation;
	const fullLean = lean * style.orientation * MAX_TILT;
	const fullTilt = turned + fullLean;
	const opening = smooth(0, .45, moved);
	const cs = Math.cos(fullTilt);
	const sn = Math.sin(fullTilt);
	let reach = 0;
	for (let i = 0; i < 4; i++) {
		const dx = (i & 1 ? width : 0) - midX - fullShift * ax;
		const dy = (i & 2 ? height : 0) - midY - fullShift * ay;
		reach = Math.max(reach, Math.hypot((cs * dx + sn * dy) * fullSquash, -sn * dx + cs * dy));
	}
	const crossed = reach + (style.swell + 60) * fullSquash;
	const settling = 1 - smooth(SETTLE_START, SETTLE_END, x);
	const launchRadius = startRadius + Math.max(style.launchGap, 0);
	const radius = sinceLaunch < 0 ? launchRadius + style.inhale * (1 - gathered) : launchRadius + (crossed + OVERSHOOT - launchRadius) * moved;
	const gatheredGlow = Math.min(GATHERED_GLOW * Math.max(style.gatherGlow, 0), 1);
	const clearStart = startRadius - style.rimSoftness;
	const clearEnd = reach + (style.rimSoftness + style.swell) * fullSquash;
	const f = out ?? newFront();
	const facing = smooth(0, .1, moved);
	f.ox = midX + fullShift * facing * ax;
	f.oy = midY + fullShift * facing * ay;
	f.tilt = turned + fullLean * facing;
	f.spine = startSpine * (1 - opening);
	f.radius = radius;
	f.moved = moved;
	f.squash = 1 + (fullSquash - 1) * smooth(0, .5, moved);
	f.time = t;
	f.energy = smooth(0, .05, x) * settling;
	f.swell = style.swell * smooth(0, .3, moved);
	f.width = width;
	f.height = height;
	f.gravity = style.pull * gathered * (1 - smooth(0, RELEASE, sinceLaunch));
	f.glow = sinceLaunch < 0 ? gatheredGlow * gathered : (gatheredGlow + (1 - gatheredGlow) * smooth(0, .07, x)) * settling;
	f.clearRadius = clearStart + (clearEnd - clearStart) * RIM_EASING((sinceLaunch - style.linger) / Math.max(style.rimFade, .01));
	f.hairClearRadius = clearStart + (clearEnd - clearStart) * RIM_EASING((sinceLaunch - style.linger - style.hairlineLinger) / Math.max(style.hairlineFade, .01));
	f.rim = style.rimStrength * smooth(0, .1, x) * (1 - smooth(.9, 1, t / dur));
	f.sparkle = smooth(0, Math.max(style.anticipation, .001) * .35, t);
	f.flying = Math.max(sinceLaunch, 0);
	f.launched = sinceLaunch > 0;
	f.hasCleared = radius > crossed;
	f.ring = ring;
	f.sideways = sideways;
	f.hold = ring ? startRadius : 0;
	return f;
}
var LUMP_BUFFER = /* @__PURE__ */ new Float32Array(21);
var lumpHash = (i, a, b) => {
	const v = Math.sin(i * a + b) * 43758.5453;
	return v - Math.floor(v);
};
/** Fills and returns a shared buffer: read it before the next call. */
function rimLumps(time, width, height, cornerRadius, pulse) {
	const perimeter = 4 * (Math.max(width / 2 - cornerRadius, 0) + Math.max(height / 2 - cornerRadius, 0) + .5 * Math.PI * cornerRadius);
	const out = LUMP_BUFFER;
	for (let i = 0; i < 7; i++) {
		const a = lumpHash(i, 12.9898, 1.3);
		const b = lumpHash(i, 78.233, 4.1);
		const c = lumpHash(i, 39.425, 2.7);
		const centre = perimeter * (i + .35 * a) / 7 + time * (-22 + 44 * b) * (1 + 2 * pulse);
		const length = perimeter / 7 * (.2 + .25 * c);
		const breath = (.25 + .3 * pulse) * Math.sin(time * (1.1 + 1.2 * a) * (1 + pulse) + i * 2.4);
		out[i * 3] = centre;
		out[i * 3 + 1] = length;
		out[i * 3 + 2] = (.2 + 2.6 * b) * (1 + breath);
	}
	return out;
}
var FAN = .22;
var BOW = .3;
var pHash = (i, n, salt) => {
	const v = Math.sin(i * 12.9898 + n * 78.233 + salt * 37.719) * 43758.5453;
	return v - Math.floor(v);
};
function makeParticles(style) {
	const out = [];
	for (let k = 0; k < Math.round(style.particleCount); k++) {
		const i = k + 1;
		const scatter = (step) => i * step % 1;
		const small = scatter(.5497004779);
		out.push({
			index: i,
			column: (scatter(.7548776662) * 2 - 1) * .92,
			heading: scatter(.7548776662) * 2 * Math.PI,
			pace: .35 + .72 * Math.sqrt(scatter(.8191725134)),
			drift: 15 + 50 * scatter(.6710436067),
			sway: 3 + 11 * scatter(.4142135624),
			swayRate: 2.5 + 3.5 * scatter(.7320508076),
			twinkleRate: 8 + 12 * scatter(.2360679775),
			phase: scatter(.6180339887) * 2 * Math.PI,
			life: style.particleLife * (.4 + .6 * scatter(.6457513111)),
			size: style.particleSize * (.55 + .45 * small * small),
			brightness: .3 + .7 * scatter(.6055512755),
			hop: .16 + .14 * scatter(.1231056256),
			hopOffset: scatter(.472135955)
		});
	}
	return out;
}
/** A particle's place and opacity at this point of the wave. Give `out` to
have it filled in rather than a new spot made for every particle. */
function particleAt(p, front, source, style, out = {
	x: 0,
	y: 0,
	a: 0
}) {
	const twinkle = .5 + .5 * Math.sin(front.time * p.twinkleRate + p.phase);
	const glint = p.brightness * (.7 + .3 * twinkle);
	const spread = Math.min(Math.max(style.particleSpread, 0), 1);
	const midX = source.x + source.w / 2;
	const midY = source.y + source.h / 2;
	if (!front.launched) {
		const hops = front.time / p.hop + p.hopOffset;
		const count = Math.floor(hops);
		const along = hops - count;
		const hopping = smooth(0, .25, along) * (1 - smooth(.55, 1, along));
		const ending = 1 - smooth(style.anticipation * .75, style.anticipation, front.time);
		const a = front.sparkle * hopping * ending * glint * style.gatherDots;
		if (front.ring) {
			const angle = pHash(p.index, count, 1) * 2 * Math.PI;
			const nearest = Math.min(source.w, source.h) / 2 + style.particleGap + style.particleFlight;
			const d = nearest + Math.max(style.particleReach - nearest, 0) * pHash(p.index, count, 2) - style.particleFlight * along * along;
			out.x = midX + Math.cos(angle) * d;
			out.y = midY + Math.sin(angle) * d;
			out.a = a;
			return out;
		}
		const half = (front.sideways ? source.h : source.w) / 2;
		const face = (front.sideways ? source.w : source.h) / 2;
		const x = (pHash(p.index, count, 1) * 2 - 1) * (half + 24);
		const nearest = style.particleGap + style.particleFlight;
		const away = nearest + Math.max(style.particleReach - nearest, 0) * pHash(p.index, count, 2);
		const corner = Math.min(source.w, source.h) / 2;
		const far = face + away;
		const landing = Math.min(Math.max(x, -half + corner), half - corner);
		const startX = front.sideways ? midX + far : midX + x;
		const startY = front.sideways ? midY + x : midY - far;
		const dx = (front.sideways ? midX + face : midX + landing) - startX;
		const dy = (front.sideways ? midY + landing : midY - face) - startY;
		const len = Math.max(Math.hypot(dx, dy), 1);
		const travelled = style.particleFlight * along * along;
		out.x = startX + dx / len * travelled;
		out.y = startY + dy / len * travelled;
		out.a = a;
		return out;
	}
	const a = (1 - smooth(p.life * .55, p.life, front.flying)) * glint;
	const swaying = p.sway * Math.sin(p.swayRate * front.flying + p.phase) * Math.min(front.flying / .25, 1);
	if (front.ring) {
		const edge = Math.min(source.w, source.h) / 2;
		const d = edge + ((front.radius - edge) * p.pace + p.drift * front.flying) * spread;
		const dx = Math.cos(p.heading);
		const dy = Math.sin(p.heading);
		out.x = front.ox + dx * d - dy * swaying;
		out.y = front.oy + dy * d + dx * swaying;
		out.a = a;
		return out;
	}
	const start = Math.min(source.w, source.h) / 2;
	const widening = 1 + FAN * front.moved * p.pace * spread;
	const xx = p.column * (front.sideways ? source.h : source.w) / 2 * widening + swaying;
	const h = (start + (front.radius - start) * p.pace * spread) * (1 - BOW * p.column * p.column) + p.drift * front.flying * spread;
	const cs = Math.cos(front.tilt);
	const sn = Math.sin(front.tilt);
	out.x = front.ox + cs * xx + sn * h;
	out.y = front.oy + sn * xx - cs * h;
	out.a = a;
	return out;
}
function oklab(c) {
	const lin = (v) => {
		const x = v / 255;
		return x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4);
	};
	const [r, g, b] = [
		lin(c[0]),
		lin(c[1]),
		lin(c[2])
	];
	const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
	const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
	const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
	return [
		.2104542553 * l + .793617785 * m - .0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + .4505937099 * s,
		.0259040371 * l + .7827717662 * m - .808675766 * s
	];
}
//#endregion
//#region src/components/liquid-glass/glass-wave-renderer.ts
var VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;
var BLUR_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`;
var COPY_FRAG = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`;
var MAIN_FRAG = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`;
var DOT_VERT = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`;
var DOT_FRAG = `#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;
function compile(gl, type, src) {
	const sh = gl.createShader(type);
	gl.shaderSource(sh, src);
	gl.compileShader(sh);
	if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(`${type === gl.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${gl.isContextLost() ? "context lost" : gl.getShaderInfoLog(sh)}`);
	return sh;
}
function program(gl, vs, fs) {
	const p = gl.createProgram();
	gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
	gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
	gl.bindAttribLocation(p, 0, "aPos");
	gl.bindAttribLocation(p, 0, "aDot");
	gl.linkProgram(p);
	if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
	const cache = /* @__PURE__ */ new Map();
	const loc = (name) => {
		if (!cache.has(name)) cache.set(name, gl.getUniformLocation(p, name));
		return cache.get(name);
	};
	return {
		p,
		loc
	};
}
/** The samplers of the two screens: sharp, near blur and far blur of each. */
var SCREEN_UNIFORMS = [
	"uC0",
	"uC1",
	"uC2",
	"uR0",
	"uR1",
	"uR2"
];
/** Near copy's blur radius, pt, as the SwiftUI stage's. */
var NEAR = 7;
/** A picture's size in its own pixels. */
function pixelSize(source) {
	const s = source;
	return {
		w: s.naturalWidth || s.videoWidth || s.displayWidth || s.width || 1,
		h: s.naturalHeight || s.videoHeight || s.displayHeight || s.height || 1
	};
}
var WaveRenderer = class {
	gl;
	quad;
	dots;
	main;
	blur;
	copy;
	dot;
	screens = {
		content: null,
		revealed: null
	};
	blank = null;
	sizePt = {
		w: 1,
		h: 1
	};
	farBlur = -1;
	field = /* @__PURE__ */ new Float32Array(19);
	dotsSize = 0;
	pal = /* @__PURE__ */ new Float32Array(27);
	palKey = null;
	ahead = /* @__PURE__ */ new Float32Array(3);
	behind = /* @__PURE__ */ new Float32Array(3);
	alpha;
	canvas;
	ok;
	constructor(canvas, options = {}) {
		this.canvas = canvas;
		this.alpha = !!options.alpha;
		const gl = canvas.getContext("webgl2", {
			antialias: false,
			premultipliedAlpha: true,
			alpha: this.alpha,
			depth: false,
			stencil: false,
			preserveDrawingBuffer: false
		});
		this.ok = !!gl;
		this.gl = gl;
		if (!gl) {
			this.quad = this.dots = null;
			this.main = this.blur = this.copy = this.dot = null;
			return;
		}
		this.main = program(gl, VERT, MAIN_FRAG);
		this.blur = program(gl, VERT, BLUR_FRAG);
		this.copy = program(gl, VERT, COPY_FRAG);
		this.dot = program(gl, DOT_VERT, DOT_FRAG);
		this.quad = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), gl.STATIC_DRAW);
		this.dots = gl.createBuffer();
	}
	/** True once the browser has taken the context away; make a new renderer
	on the canvas when `webglcontextrestored` fires. */
	get lost() {
		return !this.ok || this.gl.isContextLost();
	}
	/** The largest picture a screen can hold, per side, in pixels. */
	get maxTextureSize() {
		return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
	}
	/** Whether a screen has been given for this slot. */
	has(which) {
		return !!this.screens[which];
	}
	texture(w, h, source, mip = false) {
		const gl = this.gl;
		const tex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, tex);
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
		if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
		else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		if (mip) gl.generateMipmap(gl.TEXTURE_2D);
		return tex;
	}
	target(w, h) {
		const gl = this.gl;
		const tex = this.texture(w, h);
		const fb = gl.createFramebuffer();
		gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
		return {
			tex,
			fb,
			w,
			h
		};
	}
	drop(t) {
		if (!t) return;
		this.gl.deleteTexture(t.tex);
		this.gl.deleteFramebuffer(t.fb);
	}
	quadDraw(prog) {
		const gl = this.gl;
		gl.useProgram(prog.p);
		gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
	}
	/** A blurred copy of `sharp` into `into` (made, or remade at a new size):
	downsampled so the kernel stays short, then blurred along x and y.
	`sigmaPt` is the blur radius in points. */
	blurred(sharp, w, h, sigmaPt, into) {
		const gl = this.gl;
		const sigmaPx = sigmaPt * (w / this.sizePt.w);
		const f = Math.max(1, Math.round(sigmaPx / 5));
		const dw = Math.max(1, Math.round(w / f));
		const dh = Math.max(1, Math.round(h / f));
		let small = into;
		if (!small || small.w !== dw || small.h !== dh) {
			this.drop(small);
			small = this.target(dw, dh);
		}
		const tmp = this.scratch(dw, dh);
		gl.viewport(0, 0, dw, dh);
		gl.bindFramebuffer(gl.FRAMEBUFFER, small.fb);
		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, sharp);
		gl.useProgram(this.copy.p);
		gl.uniform1i(this.copy.loc("uTex"), 0);
		gl.uniform1f(this.copy.loc("uLod"), Math.log2(f));
		this.quadDraw(this.copy);
		const sigma = sigmaPx / f;
		gl.useProgram(this.blur.p);
		gl.uniform1i(this.blur.loc("uTex"), 0);
		gl.uniform1f(this.blur.loc("uSigma"), Math.max(sigma, .01));
		gl.bindFramebuffer(gl.FRAMEBUFFER, tmp.fb);
		gl.bindTexture(gl.TEXTURE_2D, small.tex);
		gl.uniform2f(this.blur.loc("uStep"), 1 / dw, 0);
		this.quadDraw(this.blur);
		gl.bindFramebuffer(gl.FRAMEBUFFER, small.fb);
		gl.bindTexture(gl.TEXTURE_2D, tmp.tex);
		gl.uniform2f(this.blur.loc("uStep"), 0, 1 / dh);
		this.quadDraw(this.blur);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		return small;
	}
	/** A scratch target per size, kept for the next blur: the two a screen needs, near and far (ours:
	a page whose window is resized would keep a pair for every size it has had). */
	scratches = /* @__PURE__ */ new Map();
	scratch(w, h) {
		const key = `${w}x${h}`;
		let t = this.scratches.get(key);
		if (!t) {
			for (const [old, target] of this.scratches) {
				if (this.scratches.size < 2) break;
				this.drop(target);
				this.scratches.delete(old);
			}
			t = this.target(w, h);
			this.scratches.set(key, t);
		}
		return t;
	}
	/** A screen — any picture WebGL can read, drawn at the backing resolution —
	with its blurred copies. `widthPt` × `heightPt` is the wave's area.
	
	With only the content given, both sides of the wave show it, as both
	sides of the app's wave show the same morphing view; give the revealed
	screen too and the wave carries one into the other. Called again while
	a screen changes: the textures are refilled in place. */
	setScreen(source, widthPt, heightPt, blurPt, which = "content") {
		if (!this.ok) return;
		const gl = this.gl;
		const { w, h } = pixelSize(source);
		this.sizePt.w = widthPt;
		this.sizePt.h = heightPt;
		let s = this.screens[which];
		if (s && (s.w !== w || s.h !== h)) {
			this.dropScreen(s);
			s = null;
		}
		if (!s) s = {
			sharp: this.texture(w, h, source, true),
			near: null,
			far: null,
			w,
			h
		};
		else {
			gl.bindTexture(gl.TEXTURE_2D, s.sharp);
			gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
			gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, source);
			gl.generateMipmap(gl.TEXTURE_2D);
		}
		s.near = this.blurred(s.sharp, s.w, s.h, NEAR, s.near);
		s.far = this.blurred(s.sharp, s.w, s.h, Math.max(blurPt, NEAR), s.far);
		this.screens[which] = s;
		this.farBlur = blurPt;
	}
	/** The wave's area in points, where no screen has said it: a renderer
	over a page can draw the colour alone. */
	setSize(widthPt, heightPt) {
		this.sizePt.w = Math.max(widthPt, 1);
		this.sizePt.h = Math.max(heightPt, 1);
	}
	/** Lets a screen go: the revealed one, to go back to one screen on both
	sides, or the content, to draw the colour alone. */
	clearScreen(which) {
		if (!this.ok) return;
		this.dropScreen(this.screens[which]);
		this.screens[which] = null;
	}
	dropScreen(s) {
		if (!s) return;
		this.gl.deleteTexture(s.sharp);
		this.drop(s.near);
		this.drop(s.far);
	}
	/** Writes `source` over part of a screen, its top left corner at pixel
	(x, y): a part of the element that changes while the wave is out, such
	as a canvas animating under it. Call `reblur` once the frame's patches
	are in, so the blurred copies carry them too. */
	patchScreen(which, source, x, y) {
		if (!this.ok) return;
		const s = this.screens[which];
		if (!s) return;
		const { w, h } = pixelSize(source);
		if (x < 0 || y < 0 || x + w > s.w || y + h > s.h) return;
		const gl = this.gl;
		gl.bindTexture(gl.TEXTURE_2D, s.sharp);
		gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
		gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, source);
		gl.generateMipmap(gl.TEXTURE_2D);
	}
	/** Remakes a screen's blurred copies from its sharp one, after patches. */
	reblur(which) {
		if (!this.ok) return;
		const s = this.screens[which];
		if (!s) return;
		s.near = this.blurred(s.sharp, s.w, s.h, NEAR, s.near);
		s.far = this.blurred(s.sharp, s.w, s.h, Math.max(this.farBlur, NEAR), s.far);
	}
	/** Remake the far copies when the style's blur radius moves. */
	setBlur(blurPt) {
		if (!this.ok || blurPt === this.farBlur) return;
		this.farBlur = blurPt;
		for (const s of [this.screens.content, this.screens.revealed]) if (s) s.far = this.blurred(s.sharp, s.w, s.h, Math.max(blurPt, NEAR), s.far);
	}
	/** Empties the canvas: over a page, the page alone shows. */
	clear() {
		if (!this.ok) return;
		const gl = this.gl;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.viewport(0, 0, this.canvas.width, this.canvas.height);
		gl.clearColor(0, 0, 0, 0);
		gl.clear(gl.COLOR_BUFFER_BIT);
	}
	/** A single clear texel, bound where a screen is missing. */
	blankTexture() {
		if (!this.blank) {
			const gl = this.gl;
			this.blank = gl.createTexture();
			gl.bindTexture(gl.TEXTURE_2D, this.blank);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4));
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
		}
		return this.blank;
	}
	/** One frame. `front` null draws the content at rest — or, over a page,
	nothing: the page is the picture.
	
	Without a content screen an opaque renderer has nothing to draw; one
	over a page draws the colour, the rim and the dots alone. */
	render(front, style, lumps, dots, options = {}) {
		if (!this.ok) return;
		const content = this.screens.content;
		if (!content && !this.alpha) return;
		if (!front && this.alpha) {
			this.clear();
			return;
		}
		const revealed = options.same ? content : this.screens.revealed ?? content;
		const gl = this.gl;
		const pw = this.canvas.width;
		const ph = this.canvas.height;
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		gl.viewport(0, 0, pw, ph);
		gl.disable(gl.BLEND);
		const m = this.main;
		gl.useProgram(m.p);
		const blank = content ? null : this.blankTexture();
		for (let i = 0; i < 6; i++) {
			const s = i < 3 ? content : revealed;
			const t = !s ? blank : i % 3 === 0 ? s.sharp : i % 3 === 1 ? s.near.tex : s.far.tex;
			gl.activeTexture(gl.TEXTURE0 + i);
			gl.bindTexture(gl.TEXTURE_2D, t);
			gl.uniform1i(m.loc(SCREEN_UNIFORMS[i]), i);
		}
		gl.uniform2f(m.loc("uSize"), this.sizePt.w, this.sizePt.h);
		gl.uniform2f(m.loc("uPx"), pw, ph);
		const live = !!front;
		gl.uniform1i(m.loc("uLive"), live ? 1 : 0);
		if (!front) {
			gl.uniform1i(m.loc("uRevealed"), 0);
			this.quadDraw(m);
			return;
		}
		const gain = content ? Math.min(Math.max(options.gain ?? 1, 0), 1) : 0;
		const energy = front.energy * gain;
		const gravity = front.gravity * gain;
		const f = this.field;
		f[0] = front.ox;
		f[1] = front.oy;
		f[2] = front.spine;
		f[3] = front.radius;
		f[4] = front.squash;
		f[5] = front.time;
		f[6] = energy;
		f[7] = front.swell;
		f[8] = front.width;
		f[9] = front.height;
		f[10] = gravity;
		f[11] = front.glow;
		f[12] = front.clearRadius;
		f[13] = front.rim;
		f[14] = front.tilt;
		f[15] = front.ring ? 1 : 0;
		f[16] = front.hold;
		f[17] = front.launched ? 1 : 0;
		f[18] = front.hairClearRadius;
		gl.uniform1fv(m.loc("uF"), f);
		const acting = energy > 0;
		gl.uniform1i(m.loc("uContent"), front.hasCleared ? 0 : 1);
		gl.uniform1i(m.loc("uRevealed"), front.launched ? 1 : 0);
		gl.uniform1i(m.loc("uLens"), acting || gravity > 0 ? 1 : 0);
		gl.uniform1i(m.loc("uSame"), options.same || revealed === content ? 1 : 0);
		gl.uniform1i(m.loc("uRound"), options.round ? 1 : 0);
		gl.uniform1f(m.loc("uFloor"), Math.min(Math.max(options.floor ?? (this.alpha ? 0 : 1), 0), 1));
		gl.uniform1f(m.loc("uRelease"), Math.max(options.release ?? 0, 0));
		gl.uniform1f(m.loc("uAmplitude"), style.amplitude);
		gl.uniform1f(m.loc("uLensWidth"), style.lensWidth);
		gl.uniform1f(m.loc("uAberration"), style.aberration);
		gl.uniform1f(m.loc("uBlur"), acting ? Math.max(style.blur, NEAR) : 0);
		gl.uniform1f(m.loc("uBlurAhead"), style.blurAhead);
		gl.uniform1f(m.loc("uBlurBehind"), style.blurBehind);
		gl.uniform1f(m.loc("uNear"), NEAR);
		const colors = Math.min(style.palette.colors.length, 9);
		if (this.palKey !== style.palette) {
			this.palKey = style.palette;
			for (let i = 0; i < colors; i++) this.pal.set(oklab(style.palette.colors[i]), i * 3);
			this.ahead.set(oklab(style.palette.ahead));
			this.behind.set(oklab(style.palette.behind));
		}
		gl.uniform3fv(m.loc("uPal"), this.pal);
		gl.uniform1i(m.loc("uPalCount"), Math.max(colors, 1));
		gl.uniform3fv(m.loc("uAhead"), this.ahead);
		gl.uniform3fv(m.loc("uBehind"), this.behind);
		gl.uniform1f(m.loc("uLead"), style.lead);
		gl.uniform1f(m.loc("uTail"), style.tail);
		gl.uniform1f(m.loc("uStrength"), style.strength);
		gl.uniform1f(m.loc("uRimWidth"), style.rimWidth);
		gl.uniform1f(m.loc("uRimSoftness"), style.rimSoftness);
		gl.uniform1f(m.loc("uCorner"), style.cornerRadius);
		gl.uniform1f(m.loc("uUneven"), style.rimUnevenness);
		gl.uniform1f(m.loc("uPulse"), style.rimPulse);
		gl.uniform1f(m.loc("uHairW"), style.hairlineWidth);
		gl.uniform1f(m.loc("uHairO"), style.hairlineOpacity);
		gl.uniform1f(m.loc("uHairWhite"), style.hairlineWhite);
		gl.uniform1f(m.loc("uLight"), options.light ? 1 : 0);
		gl.uniform3fv(m.loc("uLumps"), lumps);
		this.quadDraw(m);
		if (dots && dots.count > 0) {
			const d = this.dot;
			gl.enable(gl.BLEND);
			gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
			gl.useProgram(d.p);
			gl.uniform2f(d.loc("uSize"), this.sizePt.w, this.sizePt.h);
			const scale = pw / this.sizePt.w;
			gl.uniform1f(d.loc("uScale"), scale);
			gl.uniform1f(d.loc("uLight"), options.light ? 1 : 0);
			gl.uniform1f(d.loc("uPoint"), Math.ceil((style.particleSize + 1) * scale) + 2);
			gl.bindBuffer(gl.ARRAY_BUFFER, this.dots);
			if (this.dotsSize < dots.data.length) {
				gl.bufferData(gl.ARRAY_BUFFER, dots.data.byteLength, gl.DYNAMIC_DRAW);
				this.dotsSize = dots.data.length;
			}
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, dots.data, 0, dots.count * 3);
			gl.enableVertexAttribArray(0);
			gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
			gl.drawArrays(gl.POINTS, 0, dots.count);
			gl.disable(gl.BLEND);
		}
	}
	/** Draws a frame nobody sees. A driver puts off the last of the work on a
	program until it first draws with it, and that would otherwise land in
	the first frame of the first wave. Call it with the screens in, at
	rest: the canvas is left clear. */
	prime(front, style, lumps, dots, options = {}) {
		if (!this.ok) return;
		const gl = this.gl;
		gl.enable(gl.SCISSOR_TEST);
		gl.scissor(0, 0, 1, 1);
		this.render(front, style, lumps, dots, options);
		gl.disable(gl.SCISSOR_TEST);
		this.clear();
	}
	dispose() {
		if (!this.ok) return;
		const gl = this.gl;
		this.dropScreen(this.screens.content);
		this.dropScreen(this.screens.revealed);
		this.screens = {
			content: null,
			revealed: null
		};
		if (this.blank) gl.deleteTexture(this.blank);
		this.blank = null;
		for (const t of this.scratches.values()) this.drop(t);
		this.scratches.clear();
		for (const p of [
			this.main,
			this.blur,
			this.copy,
			this.dot
		]) gl.deleteProgram(p.p);
		gl.deleteBuffer(this.quad);
		gl.deleteBuffer(this.dots);
	}
};
//#endregion
//#region src/components/liquid-glass/glass-sweep.ts
var FROM = [
	"top",
	"bottom",
	"left",
	"right",
	"center"
];
var SWEEP = {
	look: "wave",
	wave: {},
	letGo: 240,
	from: "top",
	colors: null,
	edge: 0,
	tones: 1,
	soft: 0,
	dusk: 0,
	wake: 600,
	line: 30,
	dots: .5,
	linger: .5,
	drag: .2,
	dragCurve: 3,
	dragHaze: 1,
	warm: 3e3,
	gather: 1500,
	hold: 1.35,
	strike: 1.8,
	sink: 0,
	beat: 0,
	snap: 700,
	ripple: 1,
	rippleRun: 900,
	release: 1200,
	run: 1700,
	ramp: 140,
	peek: .08,
	tight: 15,
	curve: .4,
	alpha: 1.1,
	brightness: 1.8,
	dim: 1.8,
	swell: .3,
	palette: {
		a: [
			.3868,
			.4775,
			.9051
		],
		b: [
			.3987,
			.2431,
			.0931
		],
		c: [
			.5,
			.5,
			.5
		],
		d: [
			.4333,
			.0268,
			.7671
		]
	}
};
/**
* The view transition's pictures, placed by hand: the browser's cross-fade is off, the old page
* stays in front of the new one (the sweep cuts it to what is ahead of the band), and the lean
* and the band are layers of their own that keep being drawn. What a ring comes out from under
* (`data-sweep-kept`, for as long as the turn lasts) is a layer over the band: as it is on the
* new page when it is still there, and as a picture of what it was when it is not. The pictures
* stay up until the sweep ends the transition, and take no press. All of it holds only while a sweep is on the
* screen (`html[data-sweep]`). Added to the page once, on the first sweep. The page's own
* view transition names are held off by `unname` (`data-sweep-unnamed`), not by a rule on every element.
*/
var SWEEP_CSS = `
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`;
/** How long the new page may take to be there inside the transition (ms): the browser paints nothing while it waits. */
var FREEZE = 200;
/** What ends the transition at once: the page under it is wanted. */
var INPUT = [
	"pointerdown",
	"wheel",
	"keydown"
];
var VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;
var FRAGMENT = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;
var band;
/** The one band of the site: its canvas, its context and its program, made on the first sweep. `null`: no WebGL. */
function bandOf() {
	if (band !== void 0) return band;
	band = null;
	const canvas = document.createElement("canvas");
	const gl = canvas.getContext("webgl", {
		alpha: true,
		antialias: false,
		premultipliedAlpha: true,
		depth: false,
		stencil: false
	});
	if (!gl) return null;
	const compile = (type, source) => {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		return shader;
	};
	const vs = compile(gl.VERTEX_SHADER, VERTEX);
	const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
	const program = gl.createProgram();
	if (!vs || !fs || !program) return null;
	gl.attachShader(program, vs);
	gl.attachShader(program, fs);
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		console.warn("[sweep] the band shader failed to compile", gl.getShaderInfoLog(fs));
		return null;
	}
	gl.useProgram(program);
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), gl.STATIC_DRAW);
	const attr = gl.getAttribLocation(program, "a");
	gl.enableVertexAttribArray(attr);
	gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
	const at = {};
	for (const name of [
		"uRes",
		"uTime",
		"uProgress",
		"uAlpha",
		"uTight",
		"uTravel",
		"uHue",
		"uBrightness",
		"uSwell",
		"uCurve",
		"uCenter",
		"uFrom",
		"uOrigin",
		"uEdge",
		"uWake",
		"uLine",
		"uDots",
		"uDpr",
		"uLinger",
		"uUnder",
		"uUnderR",
		"uUnderA",
		"uDusk",
		"uTones",
		"uStops",
		"uC0",
		"uC1",
		"uC2",
		"uC3",
		"uPalA",
		"uPalB",
		"uPalC",
		"uPalD"
	]) at[name] = gl.getUniformLocation(program, name);
	canvas.setAttribute("aria-hidden", "true");
	canvas.setAttribute("data-glass-skip", "");
	canvas.setAttribute("data-sweep-band", "");
	canvas.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
	canvas.addEventListener("webglcontextlost", () => {
		canvas.remove();
		band = void 0;
	});
	bringCss();
	band = {
		canvas,
		gl,
		at,
		hue: Math.random() * .4,
		born: performance.now()
	};
	return band;
}
/** The sweep's own CSS, added to the page once. */
function bringCss() {
	if (document.querySelector("style[data-sweep-css]")) return;
	const css = document.createElement("style");
	css.setAttribute("data-sweep-css", "");
	css.textContent = SWEEP_CSS;
	document.head.appendChild(css);
}
/**
* The page's own view transition names, held off while a sweep turns it, so that the page is one
* picture: the elements that carry a name are found by their style and marked, and the sweep's CSS
* takes the name off them; `marked` gathers them, the old page's and then the new one's, for
* `rename`. (A rule on every element did the same at a cost to every element's style, the new
* page's too, worked out while the browser holds the screen still to put it up.) What is inside an
* element that is not displayed is not looked at: none of it is in the transition, whatever its
* name, and the browser has no style for it, so asking for one made it work out every element's
* there, one by one (a docs sidebar hidden on a phone), inside the frame the screen stands still in.
*/
function unname(marked) {
	const walk = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
	let el = walk.nextNode();
	while (el) {
		let shown = true;
		if (!marked.has(el) && !el.hasAttribute("data-glass-gather") && !el.hasAttribute("data-sweep-band")) {
			const style = getComputedStyle(el);
			const name = style.getPropertyValue("view-transition-name");
			if (name && name !== "none") {
				el.setAttribute("data-sweep-unnamed", "");
				marked.add(el);
			}
			shown = style.display !== "none";
		}
		el = shown ? walk.nextNode() : past(walk);
	}
}
/** The next element after the walk's one and all that is inside it, or null at the end. */
function past(walk) {
	do
		if (walk.nextSibling()) return walk.currentNode;
	while (walk.parentNode());
	return null;
}
function rename(marked) {
	for (const el of marked) el.removeAttribute("data-sweep-unnamed");
	marked.clear();
}
var wave;
/** The screen the wave was tuned on: a point is as many CSS px as this screen is larger. */
var PHONE = 334836;
/** The most pixels a picture of the page is taken at. */
var MOST = 9e6;
/**
* The wave gathers first, as his does (`anticipation`): the page is drawn towards where it will
* leave from (what was pressed, for a ring; an edge of the screen, where light gathers and
* particles run in), and then it leaves. Only a ring that a slide has pulled the page in for
* (`pullPage`) leaves at once: that page has leaned in and been struck already.
*/
var AT_ONCE = {
	anticipation: 0,
	pull: 0,
	inhale: 0,
	gatherGlow: 0,
	gatherDots: 0
};
/** The wave's canvas, its renderer and its two pictures of the page, made on the first sweep. `null`: no WebGL2. */
function waveOf() {
	if (wave !== void 0) return wave;
	wave = null;
	const canvas = document.createElement("canvas");
	const renderer = new WaveRenderer(canvas, { alpha: true });
	if (!renderer.ok) return null;
	canvas.setAttribute("aria-hidden", "true");
	canvas.setAttribute("data-glass-skip", "");
	canvas.setAttribute("data-sweep-band", "");
	canvas.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
	const picture = () => {
		const made = document.createElement("canvas");
		made.setAttribute("aria-hidden", "true");
		made.setAttribute("data-glass-skip", "");
		made.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none";
		return made;
	};
	const made = {
		canvas,
		renderer,
		pictures: [picture(), picture()],
		cut: null
	};
	canvas.addEventListener("webglcontextlost", () => {
		canvas.remove();
		for (const p of made.pictures) p.remove();
		wave = void 0;
	});
	bringCss();
	try {
		const css = document.createElement("style");
		css.setAttribute("data-sweep-cut", "");
		document.head.appendChild(css);
		const sheet = css.sheet;
		if (sheet) {
			sheet.insertRule("html[data-sweep]::view-transition-old(root) {}", 0);
			sheet.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1);
			made.cut = [sheet.cssRules[0], sheet.cssRules[1]];
		}
	} catch {}
	wave = made;
	return made;
}
var rgb255 = (hex) => {
	const [r, g, b] = rgb(hex);
	return [
		r * 255,
		g * 255,
		b * 255
	];
};
var blend = (a, b, t) => [
	a[0] + (b[0] - a[0]) * t,
	a[1] + (b[1] - a[1]) * t,
	a[2] + (b[2] - a[2]) * t
];
/**
* The wave's colours. Four of your own are read as the band read them (deep, vivid, light, pale):
* the wave runs through them, the pale one rides ahead of the front and the deep one trails it.
* Without them, the kit's palette, read at seven places.
*/
function paletteOf(colors, pal) {
	if (colors) {
		const [deep, vivid, light, pale] = [
			0,
			1,
			2,
			3
		].map((i) => rgb255(colors[i % colors.length]));
		return {
			colors: [
				vivid,
				light,
				deep,
				pale,
				vivid,
				blend(light, pale, .5),
				blend(vivid, deep, .5)
			],
			ahead: pale,
			behind: deep
		};
	}
	const at = (t) => [
		0,
		1,
		2
	].map((i) => clamp(pal.a[i] + pal.b[i] * Math.cos(2 * Math.PI * (pal.c[i] * t + pal.d[i]))) * 255);
	return {
		colors: [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((i) => at(i / 7)),
		ahead: blend(at(.2), [
			255,
			255,
			255
		], .45),
		behind: blend(at(.7), [
			0,
			0,
			0
		], .3)
	};
}
var swatch = null;
/**
* Whether a colour is a light surface: Distortion Waves' own rule (onLightSurface in its
* capture.ts). The colour is read off a canvas of one pixel that is never in the page: nothing
* in the DOM is touched as a turn begins.
*/
function onLight(css) {
	if (!swatch) {
		const made = document.createElement("canvas");
		made.width = made.height = 1;
		swatch = made.getContext("2d", { willReadFrequently: true });
	}
	if (!swatch) return false;
	swatch.clearRect(0, 0, 1, 1);
	swatch.fillStyle = css;
	swatch.fillRect(0, 0, 1, 1);
	const [r, g, b] = swatch.getImageData(0, 0, 1, 1).data;
	const lin = (x) => (x /= 255) <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4);
	return .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b) > .3;
}
/** The page turns behind the wave: the lean and the blow are the band's own, to the number; what crosses the screen after them is the wave. */
function turnBehindWave({ point, keep, under, span, above, work, change, S, from, colors, taken, engine, w }) {
	playing = true;
	const pressed = keep instanceof HTMLElement ? keep : null;
	const focused = pressed?.contains(document.activeElement) ? document.activeElement : null;
	if (pressed) pressed.inert = true;
	const giveBack = () => {
		if (!pressed || !pressed.inert) return;
		pressed.inert = false;
		if (focused?.isConnected && document.activeElement === document.body) focused.focus({ preventScroll: true });
	};
	const { canvas, renderer, pictures } = w;
	const root = document.documentElement;
	const W = innerWidth;
	const H = innerHeight;
	const held = taken?.lean.canvas.isConnected ? taken : null;
	const plain = !held;
	let lean = held ? held.lean : plain ? null : leanAround(point, span, keep, above);
	const leanFrom = held?.gather ?? 0;
	const hazeFrom = held?.haze ?? 0;
	const sunk = sinking(keep, point, S.sink, leanFrom);
	/** The work is done: the blow waits a beat (`SWEEP.beat`), for the success to show on what was pressed. */
	const after = () => S.beat > 0 ? wait(S.beat) : void 0;
	const ring = from === "center";
	const type = ring ? "center" : from === "left" || from === "right" ? "horizontal" : "vertical";
	const flipX = from === "right";
	const flipY = from === "top";
	const k = clamp(Math.sqrt(W * H / PHONE), .6, 2.2);
	const vw = W / k;
	const vh = H / k;
	const base = defaultStyle(type);
	const into = base;
	for (const [key, v] of Object.entries({
		...ring && !plain ? AT_ONCE : null,
		...S.wave
	})) if (typeof v === "number" && Number.isFinite(v)) into[key] = v;
	base.palette = paletteOf(colors, S.palette);
	base.cornerRadius = 0;
	base.hairlineWidth /= Math.sqrt(k);
	base.particleSize /= Math.sqrt(k);
	const light = onLight(surfaceColorOf(document.body));
	const style = light ? lightStyle(base) : base;
	const total = duration(style);
	const particles = makeParticles(style);
	const dots = {
		data: new Float32Array(particles.length * 3),
		count: 0
	};
	const front = newFront();
	const spot = {
		x: 0,
		y: 0,
		a: 0
	};
	const over = ring && under?.isConnected ? under.getBoundingClientRect() : null;
	const px = flipX ? W - point.x : point.x;
	const py = flipY ? H - point.y : point.y;
	let css;
	if (ring) css = over && over.width > 0 ? {
		x: over.left,
		y: over.top,
		w: over.width,
		h: over.height
	} : {
		x: px - 29 * k,
		y: py - 29 * k,
		w: 58 * k,
		h: 58 * k
	};
	else if (type === "horizontal") {
		const long = H - 48 * k;
		css = {
			x: -20 * k,
			y: (H - long) / 2,
			w: 40 * k,
			h: long
		};
	} else {
		const long = W - 48 * k;
		css = {
			x: (W - long) / 2,
			y: H - 20 * k,
			w: long,
			h: 40 * k
		};
	}
	const src = {
		x: css.x / k,
		y: css.y / k,
		w: css.w / k,
		h: css.h / k
	};
	const bs = Math.min(2, devicePixelRatio || 1, Math.sqrt(MOST / (W * H)));
	const PW = Math.max(1, Math.round(W * bs));
	const PH = Math.max(1, Math.round(H * bs));
	const skip = (el) => el.hasAttribute("data-glass-skip") || el === keep;
	const take = (which, slot) => {
		const picture = pictures[which];
		if (!picture.isConnected) document.body.appendChild(picture);
		if (picture.width !== PW || picture.height !== PH) {
			picture.width = PW;
			picture.height = PH;
		}
		const ctx = picture.getContext("2d");
		if (!ctx) return false;
		ctx.setTransform(flipX ? -bs : bs, 0, 0, flipY ? -bs : bs, flipX ? PW : 0, flipY ? PH : 0);
		ctx.globalAlpha = 1;
		ctx.fillStyle = surfaceColorOf(document.body);
		ctx.fillRect(0, 0, W, H);
		drawDom(ctx, document.body, {
			origin: {
				left: 0,
				top: 0
			},
			region: {
				left: 0,
				top: 0,
				right: W,
				bottom: H
			},
			skip
		});
		renderer.setScreen(picture, vw, vh, style.blur, slot);
		return true;
	};
	if (canvas.width !== PW) canvas.width = PW;
	if (canvas.height !== PH) canvas.height = PH;
	canvas.style.width = `${W}px`;
	canvas.style.height = `${H}px`;
	canvas.style.transform = flipX || flipY ? `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})` : "";
	renderer.clear();
	/** What is still ahead of the wave, as a polygon of the screen (moved by dx, dy for a layer that is not at its corner): the screen, with a hole a little behind the front. */
	const ahead = (dx = 0, dy = 0) => {
		const l = front.radius - 60;
		if (l <= 0) return "none";
		const points = [];
		const add = (x, y) => points.push(`${(x - dx).toFixed(1)}px ${(y - dy).toFixed(1)}px`);
		for (const [x, y] of [
			[-.02, -.02],
			[1.02, -.02],
			[1.02, 1.02],
			[-.02, 1.02],
			[-.02, -.02]
		]) add(x * W, y * H);
		const cs = Math.cos(front.tilt);
		const sn = Math.sin(front.tilt);
		for (let i = 0; i <= 56; i++) {
			const turn = i / 56 * Math.PI * 2;
			const qx = ((Math.cos(turn) >= 0 ? front.spine : -front.spine) + l * Math.cos(turn)) / front.squash;
			const qy = l * Math.sin(turn);
			const x = (front.ox + cs * qx - sn * qy) * k;
			const y = (front.oy + sn * qx + cs * qy) * k;
			add(flipX ? W - x : x, flipY ? H - y : y);
		}
		return `polygon(evenodd, ${points.join(", ")})`;
	};
	/** How far behind the front the canvas keeps the new page's picture: past where the old page is cut, however the front is bent. */
	const release = 60 + style.swell + 12;
	/** waiting: the work runs · snap: it is done, the lean goes all the way in · turn: the browser is swapping the pages · run: the wave crosses. */
	let phase = "waiting";
	const began = performance.now();
	let readyAt = 0;
	let snapFrom = 0;
	let runAt = 0;
	let breakFrom = 1;
	let now = {
		gather: leanFrom,
		haze: hazeFrom
	};
	/** Both pages are in the wave: the old one ahead of the front, the new one behind it. Not so: the wave bends the page that is there. */
	let two = false;
	let transition = null;
	let keptFade = null;
	/** What carries a view transition name of its own, on either page (`unname`). */
	const unnamed = /* @__PURE__ */ new Set();
	const uncut = () => {
		for (const rule of w.cut ?? []) rule.style.clipPath = "";
	};
	/** The old page goes, and the lean with it: only the transition's cut keeps the new page clear of them. From here on the wave bends the new page alone. */
	const leave = () => {
		const early = !!transition && !front.hasCleared;
		transition?.skipTransition();
		lean?.end();
		lean = null;
		giveBack();
		if (early && two) {
			two = false;
			take(1, "content");
		}
	};
	const release_ = (event) => {
		leave();
		if (event instanceof PointerEvent && event.isPrimary && event.button === 0) handOn(event);
	};
	const settle = () => {
		transition = null;
		keptFade?.cancel();
		keptFade = null;
		uncut();
		for (const type of INPUT) removeEventListener(type, release_, true);
		root.removeAttribute("data-sweep");
		rename(unnamed);
		keep?.removeAttribute("data-sweep-kept");
		if (phase === "run") leave();
	};
	const run = () => {
		runAt = performance.now();
		breakFrom = now.gather;
		phase = "run";
	};
	/** The wave over the page that is there, with no old page to carry: the new one took too long, or the browser gave no transition. */
	const alone = (changed) => changed.catch(() => {}).then(() => {
		leave();
		two = false;
		take(0, "content");
		requestAnimationFrame(run);
	});
	const turn = () => {
		phase = "turn";
		lean?.still();
		take(0, "content");
		document.body.appendChild(canvas);
		unname(unnamed);
		root.setAttribute("data-sweep", "");
		if (over) keep?.setAttribute("data-sweep-kept", "");
		let changed = Promise.resolve();
		let late = false;
		const vt = document.startViewTransition(async () => {
			changed = Promise.resolve().then(change);
			late = !await Promise.race([changed.then(() => true, () => true), wait(FREEZE).then(() => false)]);
			if (!late) {
				two = take(1, "revealed");
				unname(unnamed);
			}
		});
		transition = vt;
		vt.finished.catch(() => {}).then(settle);
		vt.ready.then(() => {
			if (late) {
				vt.skipTransition();
				alone(changed);
				return;
			}
			if (over) try {
				keptFade = root.animate({ opacity: [1, 0] }, {
					duration: 1e3,
					fill: "both",
					easing: "linear",
					pseudoElement: "::view-transition-old(sweep-keep)"
				});
				keptFade.pause();
			} catch {}
			for (const type of INPUT) addEventListener(type, release_, {
				capture: true,
				passive: true
			});
			run();
		}, () => void alone(changed));
	};
	const finish = () => {
		lean?.end();
		lean = null;
		sunk.end();
		transition?.skipTransition();
		uncut();
		if (!renderer.lost) renderer.clear();
		canvas.remove();
		playing = false;
		giveBack();
	};
	Promise.all([work, wait(plain ? 0 : S.gather)]).then(after).then(() => {
		readyAt = performance.now();
		snapFrom = now.gather;
		phase = "snap";
	}, finish);
	/** The farthest corner of what the ring came out from under, from the ring's middle (CSS px). */
	const farthest = over ? Math.max(...[over.left, over.right].flatMap((x) => [over.top, over.bottom].map((y) => Math.hypot(x - (over.left + over.width / 2), y - (over.top + over.height / 2))))) : 0;
	engine.drive(() => {
		if (!playing) return false;
		const time = performance.now();
		let { gather, haze } = now;
		if (plain && phase === "snap") {
			turn();
			return true;
		}
		if (plain && phase === "waiting") return true;
		if (phase === "waiting" || phase === "snap") {
			const pull = clamp((time - began) / (S.gather + S.beat));
			gather = leanFrom + Math.max(0, S.hold - leanFrom) * ease(pull) * pull;
			haze = hazeFrom;
			if (phase === "snap") {
				const top = Math.max(S.strike, snapFrom);
				const length = top > 0 ? S.snap * (1 - snapFrom / top) : 0;
				const blow = length > 0 ? clamp((time - readyAt) / length) : 1;
				gather = snapFrom + (top - snapFrom) * land(blow);
				haze = hazeFrom + (1 - hazeFrom) * ease(blow);
				if (blow >= 1) {
					now = {
						gather,
						haze
					};
					lean?.lean(gather, haze);
					sunk.to(gather);
					turn();
					return true;
				}
			}
		} else if (phase === "run") {
			if (renderer.lost) {
				finish();
				return false;
			}
			const since = time - runAt;
			const p = clamp(since / (total * 1e3));
			const go = Math.max(0, 1 - Math.max(0, since - style.anticipation * 1e3) / Math.max(1, S.letGo)) ** 2;
			gather = breakFrom * go;
			haze = Math.min(1, breakFrom) * go;
			if (p >= 1) {
				finish();
				return false;
			}
			waveFront(p, src, vw, vh, style, null, front);
			if (transition) {
				if (front.hasCleared) leave();
				else if (w.cut) {
					w.cut[0].style.clipPath = ahead();
					const box = lean?.canvas.getBoundingClientRect();
					w.cut[1].style.clipPath = box ? ahead(box.left, box.top) : "";
				}
				if (keptFade) keptFade.currentTime = ease(clamp((front.radius * k - farthest - 24) / (.3 * H))) * 1e3;
			}
			let count = 0;
			for (const particle of particles) {
				particleAt(particle, front, src, style, spot);
				if (spot.a <= .002) continue;
				dots.data[count * 3] = spot.x;
				dots.data[count * 3 + 1] = spot.y;
				dots.data[count * 3 + 2] = Math.floor(particle.size * 10) + Math.min(spot.a, .999);
				count++;
			}
			dots.count = count;
			renderer.setSize(vw, vh);
			renderer.setBlur(style.blur);
			renderer.render(front, style, rimLumps(p * total, vw, vh, 0, style.rimPulse), dots, {
				floor: 0,
				gain: 1,
				round: true,
				same: !two,
				light,
				release: two ? release : 0
			});
		}
		now = {
			gather,
			haze
		};
		lean?.lean(gather, haze);
		sunk.to(gather);
		return true;
	});
	return true;
}
var ease = (t) => t * t * (3 - 2 * t);
/** A blow: fastest as it starts, slowing as it lands. */
var land = (t) => 1 - (1 - t) ** 3;
/** A hex colour as the shader takes it. */
var rgb = (hex) => {
	const h = hex.replace("#", "");
	const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16) || 0;
	return [
		(n >> 16) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
};
var wait = (ms) => new Promise((done) => setTimeout(done, ms));
/** A press that ended the transition landed on its pictures: it is handed on to what was under it. */
function handOn(press) {
	const onClick = (event) => {
		stop();
		if (event.target !== document.documentElement) return;
		const target = document.elementFromPoint(press.clientX, press.clientY);
		if (!(target instanceof HTMLElement) || target === document.documentElement) return;
		event.stopImmediatePropagation();
		target.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: true });
		target.click();
	};
	const timer = setTimeout(() => stop(), 1500);
	const stop = () => {
		clearTimeout(timer);
		removeEventListener("click", onClick, true);
	};
	addEventListener("click", onClick, true);
}
/**
* A veil for the old page: clear behind the band's crest, whole ahead of it, and running from one
* to the other over `zone` either side of the crest, along the band's own curve (its ends trail
* its middle by `lag`). It is a picture, laid over a layer of the view transition as its mask and
* moved with the band: a mask can be soft, which a clip cannot. `length` is how long it is along
* the travel and `crest` where the middle of the band's crest is in it (CSS px); it is as wide as
* the screen. Drawn small, and stretched: nothing in it is sharp. `null` where it cannot be made.
*/
function veilOf({ zone, along, lag, center, sideways, far }) {
	/** CSS px to one of its own, along the travel, and how many it has across. */
	const coarse = 4;
	const across = 96;
	const crest = lag + zone;
	const rows = Math.ceil((crest + zone + 1.5 * along) / coarse);
	const length = rows * coarse;
	const canvas = document.createElement("canvas");
	canvas.width = sideways ? rows : across;
	canvas.height = sideways ? across : rows;
	const ctx = canvas.getContext("2d");
	if (!ctx) return null;
	const picture = ctx.createImageData(canvas.width, canvas.height);
	for (let i = 0; i < across; i++) {
		const cc = clamp(((i + .5) / across - center) / .5, -1, 1);
		const front = crest - lag * cc * cc;
		for (let j = 0; j < rows; j++) {
			const t = clamp(((j + .5) * coarse - front + zone) / (2 * zone));
			const row = far ? rows - 1 - j : j;
			picture.data[(sideways ? i * canvas.width + row : row * canvas.width + i) * 4 + 3] = Math.round(255 * t * t * (3 - 2 * t));
		}
	}
	ctx.putImageData(picture, 0, 0);
	const url = canvas.toDataURL("image/png");
	const read = new Image();
	read.src = url;
	read.decode?.().catch(() => {});
	return {
		url,
		length,
		crest,
		read
	};
}
var playing = false;
/** Whether a sweep can play here and now: not on a hidden page, not under reduced motion, and with view transitions. */
var canSweep = () => typeof document !== "undefined" && !document.hidden && typeof document.startViewTransition === "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
/**
* The page's lean towards a point, around what was pressed. That one is left as it is, live, and
* is not in the picture of the page either: nothing of it is read (the page is read further out
* from a point inside it), and what turns inside it (the slide's spinner runs all the time,
* unseen) would have the picture taken again every 120 ms.
*/
var leanAround = (at, span, keep, above) => leanPage(at, {
	span: span ?? Math.min(innerWidth, innerHeight),
	keep,
	soft: roomOf(keep),
	above,
	skip: keep && ((element) => element === keep)
});
/**
* The room a box marked `data-sweep-keep` leaves around its control: its narrowest padding, in
* CSS px. The picture of the leaning page fades out over it, from the box's edge inwards, so the
* light a thumb that ended in success casts past its edge (its halo reaches some 70 px) fades
* with it: a box cannot always be that roomy (a line of text stands right above the slide), and
* the picture's edge would cut the light off on a line, plain on a dark page. The control itself
* (no box) has no room, and its picture ends at its edge as before.
*/
var roomOf = (keep) => {
	if (!keep?.hasAttribute("data-sweep-keep")) return 0;
	const style = getComputedStyle(keep);
	return Math.max(0, Math.min(parseFloat(style.paddingTop), parseFloat(style.paddingRight), parseFloat(style.paddingBottom), parseFloat(style.paddingLeft)) || 0);
};
/**
* What was pressed goes in with the page (`SWEEP.sink`): it is left out of the page's picture, so
* the lean cannot draw it in, and it is scaled towards the point instead, by as much as the page
* at the point is (read `GATHER.pull` of its distance further out for a lean of 1). Only what the
* sweep adds to the lean counts: where a slide's pull left the page (`from`) it is as it was.
*/
function sinking(keep, point, sink, from) {
	const el = sink > 0 && keep instanceof HTMLElement ? keep : null;
	if (!el) return {
		to: (_gather) => {},
		end: () => {}
	};
	const box = el.getBoundingClientRect();
	const was = {
		origin: el.style.transformOrigin,
		transform: el.style.transform
	};
	el.style.transformOrigin = `${point.x - box.left}px ${point.y - box.top}px`;
	return {
		to: (gather) => void (el.style.transform = `scale(${(1 / (1 + sink * GATHER.pull * Math.max(0, gather - from))).toFixed(4)})`),
		end: () => {
			el.style.transformOrigin = was.origin;
			el.style.transform = was.transform;
		}
	};
}
var pulled = null;
/**
* Turns the page behind a band. `false` when nothing plays (reduced motion, no WebGL, no view
* transitions, a hidden page, or a sweep already on the screen): `change` is not called then.
*/
function sweepPage({ at: point, keep, under = keep, span, above, tune, work, change, ...own }) {
	/** The numbers of this turn: `SWEEP`'s, with what this call brings of its own. */
	const S = {
		...SWEEP,
		...tune
	};
	const from = own.from ?? S.from;
	const given = own.colors !== void 0 ? own.colors : S.colors;
	const taken = pulled;
	pulled = null;
	const engine = canSweep() && !playing ? getGlassEngine() : null;
	const w = engine && S.look === "wave" ? waveOf() : null;
	if (engine && w) return turnBehindWave({
		point,
		keep,
		under,
		span,
		above,
		work,
		change,
		S,
		from,
		colors: given?.length ? given : null,
		taken,
		engine,
		w
	});
	const b = engine && bandOf();
	if (!engine || !b) {
		taken?.lean.end();
		return false;
	}
	playing = true;
	const pressed = keep instanceof HTMLElement ? keep : null;
	const focused = pressed?.contains(document.activeElement) ? document.activeElement : null;
	if (pressed) pressed.inert = true;
	const { canvas, gl, at } = b;
	const root = document.documentElement;
	const W = innerWidth;
	const H = innerHeight;
	const dpr = Math.min(2, devicePixelRatio || 1);
	const held = taken?.lean.canvas.isConnected ? taken : null;
	let lean = held ? held.lean : leanAround(point, span, keep, above);
	const leanFrom = held?.gather ?? 0;
	const hazeFrom = held?.haze ?? 0;
	const sunk = sinking(keep, point, S.sink, leanFrom);
	/** The work is done: the blow waits a beat (`SWEEP.beat`), for the success to show on what was pressed. */
	const after = () => S.beat > 0 ? wait(S.beat) : void 0;
	const colors = given?.length ? given : null;
	const ring = from === "center";
	const sideways = from === "left" || from === "right";
	const far = from === "bottom" || from === "right";
	/** How long the band is still seen behind its crest: until its edge is under a hundredth. */
	const waked = S.wake > 0 && !!colors;
	const linger = Math.max(.2, S.linger);
	const tail = waked ? linger : Math.max(.2, Math.sqrt(4.6 / S.tight));
	/** The farthest corner of the screen from the point, in screen heights. */
	const reach = Math.hypot(Math.max(point.x, W - point.x), Math.max(point.y, H - point.y)) / H;
	const travel = ring ? {
		start: 0,
		end: reach + tail
	} : {
		start: -.2,
		end: 1 + tail + S.curve
	};
	const center = clamp(sideways ? point.y / H : point.x / W);
	/** A place of the screen, from how far across the band it is and how far along its travel. */
	const place = (across, along) => {
		const a = far ? 1 - along : along;
		return sideways ? [a * W, across * H] : [across * W, a * H];
	};
	/** What is still ahead of the band at `k` of its travel, as a polygon of the screen (moved by dx, dy for a layer that is not at its corner). */
	const ahead = (k, dx = 0, dy = 0) => {
		const pos = travel.start + (travel.end - travel.start) * k;
		const points = [];
		const add = (x, y) => points.push(`${(x - dx).toFixed(1)}px ${(y - dy).toFixed(1)}px`);
		if (ring) {
			for (const [x, y] of [
				[-.02, -.02],
				[1.02, -.02],
				[1.02, 1.02],
				[-.02, 1.02],
				[-.02, -.02]
			]) add(x * W, y * H);
			for (let i = 0; i <= 48; i++) {
				const turn = i / 48 * Math.PI * 2;
				add(point.x + Math.cos(turn) * pos * H, point.y + Math.sin(turn) * pos * H);
			}
			return `polygon(evenodd, ${points.join(", ")})`;
		}
		for (let i = 0; i <= 32; i++) {
			const u = -.02 + 1.04 * i / 32;
			const cc = clamp((u - center) / .5, -1, 1);
			add(...place(u, pos - S.curve * cc * cc));
		}
		add(...place(1.02, pos + 3));
		add(...place(-.02, pos + 3));
		return `polygon(${points.join(", ")})`;
	};
	/**
	* The old page runs into the new one under the band (`soft`): this far either side of the
	* crest, in CSS px. glimm's own: 1.2 half-widths of the band, a half-width being half the
	* travel over the root of `tight`. A band from a side only: a ring cuts.
	*/
	const along = sideways ? W : H;
	const zone = ring ? 0 : Math.max(0, S.soft) * .5 * along / Math.sqrt(S.tight);
	const veil = zone > 0 ? veilOf({
		zone,
		along,
		lag: S.curve * along,
		center,
		sideways,
		far
	}) : null;
	/** The band's front has left the screen from here on: nothing of the old page is left. */
	const gone = ((ring ? reach : 1 + S.curve + zone / along) - travel.start) / (travel.end - travel.start);
	const pw = Math.round(W * dpr);
	const ph = Math.round(H * dpr);
	if (canvas.width !== pw) canvas.width = pw;
	if (canvas.height !== ph) canvas.height = ph;
	canvas.style.width = `${W}px`;
	canvas.style.height = `${H}px`;
	gl.viewport(0, 0, canvas.width, canvas.height);
	gl.uniform2f(at.uRes, canvas.width, canvas.height);
	gl.uniform1f(at.uTight, S.tight);
	gl.uniform2f(at.uTravel, travel.start, travel.end);
	gl.uniform1f(at.uHue, b.hue);
	gl.uniform1f(at.uBrightness, onLight(surfaceColorOf(document.body)) ? S.brightness : S.dim);
	gl.uniform1f(at.uSwell, S.swell);
	gl.uniform1f(at.uCurve, S.curve);
	gl.uniform1f(at.uCenter, center);
	gl.uniform1f(at.uFrom, FROM.indexOf(from));
	gl.uniform2f(at.uOrigin, point.x * dpr, point.y * dpr);
	gl.uniform1f(at.uEdge, S.edge * dpr);
	gl.uniform1f(at.uTones, S.tones);
	gl.uniform1f(at.uWake, S.wake * dpr);
	gl.uniform1f(at.uLine, Math.max(.5, S.line) * dpr);
	gl.uniform1f(at.uDots, S.dots);
	gl.uniform1f(at.uDpr, dpr);
	gl.uniform1f(at.uLinger, linger);
	const over = ring && under ? under.getBoundingClientRect() : null;
	/** Where it is now: the page that comes may have it at another size (a button with another label). Gone, it is kept clear where it was. */
	const clear = () => {
		const box = under?.isConnected ? under.getBoundingClientRect() : null;
		if (!under || !box || box.width <= 0) return;
		const corner = Math.min(box.width / 2, box.height / 2, parseFloat(getComputedStyle(under).borderTopLeftRadius) || 0);
		gl.uniform4f(at.uUnder, (box.left + box.width / 2) * dpr, (box.top + box.height / 2) * dpr, box.width / 2 * dpr, box.height / 2 * dpr);
		gl.uniform1f(at.uUnderR, corner * dpr);
	};
	gl.uniform4f(at.uUnder, 0, 0, 0, 0);
	if (over) clear();
	const farthest = over ? Math.max(Math.hypot(over.left - point.x, over.top - point.y), Math.hypot(over.right - point.x, over.top - point.y), Math.hypot(over.left - point.x, over.bottom - point.y), Math.hypot(over.right - point.x, over.bottom - point.y)) : 0;
	const passed = [(farthest + 24) / (travel.end * H), (farthest + 24) / (travel.end * H) + .3 / travel.end].map((v) => clamp(v, 0, .98));
	const kept = (progress) => 1 - ease(clamp((progress - passed[0]) / Math.max(.001, passed[1] - passed[0])));
	gl.uniform1f(at.uStops, colors ? 1 : 0);
	if (colors) for (let i = 0; i < 4; i++) gl.uniform3f(at[`uC${i}`], ...rgb(colors[i % colors.length]));
	const { a, b: pb, c, d } = S.palette;
	gl.uniform3f(at.uPalA, a[0], a[1], a[2]);
	gl.uniform3f(at.uPalB, pb[0], pb[1], pb[2]);
	gl.uniform3f(at.uPalC, c[0], c[1], c[2]);
	gl.uniform3f(at.uPalD, d[0], d[1], d[2]);
	gl.clearColor(0, 0, 0, 0);
	gl.clear(gl.COLOR_BUFFER_BIT);
	document.body.appendChild(canvas);
	/**
	* The page goes all the way in while it waits (`hold` is no less than `strike`: glimm's
	* `anticipate`). Nothing is left for a blow, so the ring softens and the band comes up to its
	* strength with the lean itself, not with the blow.
	*/
	const whole = S.hold >= S.strike;
	/** waiting: the work runs · snap: it is done, the lean goes all the way in · turn: the browser is swapping the pages · run: the band crosses. */
	let phase = "waiting";
	const began = performance.now();
	let readyAt = 0;
	let snapFrom = 0;
	let runAt = 0;
	let rampFrom = 1;
	let breakFrom = 1;
	let now = {
		gather: leanFrom,
		haze: hazeFrom,
		progress: 0,
		strength: 0
	};
	let transition = null;
	let clips = [];
	/** What carries a view transition name of its own, on either page (`unname`). */
	const unnamed = /* @__PURE__ */ new Set();
	/**
	* The old page goes, and the lean with it, however far in the page still is: the lean is a
	* picture of the old page, and only the transition's cut keeps the new page clear of it. (A page
	* let go slowly, over longer than the band takes to cross, stood over the new one until it was flat.)
	*/
	const leave = () => {
		transition?.skipTransition();
		lean?.end();
		lean = null;
	};
	const release = (event) => {
		leave();
		if (event instanceof PointerEvent && event.isPrimary && event.button === 0) handOn(event);
	};
	/** The transition is over: its pictures have gone, and the page is the page again. */
	const settle = () => {
		transition = null;
		for (const clip of clips) clip.cancel();
		clips = [];
		for (const type of INPUT) removeEventListener(type, release, true);
		root.removeAttribute("data-sweep");
		rename(unnamed);
		keep?.removeAttribute("data-sweep-kept");
		if (phase === "run") leave();
	};
	const run = () => {
		runAt = performance.now();
		rampFrom = now.strength;
		breakFrom = now.gather;
		phase = "run";
	};
	/** The pages are swapped inside a view transition, and the band runs once its pictures are up. */
	const turn = () => {
		phase = "turn";
		lean?.still();
		unname(unnamed);
		root.setAttribute("data-sweep", "");
		if (over) keep?.setAttribute("data-sweep-kept", "");
		let changed = Promise.resolve();
		let late = false;
		const vt = document.startViewTransition(async () => {
			changed = Promise.resolve().then(change);
			late = !await Promise.race([changed.then(() => true, () => true), wait(FREEZE).then(() => false)]);
			if (!late) unname(unnamed);
		});
		transition = vt;
		vt.finished.catch(() => {}).then(settle);
		vt.ready.then(() => {
			if (late) {
				vt.skipTransition();
				changed.catch(() => {}).then(() => {
					leave();
					requestAnimationFrame(run);
				});
				return;
			}
			const clip = (pseudoElement, dx = 0, dy = 0) => {
				try {
					const animation = root.animate({ clipPath: [ahead(0, dx, dy), ahead(1, dx, dy)] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement
					});
					animation.pause();
					clips.push(animation);
				} catch {}
			};
			/** The same, as a dissolve: the veil lies over the layer and travels with the band. */
			const fade = (pseudoElement, dx = 0, dy = 0) => {
				if (!veil) return false;
				try {
					const corner = (k) => {
						const a0 = (travel.start + (travel.end - travel.start) * k) * along - veil.crest;
						const from0 = far ? along - a0 - veil.length : a0;
						return sideways ? `${(from0 - dx).toFixed(1)}px ${-dy}px` : `${-dx}px ${(from0 - dy).toFixed(1)}px`;
					};
					const size = sideways ? `${veil.length}px ${H}px` : `${W}px ${veil.length}px`;
					const image = `url("${veil.url}")`;
					const animation = root.animate({
						maskImage: [image, image],
						maskSize: [size, size],
						maskRepeat: ["no-repeat", "no-repeat"],
						maskPosition: [corner(0), corner(1)]
					}, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement
					});
					animation.pause();
					clips.push(animation);
					return true;
				} catch {
					return false;
				}
			};
			const cut = (pseudoElement, dx = 0, dy = 0) => void (fade(pseudoElement, dx, dy) || clip(pseudoElement, dx, dy));
			cut("::view-transition-old(root)");
			const box = lean?.canvas.getBoundingClientRect();
			if (box) cut("::view-transition-new(sweep-lean)", box.left, box.top);
			if (over) try {
				const fade = root.animate({
					opacity: [
						1,
						1,
						0,
						0
					],
					offset: [
						0,
						passed[0],
						passed[1],
						1
					]
				}, {
					duration: 1e3,
					fill: "both",
					easing: "linear",
					pseudoElement: "::view-transition-old(sweep-keep)"
				});
				fade.pause();
				clips.push(fade);
			} catch {}
			for (const type of INPUT) addEventListener(type, release, {
				capture: true,
				passive: true
			});
			run();
		}, () => changed.catch(() => {}).then(() => {
			leave();
			run();
		}));
	};
	const finish = () => {
		lean?.end();
		lean = null;
		sunk.end();
		transition?.skipTransition();
		canvas.remove();
		playing = false;
		if (pressed) {
			pressed.inert = false;
			if (focused?.isConnected && document.activeElement === document.body) focused.focus({ preventScroll: true });
		}
	};
	Promise.all([work, wait(S.gather)]).then(after).then(() => {
		readyAt = performance.now();
		snapFrom = now.gather;
		phase = "snap";
	}, finish);
	engine.drive(() => {
		if (!playing) return false;
		const time = performance.now();
		let { gather, haze, progress, strength } = now;
		/** The crest that leaves the slide: how far out it is, as a share of the lean's field, and how strong. */
		let crest = {
			along: 0,
			ring: 0
		};
		if (phase === "waiting" || phase === "snap") {
			const pull = clamp((time - began) / (S.gather + S.beat));
			gather = leanFrom + Math.max(0, S.hold - leanFrom) * ease(pull) * pull;
			haze = whole ? Math.max(hazeFrom, Math.min(1, gather)) : hazeFrom;
			strength = (whole ? 1 : .55) * ease(pull);
			progress = S.peek * ease(pull);
			if (phase === "snap") {
				const top = Math.max(S.strike, snapFrom);
				const length = top > 0 ? S.snap * (1 - snapFrom / top) : 0;
				const k = length > 0 ? clamp((time - readyAt) / length) : 1;
				gather = snapFrom + (top - snapFrom) * land(k);
				haze = hazeFrom + (1 - hazeFrom) * ease(k);
				strength = Math.max(strength, ease(k));
				if (k >= 1) turn();
			}
		} else if (phase === "run") {
			const since = time - runAt;
			const k = clamp(since / S.run);
			const go = Math.max(0, 1 - since / S.release) ** 2;
			gather = breakFrom * go;
			haze = Math.min(1, breakFrom) * go;
			const r = S.rippleRun > 0 ? clamp(since / S.rippleRun) : 1;
			crest = {
				along: GATHER.peek + (1 - GATHER.peek) * (1 - (1 - r) ** 2.4),
				ring: S.ripple * (1 - r) ** 1.2 * ease(clamp(since / S.ramp))
			};
			progress = S.peek + (1 - S.peek) * (1 - (1 - k) ** 2.4);
			strength = (waked ? 1 - ease(clamp((k - .7) / .3)) : (1 - k) ** 1.2) * (rampFrom + (1 - rampFrom) * ease(clamp(since / S.ramp)));
			for (const clip of clips) clip.currentTime = clamp(progress) * 1e3;
			if (transition && progress >= gone) leave();
			if (k >= 1) {
				finish();
				return false;
			}
		}
		now = {
			gather,
			haze,
			progress,
			strength
		};
		lean?.lean(gather, haze);
		sunk.to(gather);
		lean?.ripple(crest.along, crest.ring);
		gl.uniform1f(at.uTime, (time - b.born) / 1e3);
		gl.uniform1f(at.uProgress, progress);
		gl.uniform1f(at.uAlpha, clamp(strength * S.alpha, 0, 1.5));
		gl.uniform1f(at.uUnderA, phase === "run" ? kept(progress) : 1);
		gl.uniform1f(at.uDusk, clamp(S.dusk) * clamp(gather));
		if (over) clear();
		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
		return true;
	});
	return true;
}
/** The slide an element is in (its range input has `role="slider"`, the slide around it `data-glass-value`), or the element itself. */
var slideOf = (el) => el.closest("[data-glass-value]") ?? el;
/**
* What a sweep from a control is given: the point the page leans in towards, what is left as it
* is, and how far the lean reaches. The page leans in towards where the band comes from, so that
* the bend and the light are one thing: for a band from a side, the place on that side of the
* screen in line with the control (the band's middle, the first of it to come, is in line with it
* too); for a ring, the control's middle, or the far end of a slide's track, where the slide
* ended. A ring comes out from under the control itself, or from under a slide's thumb: its track
* has drawn in around the thumb by then, and a band kept clear of where the track was would show
* its shape. What is left as it is, is the control, or the box around it marked
* `data-sweep-keep`: glass reaches past its host (a held thumb's shadow falls under the track),
* and the picture of the page, which lies over everything, would cut it off at the host's edge.
* The lean stays under anything above the control that is marked `data-sweep-above` (a band from
* the top is leaned towards from under it, and a ring's reach stops short of it): what runs by
* itself up there (a marquee) would stand still in a picture, and have it taken again and again.
* `from` is where the band will come from, when it is not `SWEEP.from`.
*/
function sweepFrom(pressed, from = SWEEP.from) {
	const control = slideOf(pressed);
	const box = control.getBoundingClientRect();
	const ended = from === "center" && control.matches("[data-glass-value], [role=\"slider\"]");
	const middle = {
		x: ended ? box.right - box.height / 2 : box.left + box.width / 2,
		y: box.top + box.height / 2
	};
	let above = 0;
	for (const marked of document.querySelectorAll("[data-sweep-above]")) above = Math.max(above, marked.getBoundingClientRect().bottom);
	/** The line the lean stays under: the bottom of what is marked above the control. */
	const over = above < middle.y ? above : 0;
	const at = from === "top" ? {
		x: middle.x,
		y: over
	} : from === "bottom" ? {
		x: middle.x,
		y: innerHeight
	} : from === "left" ? {
		x: 0,
		y: middle.y
	} : from === "right" ? {
		x: innerWidth,
		y: middle.y
	} : middle;
	const reach = from === "center" && above < middle.y ? (middle.y - above) / GATHER.reach : Infinity;
	const under = ended && control.querySelector("[data-glass-slide=\"disc\"]") || control;
	return {
		at,
		keep: control.closest("[data-sweep-keep]") ?? control,
		under,
		span: Math.min(innerWidth, innerHeight, reach),
		above: over,
		from
	};
}
//#endregion
export { sweepPage as n, sweepFrom as t };
