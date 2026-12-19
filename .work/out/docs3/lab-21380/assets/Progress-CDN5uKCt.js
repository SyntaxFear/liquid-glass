import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { t as drawTrack } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { K as TRACED } from "./glass-parts-DyUxHPok.js";
import { r as useElementSize } from "./shared-DukVHxrL.js";
import { a as GlassStyles } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { n as ProgressLabel, r as ProgressTrack, t as Progress$1 } from "./progress-Jd5oKXI5.js";
//#region src/components/liquid-glass/controls/Progress.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/controls/Progress.tsx";
var TRACK = 32;
var TUBE_H = 68;
var MARGIN = {
	x: 40,
	top: 50,
	bottom: 150
};
var trackHeights = {
	sm: 6,
	md: 10,
	lg: 16
};
/** The running stretch: its share of the track, and the seconds it takes to cross it. */
var RUN = {
	length: .4,
	seconds: 1.4
};
/** Where it is after `t` of its way, in shares of the track: from before the start to past the end. */
var stretchAt = (t) => {
	const end = (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) * (1 + RUN.length);
	return {
		start: end - RUN.length,
		end
	};
};
function Progress({ value = 0, max = 100, label = "", ariaLabel, theme, color, size = "md", showValue = true, locale: ownLocale, indeterminate = false, tube = true, fillBounce = .15 }) {
	const locale = usePageLocale(ownLocale);
	const fraction = max > 0 ? saturate(value / max) || 0 : 0;
	const T = trackHeights[size];
	const unit = T / TRACK;
	const [ref, { width: W }] = useElementSize();
	const areaH = (tube ? TUBE_H : TRACK) * unit;
	const sim = (0, import_react.useRef)({
		fill: {
			x: fraction,
			v: 0
		},
		run: 0
	});
	const canvasW = W + MARGIN.x * 2 * unit;
	const canvasH = (MARGIN.top + MARGIN.bottom) * unit;
	const { canvasRef, failed } = useGlassCanvas({
		width: canvasW,
		height: canvasH,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			if (reduced) {
				s.run = indeterminate ? .5 : 0;
				s.fill = {
					x: indeterminate ? 0 : fraction,
					v: 0
				};
				return false;
			}
			if (indeterminate) {
				s.fill = {
					x: 0,
					v: 0
				};
				s.run = (s.run + dt / RUN.seconds) % 1;
				return true;
			}
			if (s.run) {
				const { start, end } = stretchAt(s.run);
				if (start <= 0 && end <= fraction) {
					s.fill.x = Math.max(s.fill.x, end);
					s.run = 0;
				} else {
					s.run += dt / RUN.seconds;
					if (s.run >= 1) s.run = 0;
				}
			}
			return stepSpring(s.fill, fraction, 9, 1 - fillBounce, dt) || s.run > 0;
		},
		draw(bg, _fg, tokens) {
			const s = sim.current;
			const x0 = MARGIN.x * unit;
			const y = MARGIN.top * unit;
			const common = {
				y,
				height: T,
				track: tokens.track,
				accent: color ?? tokens.accent
			};
			drawTrack(bg, {
				...common,
				x: x0,
				length: W,
				fillEnd: x0 + saturate(s.fill.x) * W
			});
			if (s.run) {
				const length = W * RUN.length;
				const start = x0 + stretchAt(s.run).start * W;
				bg.save();
				bg.beginPath();
				bg.roundRect(x0, y - T / 2, W, T, T / 2);
				bg.clip();
				drawTrack(bg, {
					...common,
					x: start,
					length,
					fillEnd: start + length,
					track: "rgba(0,0,0,0)"
				});
				bg.restore();
			}
			const length = W / unit;
			return {
				...pressedLens(0, {
					w: length + 36,
					h: TUBE_H
				}, {
					w: length,
					h: TUBE_H
				}, 0, sliderOptics),
				x: MARGIN.x + length / 2,
				y: MARGIN.top,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				visible: tube
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress$1, {
		value: indeterminate ? null : fraction * 100,
		locale,
		"aria-label": label ? void 0 : ariaLabel,
		"data-theme": theme,
		className: "flex w-full max-w-md flex-col gap-2",
		children: [(label || showValue && !indeterminate) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center justify-between gap-2 px-1 text-[13px] font-medium",
			children: [label ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProgressLabel, {
				className: `min-w-0 wrap-anywhere text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 142,
				columnNumber: 20
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 142,
				columnNumber: 104
			}, this), showValue && !indeterminate && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `inline-flex text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
					value: fraction,
					locales: locale,
					format: {
						style: "percent",
						maximumFractionDigits: 0
					},
					follow: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 146,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 145,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 141,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProgressTrack, {
			ref,
			className: "relative w-full",
			style: { height: areaH },
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
					ref: canvasRef,
					"aria-hidden": "true",
					className: "pointer-events-none absolute",
					style: {
						left: -MARGIN.x * unit,
						top: areaH / 2 - MARGIN.top * unit,
						width: canvasW,
						height: canvasH,
						visibility: failed ? "hidden" : void 0
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 152,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 158,
					columnNumber: 9
				}, this),
				failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": "true",
					className: `absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`,
					style: { height: T },
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `absolute inset-y-0 rounded-full forced-colors:bg-[Highlight]! [print-color-adjust:exact] ${indeterminate ? "motion-safe:[animation:glass-breathe_1.6s_ease-in-out_infinite]" : "motion-safe:transition-[width] motion-safe:duration-[250ms] motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)]"}`,
						style: {
							left: indeterminate ? `${50 - RUN.length * 50}%` : 0,
							width: `${(indeterminate ? RUN.length : fraction) * 100}%`,
							background: color ?? glassTokens.light.accent
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 162,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 161,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 151,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
//#endregion
export { Progress as t };
