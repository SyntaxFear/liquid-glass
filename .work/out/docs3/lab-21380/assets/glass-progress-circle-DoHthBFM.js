import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { g as Glyph, ht as noWider, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { i as ProgressValue, n as ProgressLabel, t as Progress } from "./progress-Jd5oKXI5.js";
//#region src/components/liquid-glass/glass-progress-circle.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-progress-circle.tsx";
/** Each size in px: across, how thick a single ring is, one of several, the gap between those, and the check. */
var SIZES = {
	xs: {
		box: 20,
		ring: 3,
		many: 2,
		gap: 1,
		check: 11,
		text: "text-xs"
	},
	sm: {
		box: 32,
		ring: 4,
		many: 3,
		gap: 1,
		check: 16,
		text: "text-[13px]"
	},
	md: {
		box: 48,
		ring: 4,
		many: 3,
		gap: 1,
		check: 20,
		text: "text-xs"
	},
	lg: {
		box: 96,
		ring: 8,
		many: 6,
		gap: 2,
		check: 36,
		text: "text-xl"
	}
};
var MARGIN = {
	x: 40,
	top: 50,
	bottom: 150
};
/** Progress' spring, and the same as a CSS timing function over 0.7 s. */
var FILL = {
	omega: 9,
	zeta: .85
};
var FILL_CSS = "linear(0,0.041,0.139,0.261,0.389,0.511,0.619,0.712,0.788,0.849,0.896,0.931,0.957,0.976,0.988,0.997,1.002,1.005,1.006,1.006,1)";
/** The running stretch: its share of the ring, and the seconds it takes for one turn. */
var RUN = {
	length: .4,
	seconds: 1.4
};
var COLOURS = [
	"#3291FF",
	"#34c759",
	"#ff8d28",
	"#ff383c"
];
/** How much of a circle this length is. */
var share = (length, radius) => length / (2 * Math.PI * Math.max(radius, 1));
/** How far a ring has come, from 0 to 1. */
var shareOf = ({ value, max }) => saturate(value / max) || 0;
/** From one piece of the ring to the next, middle line to middle line, in shares of a turn: their round ends, and what is seen between those. */
var apart = (thick, radius) => share(thick + Math.max(2, thick * .5), radius);
/** The middle line of each piece of the ring, in shares of a turn from the top. Its ends are round and go past it by half the ring's thickness. */
function piecesOf(segments, thick, radius) {
	if (segments === 1) return [[0, 1]];
	const pad = apart(thick, radius) / 2;
	return Array.from({ length: segments }, (_, i) => [i / segments + pad, (i + 1) / segments - pad]);
}
/** Where a whole ring is drawn to: its round ends would meet before it is full, so they keep a gap between them until it is. */
var upTo = ({ part, radius }, thick, segments) => part >= 1 || segments > 1 ? part : Math.min(part, 1 - share(thick * 1.5, radius));
/** The rings in plain SVG: small ones, `tube={false}`, and all of them without WebGL2. */
function Plain({ box, thick, rings, segments, running }) {
	const id = (0, import_react.useId)();
	const point = (at, r) => `${(Math.sin(at * 2 * Math.PI) * r).toFixed(3)} ${(-Math.cos(at * 2 * Math.PI) * r).toFixed(3)}`;
	const way = (from, to, r) => `M${point(from, r)}A${r} ${r} 0 0 1 ${point((from + to) / 2, r)}A${r} ${r} 0 0 1 ${point(to, r)}`;
	const svg = {
		"aria-hidden": true,
		viewBox: `${-box / 2} ${-box / 2} ${box} ${box}`,
		fill: "none",
		strokeWidth: thick,
		strokeLinecap: "round",
		className: "pointer-events-none absolute inset-0 size-full"
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		...svg,
		children: rings.map((ring, i) => {
			const pieces = piecesOf(segments, thick, ring.radius);
			const part = running ? 0 : saturate(upTo(ring, thick, segments));
			const last = Math.max(Math.ceil(part * segments - .001) - 1, 0);
			const full = saturate(part * segments - last);
			const [start, stop] = [pieces[0][0], pieces[segments - 1][1]];
			const end = part * segments > .001 ? (pieces[last][0] + (pieces[last][1] - pieces[last][0]) * full - start) / (stop - start) : 0;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", { children: [
				pieces.map(([from, to], n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
					d: way(from, to, ring.radius),
					className: "stroke-[#c6c5c9] dark:stroke-[#34353b]"
				}, n, false, {
					fileName: _jsxFileName,
					lineNumber: 144,
					columnNumber: 17
				}, this)),
				segments > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("mask", {
					id: `${id}-${i}`,
					maskUnits: "userSpaceOnUse",
					x: -box / 2,
					y: -box / 2,
					width: box,
					height: box,
					children: pieces.map(([from, to], n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
						d: way(from, to, ring.radius),
						stroke: "#fff"
					}, n, false, {
						fileName: _jsxFileName,
						lineNumber: 149,
						columnNumber: 21
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 147,
					columnNumber: 17
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
					d: way(start, stop, ring.radius),
					mask: segments > 1 ? `url(#${id}-${i})` : void 0,
					pathLength: 1,
					strokeDasharray: "2 2",
					stroke: ring.color ?? glassTokens.light.accent,
					className: "motion-reduce:transition-none!",
					style: {
						strokeDashoffset: 2 - end,
						opacity: end > 0 ? 1 : 0,
						transition: `stroke-dashoffset .7s ${FILL_CSS}, opacity 0s ${end > 0 || running ? 0 : .4}s`
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 154,
					columnNumber: 15
				}, this)
			] }, i, true, {
				fileName: _jsxFileName,
				lineNumber: 142,
				columnNumber: 13
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 132,
		columnNumber: 7
	}, this), running && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		...svg,
		"data-glass-spin": "",
		className: `${svg.className} [animation-duration:1.4s]! transition-opacity duration-150 starting:opacity-0`,
		children: rings.map((ring, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			d: way(0, RUN.length, ring.radius),
			stroke: ring.color ?? glassTokens.light.accent
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 170,
			columnNumber: 13
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 168,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 131,
		columnNumber: 5
	}, this);
}
/** The rings under their tube. One pane of glass however many there are: a disc with a hole in it. */
function Tube(props) {
	const { box, thick, hole, rings, segments, running } = props;
	const unit = thick / 32;
	const goal = rings.map((ring) => upTo(ring, thick, segments));
	const sim = (0, import_react.useRef)({
		fills: goal.map((x) => ({
			x,
			v: 0
		})),
		at: {
			x: 0,
			v: 0
		}
	});
	const canvas = {
		width: box + MARGIN.x * 2 * unit,
		height: box + (MARGIN.top + MARGIN.bottom) * unit
	};
	const { canvasRef, failed } = useGlassCanvas({
		...canvas,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			if (reduced) {
				s.at = {
					x: running ? .5 - RUN.length / 2 : 0,
					v: 0
				};
				s.fills = goal.map((x) => ({
					x: running ? RUN.length : x,
					v: 0
				}));
				return false;
			}
			let moving = running;
			goal.forEach((x, i) => {
				moving = stepSpring(s.fills[i] ??= {
					x: 0,
					v: 0
				}, running ? RUN.length : x, FILL.omega, FILL.zeta, dt) || moving;
			});
			if (running) s.at = {
				x: (s.at.x + dt / RUN.seconds) % 1,
				v: 1 / RUN.seconds
			};
			else if (s.at.x) {
				moving = true;
				if (!stepSpring(s.at, 1, FILL.omega, 1, dt)) s.at = {
					x: 0,
					v: 0
				};
			}
			return moving;
		},
		draw(bg, _fg, tokens) {
			const s = sim.current;
			const x = MARGIN.x * unit + box / 2;
			const y = MARGIN.top * unit + box / 2;
			bg.lineWidth = thick;
			bg.lineCap = "round";
			const arc = (radius, from, to, colour) => {
				bg.beginPath();
				bg.arc(x, y, radius, (from - .25) * 2 * Math.PI, (to - .25) * 2 * Math.PI);
				bg.strokeStyle = colour;
				bg.stroke();
			};
			rings.forEach(({ radius, color = tokens.accent }, i) => {
				const pieces = piecesOf(segments, thick, radius);
				const fill = s.fills[i]?.x ?? 0;
				for (const [from, to] of pieces) arc(radius, from, to, tokens.track);
				if (running || s.at.x) {
					bg.globalCompositeOperation = "source-atop";
					arc(radius, s.at.x, s.at.x + saturate(fill), color);
					bg.globalCompositeOperation = "source-over";
				} else pieces.forEach(([from, to], n) => {
					const full = saturate(fill * pieces.length - n);
					if (full > .001) arc(radius, from, from + (to - from) * full, color);
				});
			});
			const outer = box / 2 / unit;
			return {
				...pressedLens(0, {
					w: 68,
					h: 68
				}, {
					w: 68,
					h: 68
				}, 0),
				hx: outer,
				hy: outer,
				radius: outer,
				hole: hole / unit,
				x: x / unit,
				y: y / unit,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
		ref: canvasRef,
		"aria-hidden": "true",
		className: "pointer-events-none absolute max-w-none",
		style: {
			left: -MARGIN.x * unit,
			top: -MARGIN.top * unit,
			...canvas,
			visibility: failed ? "hidden" : void 0
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 244,
		columnNumber: 7
	}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plain, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 245,
		columnNumber: 18
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 243,
		columnNumber: 5
	}, this);
}
function GlassProgressCircle({ value: come = 0, max: most = 100, indeterminate = false, rings, segments = 1, size = "md", label, children, showValue = true, format, locale: ownLocale, celebrate = false, color, tube = true, className = "", "aria-labelledby": labelledBy, ...rest }) {
	const locale = usePageLocale(ownLocale);
	const id = (0, import_react.useId)();
	const s = SIZES[size];
	const small = size === "xs" || size === "sm";
	const glass = tube && !small;
	const known = (come, most = 100) => most > 0 ? {
		value: come,
		max: most
	} : {
		value: 0,
		max: 100
	};
	const { value, max } = known(come, most);
	const all = rings?.map((ring) => ({
		...ring,
		...known(ring.value, ring.max)
	})) ?? [{
		value,
		max,
		color
	}];
	const thick = all.length > 1 ? s.many : s.ring;
	const room = glass ? 18 * thick / 32 : 0;
	const hole = Math.max(0, s.box / 2 - 2 * room - all.length * thick - (all.length - 1) * s.gap);
	const dials = all.map((ring, i) => ({
		radius: Math.max(thick / 2, s.box / 2 - room - thick / 2 - i * (thick + s.gap)),
		part: shareOf(ring),
		color: ring.color ?? (rings && COLOURS[i % COLOURS.length])
	}));
	const pieces = Math.max(1, Math.floor(segments) || 1);
	const dial = {
		box: s.box,
		thick,
		hole,
		segments: dials.every(({ radius }) => apart(thick, radius) < 1 / pieces) ? pieces : 1,
		running: indeterminate,
		rings: dials
	};
	const done = celebrate && !indeterminate && all.length > 0 && dials.every((ring) => ring.part >= 1);
	const closed = (0, import_react.useRef)(done);
	(0, import_react.useEffect)(() => {
		if (!done) closed.current = false;
	}, [done]);
	const long = size === "md" ? "text-[10px] tracking-tighter" : "";
	const face = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "relative block shrink-0",
		style: {
			width: s.box,
			height: s.box
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 304,
				columnNumber: 7
			}, this),
			glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tube, { ...dial }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 305,
				columnNumber: 16
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plain, { ...dial }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 305,
				columnNumber: 37
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute grid place-content-center place-items-center [&>*]:col-start-1 [&>*]:row-start-1 ${INK}`,
				style: { inset: s.box / 2 - hole },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `leading-none font-semibold transition-opacity duration-150 ${s.text} ${done ? "opacity-0" : ""}`,
					children: children ?? (showValue && !small && !rings && !indeterminate && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProgressValue, {
						"aria-hidden": true,
						children: ({ text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
							value,
							text,
							follow: true,
							className: `block ${text.length > 3 ? long : ""}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 310,
							columnNumber: 57
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 310,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 307,
					columnNumber: 9
				}, this), done && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-draw": closed.current ? void 0 : "",
					className: "[animation-delay:.3s]!",
					style: { width: Math.min(s.check, hole * 1.6) },
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "check",
						strokeWidth: small ? 3 : 2.4,
						className: "size-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 315,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 314,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 306,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 5
	}, this);
	const root = `inline-flex ${noWider(className)} shrink-0 ${small ? "items-center gap-2" : "flex-col items-center gap-2"} ${className}`;
	const words = `text-[13px] leading-5 font-medium ${small ? "min-w-0" : "max-w-full text-center text-pretty"} wrap-anywhere ${INK}`;
	if (rings) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "group",
		"aria-labelledby": labelledBy ?? (label ? `${id}-label` : void 0),
		className: root,
		...rest,
		children: [
			face,
			label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id: `${id}-label`,
				className: words,
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 328,
				columnNumber: 11
			}, this),
			rings.map(({ label }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress, {
				value: indeterminate ? null : all[i].value,
				max: all[i].max,
				format,
				locale,
				"aria-label": label,
				className: "sr-only"
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 333,
				columnNumber: 11
			}, this))
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 325,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress, {
		value: indeterminate ? null : value,
		max,
		format,
		locale,
		"aria-labelledby": labelledBy,
		className: root,
		...rest,
		children: [face, label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProgressLabel, {
			className: words,
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 340,
			columnNumber: 17
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 338,
		columnNumber: 5
	}, this);
}
//#endregion
export { MARGIN as a, GlassProgressCircle as i, FILL as n, apart as o, FILL_CSS as r, share as s, COLOURS as t };
