import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as glassTokens } from "./tokens-D9DN4iTY.js";
import { i as useGlassCap } from "./Checkbox-Dy3cCi1M.js";
import { n as roundRect } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { F as QUIET, G as TONE, K as TRACED, Q as fills, Vt as useValue, a as EASE, et as giveWay, y as INK } from "./glass-parts-DyUxHPok.js";
import { r as useElementSize } from "./shared-DukVHxrL.js";
import { l as followGlass, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { r as SpinnerOver, t as AT_WORK } from "./glass-spinner-CrhSBxxL.js";
//#region src/components/liquid-glass/glass-stepper.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-stepper.tsx";
/** `well`, `tube`: across, in px. `level`: beside a well, what puts the label's first line at its middle. */
var sizes = {
	sm: {
		well: 24,
		tube: 4,
		number: "text-xs",
		label: "text-[13px] leading-[18px]",
		description: "text-xs",
		level: "py-[3px]"
	},
	md: {
		well: 28,
		tube: 6,
		number: "text-[13px]",
		label: "text-sm leading-5",
		description: "text-[13px] leading-[18px]",
		level: "py-1"
	},
	lg: {
		well: 36,
		tube: 8,
		number: "text-[15px]",
		label: "text-[15px] leading-6",
		description: "text-sm leading-5",
		level: "py-1.5"
	}
};
/** From a well to the tube (px): clear of the cap, which is a little larger than its well, and of the tube's own glass. */
var GAP = 10;
/** The least a vertical tube is long (px), and with it the least a step is tall. */
var SHORTEST = 20;
var least = (size) => sizes[size].well + 20 + SHORTEST;
var ERROR = "#ff383c";
/** `PICKED`'s: white numbers of 13 px read on it, and the tube between two wells is the same. */
var BLUE = "#1e6ef4";
/** Going on, the next well lights this long (ms) after the tube before it began to fill: as the fill gets there. */
var REACH = 280;
/** Progress' design units: a 32-unit track in a tube of 68, and the room its glass and its shadow take around the track. */
var TRACK = 32;
var TUBE = 68;
var ROOM = {
	x: 40,
	top: 34,
	bottom: 134
};
/** Progress' spring. */
var FILL = {
	omega: 9,
	zeta: .85
};
var StepperContext = (0, import_react.createContext)(null);
var useStepper = () => {
	const stepper = (0, import_react.useContext)(StepperContext);
	if (!stepper) throw new Error("GlassStepper parts belong inside a <GlassStepper>.");
	return stepper;
};
/** The nearest step that can be gone to, on (1) or back (-1). */
function nextTo({ steps, index }, way) {
	let i = index + way;
	while (steps[i]?.disabled) i += way;
	return steps[i];
}
/** How far the fill has come. On, one step at a time as it runs along the tube; back, at once. */
function useReached(index) {
	const [reached, setReached] = (0, import_react.useState)(index);
	if (index < reached) setReached(index);
	(0, import_react.useLayoutEffect)(() => {
		if (index <= reached) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setReached(index);
		const timer = setTimeout(() => setReached(reached + 1), REACH);
		return () => clearTimeout(timer);
	}, [index, reached]);
	return reached;
}
/** The tube to the next step: Progress' track in its tube of glass, either way up. */
function Tube({ full, vertical, thickness, color, style }) {
	const [ref, box] = useElementSize();
	const unit = thickness / TRACK;
	const length = vertical ? box.height : box.width;
	const fill = (0, import_react.useRef)({
		x: full ? 1 : 0,
		v: 0
	});
	const { canvasRef, failed } = useGlassCanvas({
		width: box.width + 2 * ROOM.x * unit,
		height: box.height + (ROOM.top + ROOM.bottom) * unit,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			if (reduced) fill.current = {
				x: full ? 1 : 0,
				v: 0
			};
			return !reduced && stepSpring(fill.current, full ? 1 : 0, FILL.omega, FILL.zeta, dt);
		},
		draw(bg, _fg, tokens) {
			const x = ROOM.x * unit;
			const y = ROOM.top * unit;
			const track = (long, colour) => {
				roundRect(bg, x, y, vertical ? thickness : long, vertical ? long : thickness, thickness / 2);
				bg.fillStyle = colour;
				bg.fill();
			};
			track(length, tokens.track);
			const filled = saturate(fill.current.x);
			if (filled > 0) track(Math.max(thickness, filled * length), color ?? tokens.accent);
			const long = length / unit;
			const lens = pressedLens(0, {
				w: long + 36,
				h: TUBE
			}, {
				w: long,
				h: TUBE
			}, 0, sliderOptics);
			return {
				...lens,
				...vertical && {
					hx: lens.hy,
					hy: lens.hx
				},
				x: ROOM.x + box.width / unit / 2,
				y: ROOM.top + box.height / unit / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				visible: long > 1
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref,
		"aria-hidden": true,
		className: `pointer-events-none absolute ${vertical ? "" : "rtl:-scale-x-100"}`,
		style,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
			ref: canvasRef,
			className: "absolute max-w-none",
			style: {
				left: -ROOM.x * unit,
				top: -ROOM.top * unit,
				width: `calc(100% + ${2 * ROOM.x * unit}px)`,
				height: `calc(100% + ${(ROOM.top + ROOM.bottom) * unit}px)`,
				visibility: failed ? "hidden" : void 0
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 185,
			columnNumber: 7
		}, this), failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `absolute inset-0 overflow-hidden rounded-full bg-[#c6c5c9] dark:bg-[#34353b] ${TRACED}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute inset-0 rounded-full forced-colors:bg-[Highlight]! [print-color-adjust:exact] transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${vertical ? "origin-top" : "origin-left"}`,
				style: {
					transform: `scale${vertical ? "Y" : "X"}(${full ? 1 : 0})`,
					background: color ?? glassTokens.light.accent
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 193,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 192,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 183,
		columnNumber: 5
	}, this);
}
/** A step's well: its number, a check that draws itself once it is done, or a mark that says to look again. */
function Well({ number, lit, done, error, pressed, still }) {
	const { size, color } = useStepper();
	const { well, number: text } = sizes[size];
	const on = lit || error;
	const cap = useGlassCap({
		box: well,
		radius: 50,
		on,
		pressed,
		swell: 1.18,
		color: error ? ERROR : color ?? BLUE,
		drawMark: () => {},
		mark: null
	});
	const shown = "absolute inset-0 grid place-items-center transition-opacity duration-150";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		"data-disabled": still ? "" : void 0,
		className: `relative block shrink-0 rounded-full font-semibold transition-colors duration-150 group-focus-visible/step:outline-2 group-focus-visible/step:outline-offset-2 group-focus-visible/step:outline-[#3291FF] ${text} ${on ? "text-white [print-color-adjust:exact] forced-colors:forced-color-adjust-none forced-colors:text-[HighlightText]" : "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-inherit!"}`,
		style: {
			width: well,
			height: well
		},
		children: [
			cap,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `${shown} tabular-nums ${done || error ? "opacity-0" : ""}`,
				children: number
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `${shown} ${done && !error ? "" : "opacity-0"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 2.6,
					strokeLinecap: "round",
					strokeLinejoin: "round",
					className: "size-[58%]",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
						pathLength: 1,
						strokeDasharray: 1,
						strokeDashoffset: done ? 0 : 1,
						d: "m5 12.5 4.5 4.5L19 7.5",
						className: done ? "motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)]" : ""
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 222,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 220,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `${shown} ${error ? "" : "opacity-0"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 3,
					strokeLinecap: "round",
					className: "size-[58%]",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M12 5v8.5M12 18.5h.01" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 228,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 227,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 226,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 211,
		columnNumber: 5
	}, this);
}
function GlassStepper({ steps, value, defaultValue, onValueChange, orientation = "horizontal", linear = true, size = "md", color, doneLabel = "Completed", errorLabel = "Needs attention", children, className = "", "aria-label": name, ...rest }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const pressed = (0, import_react.useRef)(-1);
	const [current, setCurrent] = useValue(value, defaultValue, (next) => next !== void 0 && onValueChange?.(next));
	const index = steps.findIndex((step, i) => current === void 0 ? i === 0 : step.value === current);
	const reached = useReached(index);
	const vertical = orientation === "vertical";
	const live = value === void 0 || !!onValueChange;
	const s = sizes[size];
	/** The step on the page now, for an answer that comes late (-2: none, it has been taken out). */
	const at = (0, import_react.useRef)(index);
	(0, import_react.useEffect)(() => {
		at.current = index;
		return () => void (at.current = -2);
	}, [index]);
	const stepper = (0, import_react.useMemo)(() => ({
		steps,
		index,
		id,
		size,
		color,
		vertical,
		go: (step, from) => step && from === at.current && setCurrent(step.value)
	}), [
		steps,
		index,
		id,
		size,
		color,
		vertical,
		setCurrent
	]);
	const before = (0, import_react.useRef)(index);
	(0, import_react.useLayoutEffect)(() => {
		if (before.current === index || !root.current) return;
		const panel = (i) => root.current?.querySelector(`[role=group][aria-labelledby="${id}-${i}"]`);
		if (panel(before.current)?.contains(document.activeElement)) panel(index)?.focus({ preventScroll: true });
		if (vertical) followGlass(root.current);
		before.current = index;
	}, [
		index,
		vertical,
		id
	]);
	const all = import_react.Children.toArray(children);
	const stepOf = (child) => (0, import_react.isValidElement)(child) ? steps.findIndex((step) => step.value === child.props.value) : -1;
	const passed = Math.min(index, reached + 1);
	const Step = live ? "button" : "span";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `not-prose @container ${fills(className)} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StepperContext.Provider, {
			value: stepper,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
					"aria-label": name,
					className: vertical ? "flex flex-col" : "flex",
					children: steps.map((step, i) => {
						const isCurrent = i === index;
						const isDone = step.done ?? i < index;
						const open = live && !isCurrent && !step.disabled && (!linear || isDone || step.error);
						const done = step.done ?? i < passed;
						const words = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `flex min-w-0 flex-col ${vertical ? `text-start ${s.level}` : "max-w-full items-center text-center @max-[480px]:sr-only"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									id: `${id}-${i}`,
									className: `max-w-full font-medium text-pretty break-words transition-colors duration-150 ${s.label} ${isCurrent ? INK : `${QUIET} ${open ? "group-hover/step:text-neutral-900 dark:group-hover/step:text-white in-data-[glass-tone]:group-hover/step:text-inherit!" : ""}`}`,
									children: step.label
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 302,
									columnNumber: 17
								}, this),
								step.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `max-w-full text-pretty break-words text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70! ${s.description}`,
									children: step.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 305,
									columnNumber: 38
								}, this),
								(isDone || step.error) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "sr-only",
									children: step.error ? errorLabel : doneLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 306,
									columnNumber: 44
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 301,
							columnNumber: 15
						}, this);
						const last = i === steps.length - 1;
						return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
							"aria-current": isCurrent ? "step" : void 0,
							className: vertical ? "relative" : "relative flex min-w-0 flex-1 flex-col items-center px-1",
							style: vertical && !last ? { minHeight: least(size) } : void 0,
							children: [
								!last && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tube, {
									full: done,
									vertical,
									thickness: s.tube,
									color: color ?? BLUE,
									style: vertical ? {
										insetInlineStart: (s.well - s.tube) / 2,
										top: s.well + GAP,
										bottom: GAP,
										width: s.tube
									} : {
										insetInlineStart: `calc(50% + ${s.well / 2 + GAP}px)`,
										top: (s.well - s.tube) / 2,
										width: `calc(100% - ${s.well + 20}px)`,
										height: s.tube
									}
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 313,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Step, {
									...live && {
										type: "button",
										"aria-disabled": open ? void 0 : true,
										tabIndex: open ? void 0 : -1
									},
									onClick: open ? () => setCurrent(step.value) : void 0,
									"data-glass-pick": open ? "" : void 0,
									onPointerDown: () => pressed.current = open ? i : -1,
									onPointerUp: () => pressed.current = -1,
									onPointerLeave: () => pressed.current = -1,
									onPointerCancel: () => pressed.current = -1,
									className: `group/step relative flex max-w-full outline-none select-none before:absolute before:-inset-2 transition-[scale] duration-150 ${open ? "cursor-pointer motion-safe:active:scale-[0.97]" : "cursor-default"} ${vertical ? "origin-left items-start gap-3 rtl:origin-right" : "flex-col items-center gap-2"} ${step.disabled ? "opacity-40" : ""}`,
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Well, {
										number: i + 1,
										lit: done || i <= Math.min(index, reached),
										done,
										error: !!step.error,
										pressed: () => pressed.current === i,
										still: !open
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 336,
										columnNumber: 19
									}, this), words]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 326,
									columnNumber: 17
								}, this),
								vertical && all.filter((child) => stepOf(child) === i)
							]
						}, step.value, true, {
							fileName: _jsxFileName,
							lineNumber: 311,
							columnNumber: 15
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 293,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					"aria-live": "polite",
					className: `mt-3 text-center ${vertical ? "sr-only" : "@min-[480px]:sr-only"}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `block font-medium ${INK} ${s.label}`,
						children: steps[index]?.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 346,
						columnNumber: 11
					}, this), steps[index]?.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `block text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70! ${s.description}`,
						children: steps[index].description
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 347,
						columnNumber: 41
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 345,
					columnNumber: 9
				}, this),
				vertical ? all.filter((child) => stepOf(child) < 0) : children
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 292,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 291,
		columnNumber: 5
	}, this);
}
/** What a step holds, shown while it is the current one. In a vertical stepper it opens under its step. */
function GlassStepperPanel({ value, keepMounted = true, className = "", children, ...rest }) {
	const { steps, index, id, vertical, size } = useStepper();
	const i = steps.findIndex((step) => step.value === value);
	const current = i >= 0 && i === index;
	const [held, setHeld] = (0, import_react.useState)(current);
	if (current && !held) setHeld(true);
	(0, import_react.useEffect)(() => {
		if (current) return;
		const timer = setTimeout(() => setHeld(false), 300);
		return () => clearTimeout(timer);
	}, [current]);
	const last = i === steps.length - 1;
	const [spare, setSpare] = (0, import_react.useState)(0);
	(0, import_react.useLayoutEffect)(() => {
		const words = vertical && !last && document.getElementById(`${id}-${i}`)?.parentElement;
		if (!words) return setSpare(0);
		const measure = () => setSpare(Math.max(0, least(size) - Math.max(sizes[size].well, words.offsetHeight)));
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(words);
		return () => observer.disconnect();
	}, [
		vertical,
		last,
		id,
		i,
		size
	]);
	const group = {
		role: "group",
		tabIndex: -1,
		"aria-labelledby": i < 0 ? void 0 : `${id}-${i}`
	};
	const inside = (keepMounted || held) && children;
	if (!vertical) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...group,
		hidden: !current,
		className: `outline-none transition-opacity duration-150 starting:opacity-0 ${giveWay(className, "pt-6")} ${className}`,
		...rest,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 384,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `grid ${EASE} ${current ? "grid-rows-[1fr] transition-[grid-template-rows,margin-bottom]" : "invisible grid-rows-[0fr] transition-[grid-template-rows,margin-bottom,visibility]"}`,
		style: {
			paddingInlineStart: sizes[size].well + 12,
			marginBottom: current ? 0 : spare
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "-mx-4 min-h-0 overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				...group,
				className: `px-4 pt-2 pb-6 outline-none transition-opacity duration-150 ${current ? "" : "opacity-0"} ${className}`,
				...rest,
				children: inside
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 397,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 396,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 391,
		columnNumber: 5
	}, this);
}
var Says = (0, import_react.createContext)({});
/** What Next says, with its icon, or the spinner in the place of both. (By context: the GlassSwap of GlassButton would build it anew as one piece whenever the words change.) */
function Words() {
	const { children, icon, iconPosition } = (0, import_react.useContext)(Says);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SpinnerOver, { children: [
		icon && iconPosition === "start" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 411,
			columnNumber: 44
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 412,
			columnNumber: 7
		}, this),
		icon && iconPosition === "end" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 413,
			columnNumber: 42
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 410,
		columnNumber: 5
	}, this);
}
/**
* On to the next step: a GlassButton, with its props. `onClick` runs first: return `false`, or a
* Promise of it, to stay; a Promise keeps the button pending until it settles, and one that fails
* stays too, and so does one that settles after the step was left another way. On the last step it
* only runs your `onClick`, or sends the form with `type="submit"` (without either it is disabled there).
* It is Apple's blue, unless you bring a `bg-*` of your own or `material="clear"`.
*/
function GlassStepperNext({ children = "Next", material = "tinted", icon, iconPosition = "end", className = "", onClick, disabled, ...rest }) {
	const stepper = useStepper();
	const to = nextTo(stepper, 1);
	const colour = material === "tinted" && !/(^|\s)!?bg-/.test(className) ? TONE.blue.solid : "";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Says.Provider, {
		value: {
			children,
			icon,
			iconPosition
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			focusableWhenDisabled: true,
			material,
			icon: rest.asChild ? icon : void 0,
			iconPosition,
			className: `${AT_WORK} ${colour} ${className}`,
			disabled: disabled || !to && !onClick && rest.type !== "submit",
			onClick: (event, ...more) => {
				const go = (stay) => void (stay !== false && !event.defaultPrevented && stepper.go(to, stepper.index));
				const answer = onClick?.(event, ...more);
				return answer instanceof Promise ? answer.then(go) : go(answer);
			},
			...rest,
			children: rest.asChild ? children : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Words, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 446,
				columnNumber: 36
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 431,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 430,
		columnNumber: 5
	}, this);
}
/** Back to the step before: a GlassButton, with its props. Disabled on the first step. */
function GlassStepperPrevious({ children = "Back", onClick, disabled, ...rest }) {
	const stepper = useStepper();
	const to = nextTo(stepper, -1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		focusableWhenDisabled: true,
		disabled: disabled || !to,
		onClick: (event, ...more) => {
			const answer = onClick?.(event, ...more);
			if (!event.defaultPrevented) stepper.go(to, stepper.index);
			return answer;
		},
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 457,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassStepperPrevious as i, GlassStepperNext as n, GlassStepperPanel as r, GlassStepper as t };
