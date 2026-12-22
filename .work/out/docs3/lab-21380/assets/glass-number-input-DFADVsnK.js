import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { At as upTo, b as INPUT_SHAKE, ft as keepsTap, g as Glyph, t as AUTOFILL } from "./glass-parts-DyUxHPok.js";
import { i as NumberInputIncrement, n as NumberInputControl, r as NumberInputDecrement, t as NumberInput } from "./number-input-B2jwWZhi.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import "./glass-input-DF8dWODo.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { n as GlassInputGroupButton, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
//#region src/components/liquid-glass/glass-number-input.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-number-input.tsx";
var widths = {
	sm: "w-32",
	md: "w-40",
	lg: "w-48"
};
var stacks = {
	sm: "w-6 [&_svg]:size-3",
	md: "w-7 [&_svg]:size-3.5",
	lg: "w-8 [&_svg]:size-4"
};
var HALF = "relative grid min-h-0 flex-1 cursor-pointer place-items-center select-none before:absolute before:inset-x-0 before:bg-current/10 hover:before:bg-current/15 before:transition-colors before:duration-150 [&_svg]:relative aria-disabled:cursor-not-allowed aria-disabled:opacity-40 group-has-[input:disabled]/glass:opacity-100!";
var halves = {
	up: `${HALF} pt-1 before:top-1 before:bottom-[0.5px] before:rounded-t-full`,
	down: `${HALF} pb-1 before:top-[0.5px] before:bottom-1 before:rounded-b-full`
};
/** How much of Input's shake an end of the range gives. */
var NUDGE = .5;
var NOTHING = {
	button: false,
	steps: 0,
	further: false,
	met: false
};
/** What lies over the field's own text. It says when a new value is on the page. */
function Drums({ value, onValue, ...rest }) {
	const tell = (0, import_react.useRef)(onValue);
	tell.current = onValue;
	(0, import_react.useEffect)(() => tell.current(), [value]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 10
	}, this);
}
function GlassNumberInput({ value, defaultValue, onValueChange, onValueCommit, min, max, step, largeStep, smallStep, format, locale, wheel = true, disabled, readOnly, required, name, form, controller, size = "md", layout = "split", material, surface, shake, decrementLabel = "Decrease", incrementLabel = "Increase", className = "", inputClassName = "", onFocus, onBlur, onPointerDown, onKeyDown, ...rest }) {
	const lang = usePageLocale(locale);
	const [mode, setMode] = (0, import_react.useState)("drums");
	const [written, setWritten] = (0, import_react.useState)(0);
	const host = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => keepsTap(host.current), []);
	/** The press or key that is down: how many steps it has made, whether an end would stop the last one, and whether it has met one already. */
	const held = (0, import_react.useRef)(NOTHING);
	const release = () => void (held.current = { ...NOTHING });
	/** The end of the range: once for a press or a key, however long it is held. */
	const nudge = () => {
		if (held.current.met) return;
		held.current.met = true;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		host.current?.animate(INPUT_SHAKE.x.map((x) => ({
			transform: `translateX(${x * NUDGE}px)`,
			easing: INPUT_SHAKE.ease
		})), { duration: INPUT_SHAKE.ms });
	};
	const atEnd = (way) => !!host.current?.querySelector(`[data-step=${way}][data-at-bound]`);
	const change = (next, details) => {
		onValueChange?.(next, details);
		const { reason } = details;
		if (reason === "input-change") return setMode("text");
		const step = reason === "increment-press" || reason === "decrement-press" || reason === "step-key" || reason === "wheel";
		if (step) setMode(reason === "step-key" ? "keys" : "drums");
		held.current.further = reason === "input-commit" || step && ++held.current.steps > 1;
	};
	/** The field shows its new value. (UI SDK knows where the range ends: before `max`, where that lies between two steps.) */
	const meet = () => {
		const { further } = held.current;
		held.current.further = false;
		if (!atEnd("up") && !atEnd("down")) held.current.met = false;
		else if (further) nudge();
	};
	const keys = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented) return;
		const { key } = event;
		if (!event.repeat) release();
		if ((key === "ArrowUp" || key === "PageUp") && atEnd("up")) nudge();
		else if ((key === "ArrowDown" || key === "PageDown") && atEnd("down")) nudge();
		else if (key === "ArrowLeft" || key === "ArrowRight") setMode("text");
	};
	const split = layout === "split";
	const turnedOff = useFieldControl()?.disabled || disabled;
	const button = (way, glyph) => {
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(way === "up" ? NumberInputIncrement : NumberInputDecrement, {
			"data-step": way,
			"data-glass-pick": "",
			"aria-label": way === "up" ? incrementLabel : decrementLabel,
			render: ({ disabled: spent, ...props }, state) => {
				const off = turnedOff || spent && !state.atBound;
				if (split) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, {
					...props,
					disabled: off,
					className: "px-0"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 176,
					columnNumber: 29
				}, this);
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					...props,
					disabled: off,
					className: halves[way]
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 178,
					columnNumber: 18
				}, this);
			},
			onPointerDownCapture: () => {
				release();
				held.current.button = true;
				if (atEnd(way)) nudge();
			},
			onPointerUp: release,
			onPointerCancel: release,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: glyph }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 189,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 169,
			columnNumber: 7
		}, this);
	};
	const still = mode !== "text";
	const width = upTo(className, widths[size]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NumberInput, {
		value,
		defaultValue,
		onValueCommit,
		min,
		max,
		step,
		largeStep,
		smallStep,
		format,
		locale: lang,
		wheel,
		disabled,
		readOnly,
		required,
		name,
		form,
		controller,
		onValueChange: change,
		render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
			ref: host,
			size,
			disabled,
			material,
			surface,
			shake,
			className: `${width} ${className}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 200,
			columnNumber: 15
		}, this),
		children: [
			split && button("down", "minus"),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NumberInputControl, {
				...rest,
				onKeyDown: keys,
				onPointerDown: (event) => {
					onPointerDown?.(event);
					release();
					setMode("text");
				},
				onFocus: (event) => {
					onFocus?.(event);
					if (!held.current.button) setMode("text");
				},
				onBlur: (event) => {
					onBlur?.(event);
					held.current = {
						...NOTHING,
						further: held.current.further
					};
					if (mode === "text") setWritten((n) => n + 1);
					setMode("drums");
				},
				render: ({ defaultValue: text, ...props }, state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					dir: "ltr",
					className: "relative flex h-full min-w-0 flex-1 items-center tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
						...props,
						defaultValue: text,
						className: `h-[1lh] w-full min-w-0 placeholder-shown:text-ellipsis bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${split ? "text-center" : "rtl:text-right"} ${still && state.value !== null ? `[-webkit-text-fill-color:transparent]! selection:bg-transparent ${mode === "keys" ? "" : "caret-transparent!"}` : ""} ${inputClassName}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 228,
						columnNumber: 13
					}, this), state.value !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Drums, {
						value: state.value,
						onValue: meet,
						className: `[&_.t-reel]:[--reel-cell:1lh]! pointer-events-none absolute inset-0 flex items-center overflow-clip font-medium whitespace-nowrap ${split ? "justify-center-safe" : "rtl:justify-end-safe"} ${still ? "" : "opacity-0"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
							value: state.value,
							text,
							follow: true
						}, written, false, {
							fileName: _jsxFileName,
							lineNumber: 236,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 235,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 227,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 203,
				columnNumber: 7
			}, this),
			split ? button("up", "plus") : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-slot": "input-group-button",
				className: `-my-px flex h-[calc(100%+2px)] shrink-0 flex-col transition-[scale] duration-150 has-[button:active:not([aria-disabled=true],:disabled)]:scale-[0.97] motion-reduce:scale-100! ${stacks[size]}`,
				children: [button("up", "chevron-up"), button("down", "chevron-down")]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 246,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 197,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassNumberInput as t };
