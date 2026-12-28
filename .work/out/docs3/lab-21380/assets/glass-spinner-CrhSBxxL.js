import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, S as rgbCss, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { ht as noWider } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-spinner.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-spinner.tsx";
var sizes = {
	xs: {
		strokes: 12,
		ring: 32
	},
	sm: {
		strokes: 16,
		ring: 48
	},
	md: {
		strokes: 20,
		ring: 64
	},
	lg: {
		strokes: 24,
		ring: 80
	},
	xl: {
		strokes: 32,
		ring: 96
	}
};
/** The strokes from the first one back, each fainter than the one it follows. */
var FADE = [
	1,
	.86,
	.72,
	.58,
	.46,
	.36,
	.28,
	.22
];
var DROP = {
	/** The droplet's radius and the ring's width, as shares of the ring's size. */
	radius: .14,
	ring: .06,
	/** One turn (seconds). It runs 1 + `sway` times its mean speed at the bottom and 1 − `sway` at the top. */
	turn: 1.6,
	sway: .55,
	/** Its tail: where it was a moment ago, `lag` of a turn between one and the next, each this share of its radius, melted together by `soft` of it. */
	tail: [
		.88,
		.74,
		.58,
		.42
	],
	lag: .028,
	soft: .5,
	/** Room around the ring for the shadow (px). */
	room: 14
};
/** The open lens of Tabs, on glass this small: how many of the engine's units tall it is, and its optics at that size. */
var LENS = {
	units: 108,
	optics: .9
};
/** Where on the ring it is, as an angle, `t` turns in. */
var angleAt = (t) => 2 * Math.PI * t - DROP.sway * Math.sin(2 * Math.PI * t) - Math.PI / 2;
function Drop({ size }) {
	const canvasRef = (0, import_react.useRef)(null);
	const [drawn, setDrawn] = (0, import_react.useState)(false);
	const r = size * DROP.radius;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const host = canvas?.parentElement;
		const ctx = canvas?.getContext("2d");
		const engine = getGlassEngine();
		if (!canvas || !host || !ctx || !engine) return;
		let t = 0;
		let surface = [
			1,
			1,
			1
		];
		/** The size of the picture of what lies under it that the engine has, and its place on the page; '' for none that is still right. */
		let pictured = "";
		let place = "";
		const path = size / 2 - r;
		const width = size + 2 * DROP.room;
		const view = {
			canvas,
			ctx,
			dirty: true,
			visible: false,
			step: (dt, still) => {
				if (still || !view.visible) return false;
				t = (t + dt / DROP.turn) % 1;
				return true;
			},
			lens: (refresh) => {
				if (refresh) {
					const s = engine.resolveColor(surfaceColorOf(host.parentElement, host));
					surface = [
						s[0],
						s[1],
						s[2]
					];
					pictured = "";
				}
				const dark = .2126 * surface[0] + .7152 * surface[1] + .0722 * surface[2] < .5;
				const at = (turns) => ({
					x: Math.cos(angleAt(turns)) * path,
					y: Math.sin(angleAt(turns)) * path
				});
				const head = at(t);
				const box = host.getBoundingClientRect();
				return {
					left: -DROP.room,
					top: -DROP.room,
					width,
					height: width,
					unit: 2 * r / LENS.units,
					cx: width / 2 + head.x,
					cy: width / 2 + head.y,
					hx: r,
					hy: r,
					radius: 999,
					bodyX: 0,
					droplets: DROP.tail.map((share, i) => {
						const was = at(t - (i + 1) * DROP.lag);
						return {
							x: was.x - head.x,
							y: was.y - head.y,
							r: r * share,
							k: r * DROP.soft
						};
					}),
					bevel: 62 * LENS.optics,
					shadow: .12,
					shadowSoftness: 34 * LENS.optics,
					shadowOffset: 22 * LENS.optics,
					strength: 1,
					color: dark ? [
						1,
						1,
						1
					] : surface,
					surface,
					tune: dark ? {
						rim: 1.8,
						rimWidth: 1.2
					} : void 0,
					edgeClear: 0,
					cursorLight: true,
					pointerLight: false,
					refraction: {
						paint: (back) => {
							const was = place;
							place = `${Math.round(box.left + scrollX)}:${Math.round(box.top + scrollY)}`;
							const key = `${back.canvas.width}:${back.canvas.height}:${place}`;
							if (pictured === key || pictured && was !== place) return false;
							pictured = key;
							const from = {
								left: box.left - DROP.room,
								top: box.top - DROP.room
							};
							back.fillStyle = rgbCss(surface);
							back.fillRect(0, 0, width, width);
							drawDom(back, document.body, {
								origin: from,
								region: {
									...from,
									right: from.left + width,
									bottom: from.top + width
								},
								skip: (el) => el === canvas || el.hasAttribute("data-glass-skip") || el.hasAttribute("data-glass-fallback"),
								onStale: () => {
									view.dirty = true;
									engine.wake();
								}
							});
						},
						refract: 37 * LENS.optics,
						magnify: .12,
						dispersion: .12,
						blurCenter: .35,
						blurEdge: 2.2,
						frost: dark ? .16 : 0
					},
					screenX: box.left + size / 2 + head.x,
					screenY: box.top + size / 2 + head.y
				};
			},
			drawn: () => setDrawn(true),
			lost: () => setDrawn(false)
		};
		const seen = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			engine.wake();
		});
		seen.observe(host);
		engine.add(view);
		return () => {
			seen.disconnect();
			engine.remove(view);
			setDrawn(false);
		};
	}, [size, r]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "relative isolate block shrink-0",
		style: {
			width: size,
			height: size
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
				ref: canvasRef,
				className: "pointer-events-none absolute z-10 max-w-none motion-reduce:[animation:glass-breathe_1.6s_ease-in-out_infinite]",
				style: {
					width: 0,
					height: 0,
					maxWidth: "none"
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 193,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "absolute rounded-full border-current/15",
				style: {
					inset: r - size * DROP.ring / 2,
					borderWidth: size * DROP.ring
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 194,
				columnNumber: 7
			}, this),
			!drawn && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-fallback": "",
				"data-glass-spin": "",
				className: "absolute inset-0 [animation-duration:1.6s]!",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "absolute top-0 left-1/2 -translate-x-1/2 rounded-full border border-black/10 bg-white/70 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md dark:border-white/20 dark:bg-white/25",
					style: {
						width: 2 * r,
						height: 2 * r
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 198,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 197,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 5
	}, this);
}
/** Apple's eight strokes, drawn with the pen of the kit's icons. They step round rather than turn: the fade moves on, each stroke stays in its place. */
function Strokes({ size }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": true,
		"data-glass-spin": "",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2.25,
		strokeLinecap: "round",
		width: size,
		height: size,
		className: "shrink-0 transition-opacity duration-150 starting:opacity-0 motion-safe:[animation-timing-function:steps(8)]!",
		children: FADE.map((opacity, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			d: "M12 2.5v4.25",
			opacity,
			transform: `rotate(${-45 * i} 12 12)`
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 210,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 208,
		columnNumber: 5
	}, this);
}
/** On a GlassButton whose `onClick` may return a Promise: while that runs it keeps its strength, since it is the one at work and not one that is off. */
var AT_WORK = "group/work aria-busy:opacity-100!";
/** What such a button says: the spinner comes in the place of its words, which keep their room. (By CSS alone: the button knows by itself that a Promise is running.) */
function SpinnerOver({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "grid place-items-center gap-[inherit] *:col-start-1 *:row-start-1",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center gap-[inherit] transition-opacity duration-150 group-aria-busy/work:opacity-0",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 222,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
			size: "sm",
			label: "",
			className: "hidden! group-aria-busy/work:inline-flex!"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 223,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 221,
		columnNumber: 5
	}, this);
}
function GlassSpinner({ variant = "strokes", size = "md", label = "Loading", showLabel = false, delay = 0, className = "", style, ...rest }) {
	const [waiting, setWaiting] = (0, import_react.useState)(delay > 0);
	(0, import_react.useEffect)(() => {
		if (delay <= 0) return waiting ? setWaiting(false) : void 0;
		setWaiting(true);
		const timer = setTimeout(() => setWaiting(false), delay);
		return () => clearTimeout(timer);
	}, [delay]);
	const drop = variant === "drop";
	const px = drop ? sizes[size].ring : sizes[size].strokes;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: label ? "status" : void 0,
		"aria-hidden": label ? void 0 : true,
		className: `inline-flex ${noWider(className)} items-center justify-center align-middle ${drop ? "flex-col gap-3" : "gap-2"} ${className}`,
		style: {
			minWidth: px,
			minHeight: px,
			...style
		},
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 240,
			columnNumber: 7
		}, this), !waiting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [drop ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Drop, { size: px }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 243,
			columnNumber: 19
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Strokes, { size: px }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 243,
			columnNumber: 40
		}, this), label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: showLabel ? "min-w-0" : "sr-only",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 244,
			columnNumber: 21
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 242,
			columnNumber: 9
		}, this) : label && showLabel && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "shrink-0",
			style: {
				width: px,
				height: px
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 250,
			columnNumber: 13
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "invisible min-w-0",
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 251,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 249,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 239,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSpinner as n, SpinnerOver as r, AT_WORK as t };
