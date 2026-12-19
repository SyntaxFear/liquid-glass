import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { a as FieldLabel, t as Field } from "./field-uSuf9HCA.js";
import { a as scrubTo } from "./steps-DfgwMQZX.js";
import { n as roundRect, r as scaleOptics, t as drawTrack } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { K as TRACED, ft as keepsTap } from "./glass-parts-DyUxHPok.js";
import { a as useSyncedState, n as tellForm, r as useElementSize } from "./shared-DukVHxrL.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { n as SliderThumb, r as SliderTrack, t as Slider } from "./slider-DpTLkOYf.js";
//#region src/components/liquid-glass/controls/Icon.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/Icon.tsx";
var iconShapes = {
	sun: {
		circles: [[
			12,
			12,
			4
		]],
		paths: ["M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"]
	},
	moon: { paths: ["M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"] },
	plus: { paths: ["M12 5v14M5 12h14"] },
	minus: { paths: ["M5 12h14"] },
	check: { paths: ["m5 12.5 4.5 4.5L19 7.5"] },
	close: { paths: ["M6 6l12 12M18 6 6 18"] },
	search: {
		circles: [[
			11,
			11,
			6.5
		]],
		paths: ["m16 16 4.5 4.5"]
	},
	"arrow-right": { paths: ["M4.5 12h15M13.5 6l6 6-6 6"] },
	"chevron-down": { paths: ["m6 9 6 6 6-6"] },
	settings: {
		circles: [[
			12,
			12,
			3
		]],
		paths: ["M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"]
	},
	bell: { paths: ["M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z", "M13.7 20.5a2 2 0 0 1-3.4 0"] },
	volume: { paths: ["M11 5 6 9H2.5v6H6l5 4V5Z", "M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"] },
	sparkle: { paths: ["M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"] }
};
function Icon({ name = "sparkle", size = 15, strokeWidth = 2, className }) {
	const shape = iconShapes[name];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		className,
		children: [shape.circles?.map(([cx, cy, r]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			cx,
			cy,
			r
		}, `${cx}-${cy}-${r}`, false, {
			fileName: _jsxFileName$1,
			lineNumber: 68,
			columnNumber: 44
		}, this)), shape.paths.map((d) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d }, d, false, {
			fileName: _jsxFileName$1,
			lineNumber: 70,
			columnNumber: 9
		}, this))]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 56,
		columnNumber: 5
	}, this);
}
//#endregion
//#region src/components/liquid-glass/controls/RangeSlider.tsx
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/RangeSlider.tsx";
var TRACK = 32;
var LENS = {
	w: 245,
	h: 120
};
var REST = {
	w: 132,
	h: 68
};
var PRESS_LEAD = 22;
/** The smallest `lensScale`: a held lens as tall as the thumb at rest. Above 1 it would leave the canvas. */
var MIN_LENS = REST.h / LENS.h;
var MARGIN = {
	x: 80,
	top: 80,
	bottom: 220
};
var trackHeights = {
	sm: 8,
	md: 12,
	lg: 18,
	xl: 26
};
function RangeSlider({ value: given, onChange, min = 0, max = 100, step = 1, label = null, ariaLabel, name, disabled = false, theme, color, trackColor, buffered, format, locale: ownLocale, size = "md", startIcon = "none", endIcon = "none", showValue = true, restFrost = 1, lensScale = 1, refraction = 37, dispersion = .12, rimIntensity = .55, magnification = 0, motionStretch = 3, motionSmoothing = 30, pressSpeed = PRESS.omega, pressBounce = 1 - PRESS.zeta }) {
	const value = given === void 0 ? 50 : given;
	const root = (0, import_react.useRef)(null);
	const locale = usePageLocale(ownLocale);
	const [current, setCurrent] = useSyncedState(Number.isNaN(value) ? min : value, onChange, root, given !== void 0);
	const [areaRef, { width: areaW }] = useElementSize();
	const unit = trackHeights[size] / TRACK;
	const length = Math.max(areaW / unit, 1);
	const areaH = REST.h * unit + 8;
	const partOf = (at) => max > min ? saturate((at - min) / (max - min)) || 0 : 0;
	const fraction = partOf(current);
	const sim = (0, import_react.useRef)({
		value: {
			x: fraction,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		stretch: 0,
		pressed: false
	});
	const drag = (0, import_react.useRef)(null);
	const own = (0, import_react.useRef)({
		set: false,
		told: false
	});
	const hidden = () => areaRef.current?.parentElement?.querySelector("[data-slot=\"slider-input\"]") ?? areaRef.current;
	(0, import_react.useEffect)(() => {
		if (!own.current.set) return;
		own.current = {
			set: false,
			told: true
		};
		tellForm(hidden(), "input");
	});
	const scale = Math.min(1, Math.max(MIN_LENS, lensScale)) || 1;
	const full = {
		...sliderOptics,
		refraction,
		dispersion,
		rimIntensity,
		magnification
	};
	const optics = scale === 1 ? full : scaleOptics(full, scale);
	const held = scale === 1 ? LENS : {
		w: LENS.w * scale,
		h: LENS.h * scale
	};
	const glassCenter = () => {
		const s = sim.current;
		const lens = pressedLens(s.press.x, REST, held, restFrost, optics);
		const pc = saturate(s.press.x);
		const inset = lens.hx * (1 - .44 * pc);
		if (failed) return {
			lens,
			x: Math.min(length - REST.w / 2, Math.max(REST.w / 2, fraction * length))
		};
		return {
			lens,
			x: Math.min(length - inset, Math.max(inset, s.value.x * length - PRESS_LEAD * scale * pc))
		};
	};
	const { canvasRef, failed } = useGlassCanvas({
		width: areaW + MARGIN.x * 2 * unit,
		height: (MARGIN.top + MARGIN.bottom) * unit,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			const pressTarget = s.pressed ? 1 : 0;
			if (reduced) {
				s.value = {
					x: fraction,
					v: 0
				};
				s.press = {
					x: pressTarget,
					v: 0
				};
				s.stretch = 0;
				return false;
			}
			const moving = stepSpring(s.value, fraction, Math.max(motionSmoothing, .01), 1, dt);
			const speed = s.value.v * length;
			const stretch = Math.max(-.04, Math.min(.04, speed * 3e-5 * motionStretch));
			s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18);
			const zeta = Math.min(1, Math.max(.05, 1 - pressBounce));
			const pressing = stepSpring(s.press, pressTarget, Math.max(pressSpeed, .01), zeta, dt);
			return moving || pressing || Math.abs(s.stretch) > 1e-4;
		},
		draw(bg, _fg, tokens) {
			const s = sim.current;
			const track = {
				x: MARGIN.x * unit,
				y: MARGIN.top * unit,
				length: areaW,
				height: TRACK * unit,
				track: trackColor ?? tokens.track
			};
			if (buffered !== void 0) {
				roundRect(bg, track.x, track.y - track.height / 2, partOf(buffered) * areaW, track.height, track.height / 2);
				bg.fillStyle = track.track;
				bg.fill();
			}
			drawTrack(bg, {
				...track,
				fillEnd: (MARGIN.x + s.value.x * length) * unit,
				accent: color ?? tokens.accent
			});
			const { lens, x } = glassCenter();
			return {
				...lens,
				x: MARGIN.x + x,
				y: MARGIN.top,
				stretchX: 1 + Math.abs(s.stretch),
				stretchY: 1 - Math.abs(s.stretch) * .45,
				shiftX: s.stretch * -60,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	});
	const setOwn = (next) => {
		if (next !== current) own.current.set = true;
		setCurrent(next);
	};
	const setFraction = (f) => {
		const raw = min + saturate(f) * (max - min);
		setOwn(scrubTo(raw, {
			min,
			max,
			step
		}).value);
	};
	(0, import_react.useEffect)(() => keepsTap(areaRef.current), [areaRef]);
	const localX = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left;
	const onPointerDown = (e) => {
		if (e.currentTarget.hasAttribute("data-disabled") || e.button !== 0 || drag.current) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		sim.current.pressed = true;
		const x = localX(e);
		const { lens, x: gx } = glassCenter();
		let start = fraction;
		if (Math.abs(x / unit - gx) > lens.hx + 8) {
			start = x / areaW;
			setFraction(start);
		}
		drag.current = {
			id: e.pointerId,
			startX: x,
			startFraction: start,
			before: current
		};
		e.preventDefault();
	};
	const onPointerMove = (e) => {
		const d = drag.current;
		if (!d || e.pointerId !== d.id || e.currentTarget.hasAttribute("data-disabled")) return;
		const dx = localX(e) - d.startX;
		setFraction(d.startFraction + dx / areaW);
	};
	const onPointerUp = (e) => {
		const d = drag.current;
		if (d && e.pointerId !== d.id) return;
		if (d && e.type === "pointercancel") setOwn(d.before);
		if (own.current.told) tellForm(hidden(), "change");
		own.current.told = false;
		if (d && e.type === "pointerup") {
			e.currentTarget.dataset.byHand = "";
			e.currentTarget.querySelector("input")?.focus({ preventScroll: true });
		}
		drag.current = null;
		sim.current.pressed = false;
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(label === null ? "div" : Field, {
		"data-theme": theme,
		className: `flex w-full max-w-md flex-col gap-2 ${label === null ? "group-data-[orientation=horizontal]/field:w-48" : ""}`,
		children: [(label || showValue) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `flex items-center justify-between gap-2 px-1 text-[13px] font-medium ${label === null ? "group-data-[orientation=vertical]/field:-mt-7" : ""}`,
			children: [label !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
				className: `text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit! ${disabled ? "opacity-40" : "group-data-[disabled]/field:opacity-40 in-[fieldset:disabled]:opacity-40"}`,
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 253,
				columnNumber: 30
			}, this), showValue && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
				value: current,
				locales: locale,
				format: { maximumFractionDigits: 20 },
				follow: true,
				className: `ms-auto ${disabled ? "opacity-40" : "group-data-[disabled]/field:opacity-40 in-[fieldset:disabled]:opacity-40"} in-data-[glass-tone]:text-current/70! text-neutral-600 dark:text-neutral-400`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 254,
				columnNumber: 25
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 252,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
			ref: root,
			dir: "ltr",
			value: current,
			onValueChange: (next) => setCurrent(next),
			min,
			max,
			step,
			largeStep: (max - min) / 10,
			name,
			format,
			locale,
			disabled,
			className: "flex items-center gap-4 text-neutral-500 data-[disabled]:opacity-40",
			children: [
				startIcon !== "none" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
					name: startIcon,
					size: Math.max(14, trackHeights[size] + 4),
					className: "relative z-10"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 272,
					columnNumber: 34
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderTrack, {
					ref: areaRef,
					"data-drawer-no-drag": "",
					"data-carousel-no-drag": "",
					onPointerDown,
					onPointerMove,
					onPointerUp,
					onPointerCancel: onPointerUp,
					onKeyDown: (e) => delete e.currentTarget.dataset.byHand,
					onBlur: (e) => delete e.currentTarget.dataset.byHand,
					className: "relative flex-1 cursor-grab data-[disabled]:cursor-not-allowed touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-4 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]",
					style: { height: areaH },
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
							ref: canvasRef,
							"aria-hidden": "true",
							className: "pointer-events-none absolute",
							style: {
								left: -MARGIN.x * unit,
								top: areaH / 2 - MARGIN.top * unit,
								width: areaW + MARGIN.x * 2 * unit,
								height: (MARGIN.top + MARGIN.bottom) * unit,
								visibility: failed ? "hidden" : void 0
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 286,
							columnNumber: 11
						}, this),
						failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute inset-0",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`,
								style: {
									height: TRACK * unit,
									background: trackColor
								},
								children: [buffered !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "absolute inset-y-0 left-0 rounded-full",
									style: {
										width: `${partOf(buffered) * 100}%`,
										background: trackColor
									}
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 302,
									columnNumber: 44
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `absolute inset-y-0 left-0 rounded-full forced-colors:bg-[Highlight]! [print-color-adjust:exact]`,
									style: {
										width: `${fraction * 100}%`,
										background: color ?? glassTokens.light.accent
									}
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 303,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 301,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 bg-white",
								style: {
									left: `clamp(${REST.w * unit / 2}px, ${fraction * 100}%, calc(100% - ${REST.w * unit / 2}px))`,
									width: REST.w * unit,
									height: REST.h * unit
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 305,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 300,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
							"aria-label": ariaLabel,
							className: "pointer-events-none size-px"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 312,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 273,
					columnNumber: 9
				}, this),
				endIcon !== "none" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
					name: endIcon,
					size: Math.max(14, trackHeights[size] + 4),
					className: "relative z-10"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 314,
					columnNumber: 32
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 257,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 249,
		columnNumber: 5
	}, this);
}
//#endregion
export { RangeSlider as t };
