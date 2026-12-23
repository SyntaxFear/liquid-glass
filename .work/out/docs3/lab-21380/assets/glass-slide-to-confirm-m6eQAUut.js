import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, T as stepSpring, _ as getGlassEngine, b as mixRgb, h as clamp, p as SPRINGS, w as smooth, y as lerp } from "./engine-BkCMjP0V.js";
import { B as SHAPED, Q as fills, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { C as drawAround, S as useGlassSurface, _ as FROSTED, a as GlassStyles, b as faceOf, g as DEFAULT_SURFACE, n as GlassCanvas, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { n as SliderThumb, t as Slider } from "./slider-DpTLkOYf.js";
//#region src/components/liquid-glass/glass-slide-to-confirm.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-slide-to-confirm.tsx";
/** The thumb is designed 80 units tall; the optics are scaled to the slider's 120-unit lens. */
var OPTION_UNITS = 80;
/**
* A flick confirms too: let go while the thumb still moves forward at least `speed` px per ms
* (over the last `window` ms of the drag) and is past `from` of the way, and it confirms as if
* dragged to the end. Slower, or short of `from`, it goes back home.
*/
var FLICK = {
	speed: .6,
	from: .5,
	window: 80
};
var OPTICS = OPTION_UNITS * 1.35 / 120;
/** The lens swells evenly while it is held or travels, so the thumb stays round. */
var SWELL = .12;
/** Speed stretches the thumb along its travel, like a drop: up to +20 % wide, −12 % tall. */
var STRETCH_W = .2;
var STRETCH_H = .12;
/** The fill's tail follows the thumb about 90 ms behind and overshoots it by a hair as it lands. */
var TAIL = {
	omega: 17,
	zeta: .8
};
/** The bridge between the tail and the thumb pinches in by this share of their distance, up to this share of the thumb's radius. */
var NECK_SLOPE = .2;
var NECK_PINCH = .74;
/** The track swells around the held thumb like a membrane: a bell this share of the track's height tall… */
var BULGE = .043;
/** …this many thumb radii wide, growing by up to this share with the thumb's speed… */
var BULGE_REACH = 1.35;
var BULGE_SPEED = .8;
/** …on an underdamped spring, so its edge wobbles once as it settles. */
var MEMBRANE = {
	omega: 24,
	zeta: .32
};
/** A thumb that lands past the end takes the track's end with it, by this share of its way… */
var RUBBER_TRACK = .78;
/** …but neither end of the track ever reaches further out than this (px), however hard the pull. */
var OVERFLOW = 16;
/** Pushed against the start the thumb leans into the wall: the wall gives this share of its way (up to the thumb's inset). */
var WALL_GIVE = .75;
/**
* Landing against the start (not pushed there by a finger) the thumb squashes instead of passing
* the wall: narrower by this share per thumb width it pushes in, at most this share, and taller
* by this share of that.
*/
var SQUASH_RATE = 1.15;
var SQUASH = .2;
var SQUASH_TALL = .6;
/** Confirmed, the thumb's clear glass turns white (and back again) on this spring. */
var WHITEN = {
	omega: 24,
	zeta: 1
};
/** With `mirror`, the thumb's mark glows while the glass is clear: a faint white light, just around itself. */
var MARK_GLOW = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]";
/** The fill swells with the track, by this share of the track's bell. */
var FILL_BULGE = .8;
/** Reaching this far (px) out from under the thumb, the fill is fully shown. */
var FILL_SHOWN = 6;
/** The track's and the fill's shape at rest: their boxes are 8 px taller on both sides, to leave the swell room. */
var REST = "inset(8px 0 round 999px)";
/** Holding Space or Enter glides the thumb to the end in this many seconds. */
var HOLD_SECONDS = .9;
/** Milliseconds between two idle nudges. */
var HINT_EVERY = 4200;
/**
* The label's shimmer (motion-primitives' Text Shimmer, at its defaults): the label is dim, and a
* band of light reaching `spread` px per letter to either side of its middle crosses it from left
* to right every `seconds`, from a quarter of the label's width before it to a quarter past it.
* The reference moves a gradient clipped to the text, which is painted again on every frame. Here
* the lit label lies under a mask of the band's shape, and the mask and the label move against each
* other by `reach` % of the label's width to either side (the `75%` in their classes, where they
* wait): two transforms, which need no painting.
*/
var SHIMMER = {
	seconds: 2,
	spread: 2,
	reach: 75
};
var bandOf = (letters) => {
	const mask = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * SHIMMER.spread * letters}px 100% no-repeat`;
	return {
		mask,
		WebkitMask: mask
	};
};
/** Once confirmed, the spinner takes the chevron's place when the track is this far drawn in. */
var SPIN_AT = .6;
var SPIN = {
	omega: 18,
	zeta: 1
};
/** On a success the white disc dissolves into the fill's colour… */
var DISSOLVE = {
	omega: 40,
	zeta: 1
};
/** …and the chevron's three points travel to the check's. */
var MORPH = {
	omega: 20,
	zeta: 1
};
/**
* A custom `icon` cannot bend into the check: the two swap in place instead. The one that leaves
* shrinks to this scale, blurs by this many px and fades, while the other comes in the same way
* reversed, both at once and in about 0.3 s.
*/
var SWAP = {
	omega: 30,
	zeta: 1
};
var SWAP_SCALE = .25;
var SWAP_BLUR = 4;
/** Opening again, the dissolved disc stays until the track is this far drawn in, and the thumb waits at the end until it is this close to open. */
var REFORM = .75;
var REOPEN = .09;
/**
* As the check appears the thumb swells and settles, as a button does under the pointer: by this
* share of its width at most, on the button's own two springs (a kick that peaks at about 1 on each).
*/
var POP = .12;
var POP_KICK_X = 29;
var POP_KICK_Y = 18.7;
/** The track counts as drawn in around the thumb from here on (0–1 of the way): a success shows only then. */
var DRAWN = .99;
/** The track draws into the thumb, and opens out of it again, in one glide that does not rebound. */
var DRAW = {
	omega: 13.4,
	zeta: 1
};
/** Once the track is open again the thumb flies home, quicker than an early release springs back. */
var HOME = {
	omega: 22,
	zeta: .75
};
var sizes = {
	sm: {
		host: "h-10 text-[13px] [&_svg]:size-4",
		thumb: "size-8",
		fill: "h-12 w-8",
		label: "left-10",
		copy: "left-9 h-10"
	},
	md: {
		host: "h-12 text-sm [&_svg]:size-[18px]",
		thumb: "size-10",
		fill: "h-14 w-10",
		label: "left-12",
		copy: "left-11 h-12"
	},
	lg: {
		host: "h-14 text-[15px] [&_svg]:size-5",
		thumb: "size-12",
		fill: "h-16 w-12",
		label: "left-14",
		copy: "left-[52px] h-14"
	},
	xl: {
		host: "h-24 text-[20px] [&_svg]:size-8",
		thumb: "size-[88px]",
		fill: "h-[104px] w-[88px]",
		label: "left-24",
		copy: "left-[92px] h-24"
	}
};
var svg = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
var CHEVRON = [
	9.5,
	5.5,
	16,
	12,
	9.5,
	18.5
];
var CHECK = [
	4.5,
	12.75,
	10.5,
	18.75,
	19.5,
	5.25
];
var markPath = (k) => {
	const p = CHEVRON.map((from, i) => +lerp(from, CHECK[i], k).toFixed(2));
	return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}`;
};
var Spinner = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	...svg,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 205,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 204,
	columnNumber: 3
}, void 0);
function GlassSlideToConfirm({ children, onConfirm, onConfirmError, pendingLabel, successLabel, errorLabel, threshold = .9, resetAfter = 0, hint = true, shimmer = true, icon, size = "md", fillClassName = "bg-[#3291FF] text-white", fill = true, mirror = false, disabled = false, className = "" }) {
	const s = sizes[size];
	const [state, setState] = (0, import_react.useState)("idle");
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [value, setValue] = (0, import_react.useState)(0);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const rootRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const controller = (0, import_react.useRef)(null);
	const alive = (0, import_react.useRef)(true);
	const lastStatus = (0, import_react.useRef)("");
	const toIdle = (didFail) => {
		setState("idle");
		setFailed(didFail);
		controller.current?.unlock();
	};
	const run = async () => {
		setTouched(true);
		setFailed(false);
		setState("pending");
		try {
			await onConfirm();
			if (alive.current) setState("success");
		} catch (error) {
			if (alive.current) toIdle(true);
			onConfirmError?.(error);
		}
	};
	const text = failed ? errorLabel ?? children : children;
	const shimmers = shimmer && !failed && !disabled;
	const rests = useGlassSurface(void 0, DEFAULT_SURFACE);
	const live = (0, import_react.useRef)({
		run,
		threshold,
		hint,
		disabled,
		state,
		fill,
		mirror,
		shimmers,
		rests
	});
	live.current = {
		run,
		threshold,
		hint,
		disabled,
		state,
		fill,
		mirror,
		shimmers,
		rests
	};
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => {
			alive.current = false;
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => controller.current?.wake(), [
		state,
		shimmers,
		disabled
	]);
	(0, import_react.useEffect)(() => {
		if (state !== "success" || !resetAfter) return;
		const id = setTimeout(() => toIdle(false), resetAfter);
		return () => clearTimeout(id);
	}, [state, resetAfter]);
	(0, import_react.useEffect)(() => {
		const root = rootRef.current;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!root || !canvas || !ctx) return;
		const part = (name) => root.querySelector(`[data-glass-slide="${name}"]`);
		const track = part("track");
		const bed = part("bed");
		const label = part("label");
		const fill = part("fill");
		const copy = part("copy");
		const status = part("status");
		const thumb = part("thumb");
		const disc = part("disc");
		const done = part("done");
		const mark = part("mark");
		const glyph = part("glyph");
		const spinner = part("spinner");
		const check = part("check");
		if (!track || !bed || !label || !fill || !copy || !status || !thumb || !disc || !done || !mark || !spinner || !check) return;
		const ink = mark.querySelector("[data-glass-slide=\"ink\"]");
		const checkPath = check.querySelector("path");
		let engine = getGlassEngine();
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		let W = 0;
		let h = 0;
		let d = 0;
		let pad = 0;
		let travel = 1;
		let color = [
			1,
			1,
			1
		];
		/** The fill's colour: the glass takes it on a success. */
		let fillColor = [
			.2,
			.57,
			1
		];
		let surface = [
			1,
			1,
			1
		];
		/** The track lies on a dark page: the resting glass is dark, with a white icon. */
		let dark = false;
		let input = "none";
		let locked = live.current.state !== "idle";
		let arrived = locked;
		let reopening = false;
		let dragGoal = 0;
		let grab = 0;
		/** The one pointer a drag follows (a second finger changes nothing), and where it has been lately: for a flick. */
		let finger = -1;
		let trail = [];
		let hold = 0;
		let keyValue = 0;
		let nudged = false;
		let lensOn = false;
		let valueNow = "";
		const x = {
			x: 0,
			v: 0
		};
		const tail = {
			x: 0,
			v: 0
		};
		let stretchX = 1;
		let stretchY = 1;
		let shown = 0;
		const swell = {
			x: 0,
			v: 0
		};
		let margin = 8;
		let rim = 8;
		let shaped = false;
		let fillVeil = "";
		let homing = false;
		let bulged = false;
		const press = {
			x: 0,
			v: 0
		};
		/** What the thumb rests as: 0 = clear glass (idle), 1 = white (the action is running or done). */
		const white = {
			x: locked || live.current.rests === "liquid" ? 1 : 0,
			v: 0
		};
		const collapse = {
			x: locked ? 1 : 0,
			v: 0
		};
		const spin = {
			x: 0,
			v: 0
		};
		const dissolve = {
			x: 0,
			v: 0
		};
		const morph = {
			x: 0,
			v: 0
		};
		const swap = {
			x: 0,
			v: 0
		};
		const popX = {
			x: 0,
			v: 0
		};
		const popY = {
			x: 0,
			v: 0
		};
		let greeted = live.current.state === "success";
		let marks = "";
		let faded = false;
		let shimmering = false;
		let bands = [];
		const syncShimmer = () => {
			const band = part("band");
			const lit = band?.firstElementChild;
			const on = !!band && !!lit && live.current.shimmers && view.visible && !faded && !reduced.matches;
			if (on === shimmering) return;
			shimmering = on;
			bands.forEach((one) => one.cancel());
			bands = [];
			if (!on || !band || !lit) return;
			const to = `translateX(${SHIMMER.reach}%)`;
			const from = `translateX(${-SHIMMER.reach}%)`;
			const timing = {
				duration: SHIMMER.seconds * 1e3,
				iterations: Infinity
			};
			bands = [band.animate({ transform: [from, to] }, timing), lit.animate({ transform: [to, from] }, timing)];
		};
		/**
		* The band in the glass's picture of the track. The picture cannot see a mask, so the band is
		* left out of it and painted here: the lit label, cut to where the band is now, and only ahead
		* of the fill, which covers the label behind the thumb.
		*
		* The lit label itself is the same on every frame: only the band moves over it. So its picture
		* is taken once, kept (`litPicture`), and copied out for each frame before the band's shape is
		* cut from the copy. It is taken again when anything it is drawn from changes: its size, its
		* text, its colour or font, the page's language, a font that has loaded, or the colours read
		* again (a theme). On a thumb that is dragged this is one picture of the track a frame, not two.
		*/
		let scratch = null;
		let litPicture = null;
		let litKey = "";
		const forgetLit = () => void (litKey = "");
		const paintBand = (back, origin) => {
			const band = shimmering ? part("band") : null;
			const lit = band?.firstElementChild;
			if (!band || !lit) return;
			const at = lit.getBoundingClientRect();
			const lane = band.getBoundingClientRect();
			const wide = Math.ceil(at.width);
			const tall = Math.ceil(at.height);
			const pen = (scratch ??= document.createElement("canvas")).getContext("2d");
			const ink = (litPicture ??= document.createElement("canvas")).getContext("2d");
			if (!pen || !ink || !wide || !tall) return;
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			scratch.width = Math.ceil(wide * dpr);
			scratch.height = Math.ceil(tall * dpr);
			const look = getComputedStyle(lit);
			const key = `${wide}|${tall}|${dpr}|${lit.textContent}|${look.color}|${look.font}|${look.letterSpacing}|${look.textTransform}|${look.direction}|${document.documentElement.lang}`;
			if (key !== litKey) {
				litKey = key;
				litPicture.width = scratch.width;
				litPicture.height = scratch.height;
				ink.setTransform(dpr, 0, 0, dpr, 0, 0);
				drawDom(ink, lit, { origin: at });
			}
			pen.drawImage(litPicture, 0, 0);
			pen.setTransform(dpr, 0, 0, dpr, 0, 0);
			const mid = lane.left + lane.width / 2 - at.left;
			const half = SHIMMER.spread * (lit.textContent ?? "").length;
			const light = pen.createLinearGradient(mid - half, 0, mid + half, 0);
			light.addColorStop(0, "rgba(0,0,0,0)");
			light.addColorStop(.5, "#000");
			light.addColorStop(1, "rgba(0,0,0,0)");
			pen.globalCompositeOperation = "destination-in";
			pen.fillStyle = light;
			pen.fillRect(0, 0, wide, tall);
			back.save();
			if (fillVeil !== "hidden") {
				const ahead = fill.getBoundingClientRect().right - origin.left;
				back.beginPath();
				back.rect(ahead, -1e4, 2e4, 2e4);
				back.clip();
			}
			back.globalAlpha = Number(label.style.opacity || 1);
			back.drawImage(scratch, at.left - origin.left, at.top - origin.top, wide, tall);
			back.restore();
		};
		const measure = () => {
			W = root.offsetWidth;
			h = root.offsetHeight;
			d = thumb.offsetWidth;
			pad = (h - d) / 2;
			travel = Math.max(1, W - h);
			margin = Math.max(0, -bed.offsetTop);
			rim = Math.max(0, pad - fill.offsetTop);
			root.style.setProperty("--glass-slide-ink", getComputedStyle(fill).color);
			copy.style.width = `${W - h}px`;
			if (arrived && input === "none") x.x = tail.x = travel;
			if (engine) {
				const c = engine.resolveColor(getComputedStyle(disc).backgroundColor);
				color = [
					c[0],
					c[1],
					c[2]
				];
				const f = engine.resolveColor(getComputedStyle(done).backgroundColor);
				fillColor = [
					f[0],
					f[1],
					f[2]
				];
				const page = engine.resolveColor(surfaceColorOf(root.parentElement));
				surface = [
					page[0],
					page[1],
					page[2]
				];
				dark = .2126 * page[0] + .7152 * page[1] + .0722 * page[2] <= .5;
				root.dataset.glassTone = dark && live.current.rests !== "liquid" ? "dark" : "light";
			}
		};
		/** Writes the springs to the DOM: thumb, fill, both labels, the retreating track. */
		const write = () => {
			const p = clamp(x.x / travel);
			const c = clamp(collapse.x);
			const off = c * travel;
			const r = d / 2;
			const push = input === "drag" ? 0 : Math.max(0, -x.x);
			const squash = Math.min(SQUASH, SQUASH_RATE * push / d);
			const at = Math.max(x.x, -(pad + r * squash));
			shown = at;
			const back = Math.min(0, shown + r * squash);
			const tailAt = Math.max(0, tail.x - off - back);
			const headAt = Math.max(0, shown - off - back);
			const gap = headAt - tailAt;
			const shift = 12 * p;
			const speed = clamp(Math.abs(x.v) / (22 * d));
			const lead = Math.min(OVERFLOW, WALL_GIVE * Math.min(pad, Math.max(0, -at)));
			const stretch = Math.min(OVERFLOW, RUBBER_TRACK * Math.max(0, at - travel));
			stretchX = (1 + STRETCH_W * speed) * (1 - squash) * (1 + POP * popX.x);
			stretchY = (1 - STRETCH_H * speed) * (1 + SQUASH_TALL * squash) * (1 + POP * popY.x);
			disc.style.scale = Math.abs(stretchX - 1) > .004 || Math.abs(stretchY - 1) > .004 ? `${stretchX.toFixed(3)} ${stretchY.toFixed(3)}` : "";
			const fade = String(+((1 - .7 * p) * (1 - smooth(0, 1 / 3, c))).toFixed(3));
			const amp = Math.max(0, swell.x) * BULGE * h * (1 + BULGE_SPEED * speed);
			const reach = BULGE_REACH * d / 2;
			thumb.style.translate = `${shown.toFixed(2)}px`;
			track.style.left = `${(off - lead).toFixed(2)}px`;
			track.style.right = `${(-stretch).toFixed(2)}px`;
			fill.style.translate = `${(off + back).toFixed(2)}px`;
			fill.style.width = `${(Math.max(tailAt, headAt) + d).toFixed(2)}px`;
			const lift = amp * FILL_BULGE;
			if (gap > .5 || lift > .02) {
				const a = tailAt + r;
				const b = headAt + r;
				const rise = (at) => lift * Math.exp(-(((at - b) / reach) ** 2));
				const steps = Math.max(1, Math.round((a - r) / 6));
				let upper = "";
				let lower = "";
				for (let i = 0; i <= steps; i++) {
					const at = r + (a - r) * i / steps;
					const up = rise(at);
					upper += `L${at.toFixed(1)} ${(rim - up).toFixed(2)}`;
					lower = `L${at.toFixed(1)} ${(rim + d + up).toFixed(2)}${lower}`;
				}
				let end = a;
				let over = "";
				let under = "";
				if (gap > .5) {
					const waist = Math.min(NECK_SLOPE * gap, NECK_PINCH * r);
					const mid = (a + gap / 2).toFixed(1);
					const top = (rim + waist).toFixed(2);
					const low = (rim + d - waist).toFixed(2);
					over = `C${mid} ${top} ${mid} ${top} ${b.toFixed(1)} ${(rim - rise(b)).toFixed(2)}`;
					under = `C${mid} ${low} ${mid} ${low} ${a.toFixed(1)} ${(rim + d + rise(a)).toFixed(2)}`;
					end = b;
				}
				const first = rise(r);
				const last = rise(end);
				const cap = (by) => `A${r} ${(r + by).toFixed(2)} 0 0 1 `;
				fill.style.clipPath = `path('M${r} ${(rim - first).toFixed(2)}${upper}${over}${cap(last)}${end.toFixed(1)} ${(rim + d + last).toFixed(2)}${under}${lower}${cap(first)}${r} ${(rim - first).toFixed(2)}Z')`;
				shaped = true;
			} else if (shaped) {
				fill.style.clipPath = REST;
				shaped = false;
			}
			const out = Math.max(tailAt, headAt) - .5;
			const show = live.current.fill ? lerp(lensOn ? clamp(press.x) : 0, 1, clamp(out / FILL_SHOWN)) : 0;
			const veil = show < .01 ? "hidden" : show > .99 ? "" : String(+show.toFixed(3));
			if (veil !== fillVeil) {
				fillVeil = veil;
				fill.style.visibility = veil === "hidden" ? "hidden" : "";
				fill.style.opacity = veil === "hidden" ? "" : veil;
			}
			const width = W - off + lead + stretch;
			if (amp > .02 && width - h > 1) {
				const R = h / 2;
				const centre = pad + shown + d / 2 - off + lead;
				const rise = (at) => amp * Math.exp(-(((at - centre) / reach) ** 2));
				const steps = Math.max(2, Math.round((width - h) / 6));
				let upper = "";
				let lower = "";
				for (let i = 0; i <= steps; i++) {
					const at = R + (width - h) * i / steps;
					const up = rise(at);
					upper += `L${at.toFixed(1)} ${(margin - up).toFixed(2)}`;
					lower = `L${at.toFixed(1)} ${(margin + h + up).toFixed(2)}${lower}`;
				}
				const start = rise(R);
				const end = rise(width - R);
				const cap = (by) => `A${R} ${(R + by).toFixed(2)} 0 0 1 `;
				bed.style.clipPath = `path('M${R} ${(margin - start).toFixed(2)}${upper}${cap(end)}${(width - R).toFixed(1)} ${(margin + h + end).toFixed(2)}${lower}${cap(start)}${R} ${(margin - start).toFixed(2)}Z')`;
				bulged = true;
			} else if (bulged) {
				bed.style.clipPath = REST;
				bulged = false;
			}
			label.style.translate = `${shift.toFixed(2)}px`;
			label.style.opacity = fade;
			faded = +fade < .01;
			copy.style.translate = `${(shift - off - back).toFixed(2)}px`;
			copy.style.opacity = fade;
			status.style.opacity = String(+smooth(.5, 1, c).toFixed(3));
			const s = +clamp(spin.x).toFixed(3);
			const u = +clamp(dissolve.x).toFixed(3);
			const k = +clamp(morph.x).toFixed(3);
			const v = +clamp(swap.x).toFixed(3);
			const next = `${s} ${u} ${k} ${v} ${lensOn}`;
			if (next !== marks) {
				marks = next;
				done.style.opacity = lensOn ? "0" : String(+Math.sqrt(u).toFixed(3));
				bed.style.opacity = u > 0 ? String(+(1 - u).toFixed(3)) : "";
				disc.style.opacity = u > 0 && !lensOn ? String(+(1 - u).toFixed(3)) : "";
				mark.style.opacity = String(+((1 - s) * (1 - v)).toFixed(3));
				spinner.style.opacity = String(s);
				check.style.opacity = String(+((1 - s) * v).toFixed(3));
				if (ink && checkPath) {
					const d = markPath(k);
					ink.setAttribute("d", d);
					checkPath.setAttribute("d", d);
				} else if (glyph) {
					const leave = v > 0 && v < 1;
					glyph.style.scale = leave ? String(+lerp(1, SWAP_SCALE, v).toFixed(3)) : "";
					glyph.style.filter = leave ? `blur(${+(SWAP_BLUR * v).toFixed(2)}px)` : "";
					check.style.scale = leave ? String(+lerp(SWAP_SCALE, 1, v).toFixed(3)) : "";
					check.style.filter = leave ? `blur(${+(SWAP_BLUR * (1 - v)).toFixed(2)}px)` : "";
				}
			}
			const now = String(Math.round(p * 100));
			if (now !== valueNow) root.setAttribute("data-glass-value", valueNow = now);
		};
		const stopLens = () => {
			if (!lensOn) return;
			lensOn = false;
			press.x = press.v = 0;
			delete root.dataset.glassMoving;
			delete root.dataset.glassTraveling;
			view.dirty = true;
		};
		const startLens = () => {
			if (lensOn || !engine || !view.visible || reduced.matches) return;
			measure();
			lensOn = true;
		};
		const commit = () => {
			locked = true;
			input = "none";
			setValue(100);
			root.style.cursor = "";
		};
		/**
		* The track's box on screen, read at the start of a frame the glass is drawn on, before this
		* frame writes the thumb, the track and the fill: read in `lens` after those writes, it made the
		* browser lay the page out again on every frame of a slide. Nothing written here moves the
		* track itself (its parts are absolute and translated), so it is the box `lens` would read.
		*/
		let early = null;
		let active = false;
		const tick = (dt, still) => {
			early = active && lensOn ? root.getBoundingClientRect() : null;
			active = step(dt, still);
			return active;
		};
		/** One step of every spring. Driven by the glass engine, or by our own loop without WebGL2. */
		const step = (dt, still) => {
			let goal = locked ? travel : 0;
			if (input === "drag") goal = dragGoal < 0 ? pad * dragGoal / (d / 2 - dragGoal) : Math.min(dragGoal, travel);
			else if (input === "keys") goal = keyValue * travel;
			else if (input === "hold") {
				hold = still ? 1 : Math.min(1, hold + dt / HOLD_SECONDS);
				goal = hold * travel;
				if (hold >= 1) commit();
			}
			let moving = false;
			if (still) {
				x.x = tail.x = goal;
				x.v = tail.v = swell.x = swell.v = 0;
				white.x = locked || live.current.rests === "liquid" ? 1 : 0;
				white.v = 0;
				stopLens();
			} else {
				const following = input === "drag" || input === "hold";
				if (input !== "none") homing = false;
				const a = stepSpring(x, goal, following ? SPRINGS.drag : homing ? HOME : SPRINGS.slide, dt);
				if (!a) homing = false;
				const open = lensOn && (following || Math.abs(x.x - goal) > d * .06);
				const b = lensOn && stepSpring(press, open ? 1 : 0, SPRINGS.press, dt);
				if (lensOn) {
					const landing = locked && input === "none" && !live.current.fill && press.x > .5;
					if (!open && !landing) delete root.dataset.glassTraveling;
					else if ("glassMoving" in root.dataset) root.dataset.glassTraveling = "";
				}
				const c = stepSpring(tail, x.x, TAIL, dt);
				const e = stepSpring(swell, following ? 1 : 0, MEMBRANE, dt);
				const f = stepSpring(white, locked || live.current.rests === "liquid" ? 1 : 0, WHITEN, dt);
				moving = a || b || c || e || f;
			}
			if (locked && !arrived && !reopening && Math.abs(x.x - travel) <= d * .06) {
				arrived = true;
				nudged = true;
				live.current.run();
			}
			const target = arrived ? 1 : 0;
			let closing = false;
			if (still) {
				collapse.x = target;
				collapse.v = 0;
			} else closing = stepSpring(collapse, target, DRAW, dt);
			let freed = false;
			if (reopening && collapse.x <= REOPEN) {
				reopening = locked = false;
				freed = homing = true;
			}
			const now = live.current.state;
			const confirmed = now === "success" && input === "none" && collapse.x > DRAWN;
			if (confirmed && !greeted && !still) {
				popX.v += POP_KICK_X;
				popY.v += POP_KICK_Y;
				engine?.light(view, {
					on: disc,
					press: true,
					brief: true
				});
			}
			greeted = confirmed;
			const spinGoal = now === "pending" && collapse.x > SPIN_AT ? 1 : 0;
			const dissolveGoal = confirmed || now !== "success" && dissolve.x > .5 && collapse.x > REFORM ? 1 : 0;
			const morphGoal = confirmed ? 1 : 0;
			let marking = false;
			if (still) {
				spin.x = spinGoal;
				dissolve.x = swap.x = dissolveGoal;
				morph.x = morphGoal;
				popX.x = popY.x = 0;
				spin.v = dissolve.v = morph.v = swap.v = popX.v = popY.v = 0;
			} else {
				const a = stepSpring(spin, spinGoal, spinGoal ? SPIN : DISSOLVE, dt);
				const b = stepSpring(dissolve, dissolveGoal, DISSOLVE, dt);
				const c = stepSpring(morph, morphGoal, MORPH, dt);
				const e = stepSpring(swap, dissolveGoal, ink ? DISSOLVE : SWAP, dt);
				const f = stepSpring(popX, 0, SPRINGS.hoverX, dt);
				const g = stepSpring(popY, 0, SPRINGS.hoverY, dt);
				marking = a || b || c || e || f || g;
			}
			write();
			syncShimmer();
			const glinting = shimmering && lensOn && press.x > .05;
			return moving || closing || marking || freed || glinting || input === "hold" && !still;
		};
		let raf = 0;
		let last = 0;
		const loop = (now) => {
			raf = 0;
			const dt = last ? Math.min((now - last) / 1e3, 1 / 30) : 1 / 60;
			last = now;
			if (tick(dt, reduced.matches)) raf = requestAnimationFrame(loop);
			else last = 0;
		};
		const wake = () => {
			if (engine) engine.wake();
			else if (!raf) raf = requestAnimationFrame(loop);
		};
		const view = {
			canvas,
			ctx,
			dirty: false,
			visible: false,
			step: tick,
			lens: (refresh) => {
				if (!lensOn || !engine) return null;
				if (refresh) {
					measure();
					forgetLit();
				}
				const p = clamp(press.x, -.12, 1.15);
				const pc = clamp(press.x);
				const pale = clamp(white.x);
				const frost = (1 - pc) * pale;
				const open = Math.max(pc, 1 - pale);
				const share = Math.min((1 - pc) * (1 - pale), .9999);
				const { rests } = live.current;
				const face = share > .002 && rests !== "liquid" ? faceOf(rests, d, d, dark) : void 0;
				if (face) {
					face.share = share;
					face.frost = FROSTED.frost;
				}
				const spill = live.current.state !== "idle" ? 72 : 0;
				const padX = Math.round(d * .75 + 12) + OVERFLOW + spill;
				const padTop = Math.round(d * .3 + 6) + spill;
				const padBottom = Math.round(d * 1.1 + 8) + spill;
				const box = early ?? root.getBoundingClientRect();
				early = null;
				const cx = pad + shown + d / 2;
				const gl = engine;
				return {
					left: -padX,
					top: -padTop,
					width: W + 2 * padX,
					height: h + padTop + padBottom,
					unit: d / OPTION_UNITS,
					cx: padX + cx,
					cy: padTop + h / 2,
					hx: d / 2 * (1 + SWELL * p) * stretchX,
					hy: d / 2 * (1 + SWELL * p) * stretchY,
					radius: 999,
					bodyX: 0,
					bevel: lerp(OPTION_UNITS * .42, 62 * OPTICS, pc),
					shadow: .12 * lerp(.55, 1, pc),
					shadowSoftness: 34 * OPTICS * lerp(.6, 1, pc),
					shadowOffset: 22 * OPTICS * lerp(.5, 1, pc),
					strength: 1,
					face,
					color: mixRgb(color, fillColor, clamp(dissolve.x)),
					surface,
					edgeClear: 0,
					refraction: {
						paint: (back) => {
							back.translate(padX, padTop);
							drawDom(back, root, {
								origin: box,
								skip: (el) => el === canvas || el === thumb || el.dataset.glassSlide === "band",
								onStale: () => {
									view.dirty = true;
									gl.wake();
								}
							});
							paintBand(back, box);
						},
						refract: lerp(6, 37, open) * OPTICS * lerp(.06, 1, open),
						magnify: .12 * pc,
						dispersion: .12 * open,
						blurCenter: lerp(.35, 4, frost),
						blurEdge: lerp(2.2, 4, frost),
						frost,
						part: true
					},
					cursorLight: true,
					pointerLight: true,
					reflection: live.current.mirror ? {
						height: d,
						paint: (around, reach) => {
							drawAround(around, document.body, {
								left: box.left - padX,
								top: box.top - padTop,
								width: W + 2 * padX,
								height: h + padTop + padBottom
							}, reach, {
								skip: (el) => el === canvas || el === thumb || el.hasAttribute("data-glass-skip"),
								onStale: () => {
									view.dirty = true;
									gl.wake();
								}
							});
						}
					} : void 0,
					screenX: box.left + cx,
					screenY: box.top + h / 2
				};
			},
			drawn: () => {
				if (!lensOn || "glassMoving" in root.dataset) return;
				root.dataset.glassMoving = "";
				if (input !== "none" || press.x > .05) root.dataset.glassTraveling = "";
			},
			lost: () => {
				engine = null;
				stopLens();
				wake();
			}
		};
		const spend = ownsTap(root);
		const usable = () => !locked && !root.hasAttribute("data-disabled") && live.current.state === "idle";
		const localX = (e) => e.clientX - root.getBoundingClientRect().left;
		const onMove = (e) => {
			if (input !== "drag" || e.pointerId !== finger) return;
			dragGoal = localX(e) - grab;
			const t = e.timeStamp;
			trail.push({
				x: dragGoal,
				t
			});
			while (trail.length > 2 && t - trail[0].t > FLICK.window) trail.shift();
			if (dragGoal >= travel) {
				spend();
				commit();
			}
			wake();
		};
		const onUp = (e) => {
			if (input !== "drag" || e.pointerId !== finger) return;
			finger = -1;
			root.style.cursor = "";
			const way = clamp(dragGoal, 0, travel) / travel;
			const first = trail[0];
			const speed = first && e.timeStamp - first.t > 0 && e.timeStamp - first.t <= FLICK.window * 2 ? (dragGoal - first.x) / (e.timeStamp - first.t) : 0;
			trail = [];
			if (e.type === "pointerup" && (way >= live.current.threshold || way >= FLICK.from && speed >= FLICK.speed)) {
				spend();
				commit();
			} else {
				input = "none";
				setValue(0);
			}
			wake();
		};
		const onDown = (e) => {
			if (e.button !== 0 || input === "drag" || !usable()) return;
			const at = localX(e);
			const left = pad + x.x;
			if (at < left - 10 || at > left + d + 10) return;
			nudged = true;
			e.preventDefault();
			root.dataset.touched = "";
			root.querySelector("input")?.focus({ preventScroll: true });
			input = "drag";
			finger = e.pointerId;
			grab = at - x.x;
			dragGoal = x.x;
			trail = [{
				x: x.x,
				t: e.timeStamp
			}];
			try {
				root.setPointerCapture(e.pointerId);
			} catch {}
			root.style.cursor = "grabbing";
			startLens();
			wake();
		};
		const onAnyKey = () => void delete root.dataset.touched;
		const onKeyDown = (e) => {
			if (e.key !== " " && e.key !== "Enter") return;
			e.preventDefault();
			if (!usable() || input === "drag" || e.repeat) return;
			nudged = true;
			input = "hold";
			hold = clamp(x.x / travel);
			startLens();
			wake();
		};
		const letGo = () => {
			if (input !== "hold" && input !== "keys") return;
			input = "none";
			setValue(0);
			wake();
		};
		const onKeyUp = (e) => {
			if (input === "hold" && (e.key === " " || e.key === "Enter")) letGo();
		};
		controller.current = {
			sendTo: (next) => {
				if (!usable() || input === "drag") return false;
				nudged = true;
				keyValue = next / 100;
				input = next > 0 ? "keys" : "none";
				if (next >= 100) commit();
				startLens();
				wake();
				return true;
			},
			unlock: () => {
				if (!locked) return;
				arrived = false;
				reopening = true;
				input = "none";
				setValue(0);
				wake();
			},
			wake: () => {
				if (live.current.disabled && !arrived && !reopening) {
					if (finger !== -1 && root.hasPointerCapture(finger)) root.releasePointerCapture(finger);
					finger = -1;
					trail = [];
					root.style.cursor = "";
					input = "none";
					setValue(0);
					locked = false;
				}
				syncShimmer();
				wake();
			}
		};
		root.addEventListener("pointerdown", onDown);
		root.addEventListener("pointermove", onMove);
		root.addEventListener("pointerup", onUp);
		root.addEventListener("pointercancel", onUp);
		root.addEventListener("keydown", onKeyDown);
		document.addEventListener("keydown", onAnyKey, true);
		root.addEventListener("keyup", onKeyUp);
		root.addEventListener("focusout", letGo);
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			if (view.visible) {
				startLens();
				view.dirty = true;
				wake();
			}
			syncShimmer();
		});
		io.observe(root);
		const ro = new ResizeObserver(() => {
			measure();
			write();
			if (lensOn) view.dirty = true;
			wake();
		});
		ro.observe(root);
		document.fonts?.addEventListener("loadingdone", forgetLit);
		const nudge = setInterval(() => {
			if (nudged || !live.current.hint || !usable() || input !== "none" || !view.visible || reduced.matches || document.hidden) return;
			x.v = 8 * d;
			wake();
		}, HINT_EVERY);
		measure();
		write();
		if (live.current.rests !== "liquid") engine?.prepare();
		engine?.add(view);
		return () => {
			engine?.remove(view);
			cancelAnimationFrame(raf);
			clearInterval(nudge);
			bands.forEach((one) => one.cancel());
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			io.disconnect();
			ro.disconnect();
			document.fonts?.removeEventListener("loadingdone", forgetLit);
			root.removeEventListener("pointerdown", onDown);
			root.removeEventListener("pointermove", onMove);
			root.removeEventListener("pointerup", onUp);
			root.removeEventListener("pointercancel", onUp);
			root.removeEventListener("keydown", onKeyDown);
			document.removeEventListener("keydown", onAnyKey, true);
			root.removeEventListener("keyup", onKeyUp);
			root.removeEventListener("focusout", letGo);
			root.style.cursor = "";
			delete root.dataset.glassMoving;
			delete root.dataset.glassTraveling;
			root.style.removeProperty("--glass-slide-ink");
			controller.current = null;
		};
	}, []);
	const swap = touched ? { "data-glass-in": "" } : {};
	const statusText = state === "pending" ? pendingLabel ?? "" : state === "success" ? successLabel ?? "" : "";
	if (statusText) lastStatus.current = statusText;
	const centered = "absolute flex items-center justify-center overflow-hidden px-2 text-center leading-[1.2] text-balance whitespace-normal";
	const stacked = "absolute inset-0 flex items-center justify-center opacity-0";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
		ref: rootRef,
		value,
		onValueChange: (next, details) => {
			if (controller.current?.sendTo(next)) setValue(next);
			else details.cancel();
		},
		step: 10,
		largeStep: 20,
		readOnly: state !== "idle",
		disabled,
		format: statusText ? () => statusText : void 0,
		"aria-busy": state === "pending",
		"data-glass-host": "",
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		"data-glass-value": "0",
		"data-state": state,
		className: `relative isolate block ${SHAPED} ${fills(className)} cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 select-none not-data-[touched]:has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#3291FF] data-[readonly]:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${s.host} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1115,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
				"aria-label": children,
				dir: "ltr",
				"data-glass-skip": "",
				className: "pointer-events-none inset-0! m-0! size-full [translate:none]!"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1118,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, {
				ref: canvasRef,
				z: 30
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1125,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-slide": "track",
				className: "absolute inset-y-0 right-0 left-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "bed",
						className: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",
						style: { clipPath: REST }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1128,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "done",
						className: `absolute inset-0 rounded-full opacity-0 ${fillClassName}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1130,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "status",
						className: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							...swap,
							children: lastStatus.current
						}, lastStatus.current, false, {
							fileName: _jsxFileName,
							lineNumber: 1132,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1131,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1127,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-slide": "label",
				className: `${centered} inset-y-0 right-0 ${s.label} ${failed ? "text-red-600 dark:text-red-400" : ""}`,
				children: shimmers ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",
						children: text
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1142,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "band",
						className: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",
						style: bandOf(text.length),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "absolute inset-0 [transform:translateX(75%)]",
							children: text
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1144,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1143,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1141,
					columnNumber: 11
				}, this) : text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1137,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-slide": "fill",
				className: `absolute -top-1 left-1 overflow-hidden rounded-full ${s.fill} ${fillClassName}`,
				style: { clipPath: REST },
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-slide": "copy",
					className: `${centered} top-1 ${s.copy}`,
					children: text
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1153,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1152,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-slide": "thumb",
				className: `absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${fill ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"} [[data-glass-moving][data-state=idle][data-glass-tone=dark]:not([data-glass-traveling])_&]:text-white [&_svg]:shrink-0 ${s.thumb}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "disc",
						className: `absolute inset-0 rounded-full ${SHAPED} bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1166,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "mark",
						className: `relative flex ${mirror ? MARK_GLOW : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-glass-slide": "glyph",
							className: "flex",
							children: icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
								...svg,
								strokeWidth: "2.25",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									"data-glass-slide": "ink",
									d: markPath(0)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1174,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1173,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1171,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1170,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "spinner",
						className: stacked,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Spinner, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1180,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1179,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-slide": "check",
						className: `${stacked} text-[color:var(--glass-slide-ink)]`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
							...svg,
							strokeWidth: icon ? 2.5 : 2.25,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: markPath(1) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1184,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1183,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1182,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1161,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only",
				children: statusText || (failed ? errorLabel ?? "" : "")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1188,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1094,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSlideToConfirm as t };
