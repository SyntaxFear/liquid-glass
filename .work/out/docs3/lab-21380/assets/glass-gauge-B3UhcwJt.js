import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { m as require_jsx_runtime, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { t as bindPageLocale } from "./locale-yyy-qnH_.js";
import { t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as checkName } from "./name-check-24rybc2I.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { ht as noWider, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles } from "./glass-layer-Cyo_Ij7I.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { a as finite, c as gaugeAria, d as labelId, f as labelledBy, l as gaugeSettings, m as roundPercent, o as formatGaugeValue, p as percentBetween, s as gaugeApi, u as indicatorStyle } from "./progress-Jd5oKXI5.js";
import { a as MARGIN, n as FILL, o as apart, r as FILL_CSS, s as share, t as COLOURS } from "./glass-progress-circle-DoHthBFM.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/meter/meter.js
var percentOf = (state) => percentBetween(state.value, state.min, state.max);
function meterState(state) {
	return {
		value: state.value,
		percent: percentOf(state)
	};
}
function settings(options) {
	const shared = gaugeSettings(options);
	return {
		...shared,
		value: finite(options.value, shared.min)
	};
}
var meter = /* @__PURE__ */ definePrimitive({
	name: "meter",
	options: {
		min: "number",
		max: "number",
		format: "value",
		locale: "string",
		getValueLabel: "value",
		value: "number"
	},
	state: (options) => ({
		...settings(options),
		labels: 0,
		bound: false,
		pageLocale: null
	}),
	sync: settings,
	controlled: [],
	api: ({ store }) => gaugeApi(store),
	slots: (slot) => ({
		root: slot({
			role: "meter",
			state: meterState,
			attrs: (state, { id }) => ({
				...gaugeAria(state.value, state),
				"aria-labelledby": labelledBy(state, id),
				style: css({ "--meter-value": `${roundPercent(percentOf(state))}%` })
			}),
			bind: (el, { store, id }) => {
				bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
				checkName(el, "Meter", {
					component: "meter",
					id
				});
				return flagWhileBound(store, "bound");
			}
		}),
		track: slot({ state: meterState }),
		indicator: slot({
			state: meterState,
			attrs: (state) => ({ style: indicatorStyle(percentOf(state)) })
		}),
		label: slot({
			state: meterState,
			attrs: (_, { id }) => ({ id: labelId(id) }),
			bind: (_, { api }) => api.internal.label()
		}),
		value: slot({ state: (state) => ({
			...meterState(state),
			text: formatGaugeValue(state.value, state)
		}) })
	})
});
require_jsx_runtime();
var parts = createParts(meter, {
	root: "div",
	track: "div",
	indicator: "div",
	label: "span",
	value: "span"
});
var Meter = parts.Root;
parts.Track;
parts.Indicator;
var MeterLabel = parts.Label;
//#endregion
//#region src/components/liquid-glass/glass-gauge.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-gauge.tsx";
/** Each size in px: Knob's across, and a ring as thick for that as Progress Circle's. `text`: the figure where it has the room. */
var SIZES = {
	sm: {
		box: 68,
		ring: 6,
		text: 15
	},
	md: {
		box: 96,
		ring: 8,
		text: 20
	},
	lg: {
		box: 132,
		ring: 10,
		text: 30
	}
};
/** The figure's sizes, and how wide a character of it is at most (× its size), with a little air. */
var FIGURES = [
	[30, "text-3xl"],
	[24, "text-2xl"],
	[20, "text-xl"],
	[17, "text-[17px]"],
	[15, "text-[15px]"],
	[13, "text-[13px]"],
	[12, "text-xs"],
	[10, "text-[10px] tracking-tighter"]
];
var WIDE = .6;
/** How many figures wide it is: a point, a comma or a space is narrower. */
var figuresOf = (text) => [...text].reduce((sum, one) => sum + (/[.,'’°\s٬٫]/.test(one) ? .4 : 1), 0);
/** Knob's ring: three quarters of the way round and open at the bottom, in shares of a turn from the top. */
var START = .625;
var SWEEP = .75;
/** Knob's dot for a mark (× the ring), larger: here it is only looked at, and there is no click to feel it by. */
var DOT = .3;
/** …and not under this many px from its middle: on the thinnest ring it would be hard to find. */
var DOT_LEAST = 2.1;
/** How long the fill takes to its colour in another zone (s). */
var TINT = .15;
var TONES = {
	blue: COLOURS[0],
	green: COLOURS[1],
	orange: COLOURS[2],
	red: COLOURS[3]
};
/** The pieces of the ring: which share of the way each stands for, and its middle line in turns. Its ends are round and go past it. */
function piecesOf({ cuts, thick, radius }) {
	const pad = apart(thick, radius) / 2;
	const ends = [
		0,
		...cuts,
		1
	];
	return cuts.concat(1).map((to, i) => ({
		low: ends[i],
		high: to,
		from: START + ends[i] * SWEEP + (i ? pad : 0),
		to: START + to * SWEEP - (to < 1 ? pad : 0)
	}));
}
/** How much of a piece is filled. */
var filled = ({ low, high }, part) => saturate((part - low) / (high - low));
/** Where the fill ends, as a share of the whole way: always inside a piece, and never in the gap between two. */
function endOf(pieces, part) {
	const piece = pieces.filter((piece) => filled(piece, part) > .001).at(-1);
	return piece ? (piece.from + (piece.to - piece.from) * filled(piece, part) - START) / SWEEP : 0;
}
/** The ring in plain SVG. The fill is one length that runs behind the pieces: no piece shows colour before the one ahead of it is full. */
function Plain(props) {
	const { box, thick, radius, part, dot, color } = props;
	const id = (0, import_react.useId)();
	const pieces = piecesOf(props);
	const end = endOf(pieces, part);
	const point = (at) => `${(Math.sin(at * 2 * Math.PI) * radius).toFixed(3)} ${(-Math.cos(at * 2 * Math.PI) * radius).toFixed(3)}`;
	const way = (from, to) => `M${point(from)}A${radius} ${radius} 0 0 1 ${point((from + to) / 2)}A${radius} ${radius} 0 0 1 ${point(to)}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": "true",
		viewBox: `${-box / 2} ${-box / 2} ${box} ${box}`,
		fill: "none",
		strokeWidth: thick,
		strokeLinecap: "round",
		className: "pointer-events-none absolute inset-0 size-full",
		children: [
			pieces.map(({ from, to }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: way(from, to),
				className: "stroke-[#c6c5c9] dark:stroke-[#34353b]"
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 162,
				columnNumber: 9
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("mask", {
				id,
				maskUnits: "userSpaceOnUse",
				x: -box / 2,
				y: -box / 2,
				width: box,
				height: box,
				children: pieces.map(({ from, to }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
					d: way(from, to),
					stroke: "#fff"
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 166,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 164,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: way(START, 1.375),
				mask: `url(#${id})`,
				pathLength: 1,
				strokeDasharray: "2 2",
				stroke: color,
				className: "motion-reduce:transition-none!",
				style: {
					strokeDashoffset: 2 - end,
					opacity: end > 0 ? 1 : 0,
					transition: `stroke-dashoffset .7s ${FILL_CSS}, stroke ${TINT}s, opacity 0s ${end > 0 ? 0 : .4}s`
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 170,
				columnNumber: 7
			}, this),
			dot !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
				r: Math.max(DOT_LEAST, thick * DOT),
				cx: Math.sin((START + dot * SWEEP) * 2 * Math.PI) * radius,
				cy: -Math.cos((START + dot * SWEEP) * 2 * Math.PI) * radius,
				strokeWidth: 0,
				className: `transition-[fill] duration-150 motion-reduce:transition-none ${dot <= part + .001 ? "fill-white delay-200" : "fill-neutral-600 dark:fill-neutral-400"}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 180,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 160,
		columnNumber: 5
	}, this);
}
/** The ring under its tube: a disc of glass with a hole in it. */
function Tube(props) {
	const { box, thick, hole, radius, part, dot, color } = props;
	const unit = thick / 32;
	const fill = (0, import_react.useRef)({
		x: part,
		v: 0
	});
	const tints = (0, import_react.useRef)([{
		color,
		there: 1
	}]);
	const canvas = {
		width: box + MARGIN.x * 2 * unit,
		height: box + (MARGIN.top + MARGIN.bottom) * unit
	};
	const { canvasRef, failed } = useGlassCanvas({
		...canvas,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			if (reduced) {
				fill.current = {
					x: part,
					v: 0
				};
				tints.current = [{
					color,
					there: 1
				}];
				return false;
			}
			if (tints.current.at(-1)?.color !== color) tints.current.push({
				color,
				there: 0
			});
			for (const tint of tints.current) tint.there = saturate(tint.there + dt / TINT);
			tints.current = tints.current.slice(Math.max(0, tints.current.map(({ there }) => there === 1).lastIndexOf(true)));
			return stepSpring(fill.current, part, FILL.omega, FILL.zeta, dt) || tints.current.length > 1;
		},
		draw(bg, _fg, tokens) {
			const x = MARGIN.x * unit + box / 2;
			const y = MARGIN.top * unit + box / 2;
			bg.lineWidth = thick;
			bg.lineCap = "round";
			const arc = (from, to, colour) => {
				bg.beginPath();
				bg.arc(x, y, radius, (from - .25) * 2 * Math.PI, (to - .25) * 2 * Math.PI);
				bg.strokeStyle = colour;
				bg.stroke();
			};
			for (const piece of piecesOf(props)) {
				const full = filled(piece, fill.current.x);
				arc(piece.from, piece.to, tokens.track);
				if (full > .001) for (const { color, there } of tints.current) {
					bg.globalAlpha = there;
					arc(piece.from, piece.from + (piece.to - piece.from) * full, color);
					bg.globalAlpha = 1;
				}
			}
			if (dot !== null) {
				const at = (START + dot * SWEEP) * 2 * Math.PI;
				bg.beginPath();
				bg.arc(x + Math.sin(at) * radius, y - Math.cos(at) * radius, Math.max(DOT_LEAST, thick * DOT), 0, 2 * Math.PI);
				bg.fillStyle = dot <= fill.current.x + .001 ? "#ffffff" : tokens.textMuted;
				bg.fill();
			}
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
		lineNumber: 251,
		columnNumber: 7
	}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plain, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 252,
		columnNumber: 18
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 250,
		columnNumber: 5
	}, this);
}
/** Writes a value of the scale. As a percentage it is the way from one end to the other, as Meter and Progress say it. */
function useWords(format, locale, partOf) {
	const given = typeof format === "function" ? format : JSON.stringify(format ?? {});
	const written = (0, import_react.useMemo)(() => {
		if (typeof given === "function") return null;
		const options = {
			signDisplay: "negative",
			...JSON.parse(given)
		};
		return {
			share: options.style === "percent",
			long: new Intl.NumberFormat(locale, options),
			short: new Intl.NumberFormat(locale, {
				...options,
				notation: "compact",
				minimumFractionDigits: 0,
				maximumFractionDigits: 1
			})
		};
	}, [given, locale]);
	return (value, short = false) => {
		if (!written) return String(given(value));
		return written[short ? "short" : "long"].format(written.share ? partOf(value) : value);
	};
}
function GlassGauge({ value: reading, min = 0, max = 100, zones = [], target, targetLabel = "Target", size = "md", label, children, showValue = true, showRange = false, format, locale: ownLocale, emptyLabel = "No data", color, tube = true, className = "", ...rest }) {
	const locale = usePageLocale(ownLocale);
	const s = SIZES[size];
	const value = reading ?? NaN;
	const none = Number.isNaN(value);
	const partOf = (at) => max > min ? saturate((at - min) / (max - min)) || 0 : 0;
	const say = useWords(format, locale, partOf);
	const room = tube ? 18 * s.ring / 32 : 0;
	const radius = s.box / 2 - room - s.ring / 2;
	const hole = s.box / 2 - 2 * room - s.ring;
	const parts = zones.filter((zone) => zone.from === zone.from).sort((a, b) => a.from - b.from);
	const zone = none ? void 0 : parts.filter((zone) => value >= zone.from).at(-1);
	const least = (apart(s.ring, radius) + share(1, radius)) / SWEEP;
	const cuts = [];
	for (const { from } of parts) {
		const at = partOf(from);
		if (at - (cuts.at(-1) ?? 0) >= least && 1 - at >= least) cuts.push(at);
	}
	const aim = target !== void 0 && target >= min && target <= max && max > min ? target : null;
	const dial = {
		box: s.box,
		thick: s.ring,
		hole,
		radius,
		part: none ? 0 : partOf(value),
		dot: aim === null ? null : partOf(aim),
		cuts,
		color: zone?.color ?? (zone?.tone ? TONES[zone.tone] : color ?? glassTokens.light.accent)
	};
	const wide = (hole * 2 - 4) / WIDE;
	const long = none ? "–" : say(value);
	const text = figuresOf(long) * 12 > wide && !none ? say(value, true) : long;
	const figure = FIGURES.find(([px]) => px <= s.text && figuresOf(text) * px <= wide) ?? FIGURES[FIGURES.length - 1];
	const said = [
		none ? emptyLabel : long,
		zone?.label,
		aim !== null && `${targetLabel} ${say(aim)}`
	].filter(Boolean).join(", ");
	const ends = showRange && [say(min, true), say(max, true)];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Meter, {
		value: none ? min : value,
		min,
		max,
		getValueLabel: () => said,
		className: `inline-flex ${noWider(className)} shrink-0 flex-col items-center gap-2 ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative block shrink-0",
				style: {
					width: s.box,
					height: s.box
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 335,
						columnNumber: 9
					}, this),
					tube ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tube, { ...dial }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 336,
						columnNumber: 17
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plain, { ...dial }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 336,
						columnNumber: 38
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": children === void 0 ? true : void 0,
						dir: children === void 0 ? "ltr" : void 0,
						className: `absolute grid content-center justify-center-safe place-items-center overflow-hidden rounded-full leading-none font-semibold ${INK} ${figure[1]}`,
						style: { inset: s.box / 2 - hole },
						children: children ?? (showValue && (none ? long : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
							value,
							text,
							follow: true,
							className: "block"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 339,
							columnNumber: 53
						}, this)))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 338,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 334,
				columnNumber: 7
			}, this),
			ends && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				dir: "ltr",
				className: `flex justify-between gap-2 text-xs leading-4 whitespace-nowrap tabular-nums -mt-1 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				style: { minWidth: s.box },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: ends[0] }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 345,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: ends[1] }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 346,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 344,
				columnNumber: 9
			}, this),
			(label || parts.length > 0) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex max-w-full flex-col text-center text-[13px] leading-5 text-pretty wrap-anywhere",
				children: [label && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MeterLabel, {
					className: `font-medium text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
					children: label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 351,
					columnNumber: 21
				}, this), parts.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `min-h-5 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
					children: zone?.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 354,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 350,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 326,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassGauge as t };
