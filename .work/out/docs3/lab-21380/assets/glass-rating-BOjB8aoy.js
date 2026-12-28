import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { f as usePart, m as require_jsx_runtime, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { p as isDisabled } from "./form-BsPiX7lj.js";
import { n as controlRender, o as useJoinField, t as FieldContext } from "./field-context-CjGgO5IE.js";
import { F as QUIET, Lt as useInputShake, U as SPRING, Vt as useValue, ot as hugs, y as INK } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { c as syncRadioGroup, n as radioGroupAttrs, o as radioGroupApi, r as radioSlots, s as radioGroupState, t as bindRadioGroup } from "./radio-parts-C1Ao5fNb.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/rating/rating.js
var slotNames = {
	group: "root",
	item: "radio"
};
var defaultLabel = (value) => value === 1 ? "1 star" : `${value} stars`;
var keyOf = (value) => value === void 0 ? void 0 : value === null ? null : String(value);
var scoreOf = (key) => key == null ? null : Number(key);
function ratingItemValues(index, step = 1) {
	const parts = partsPerStar(step);
	return Array.from({ length: parts }, (_, part) => Number((index - 1 + (part + 1) / parts).toFixed(4)));
}
var partsPerStar = (step) => Math.max(1, Math.round(1 / step));
function radioOptions(options) {
	const { onValueChange } = options;
	return {
		value: keyOf(options.value),
		defaultValue: keyOf(options.defaultValue),
		onValueChange: onValueChange && ((key, details) => onValueChange(scoreOf(key), details)),
		disabled: options.disabled,
		readOnly: options.readOnly,
		required: options.required,
		name: options.name,
		form: options.form,
		loop: options.loop ?? false
	};
}
var fillOf = (state, index) => {
	const shown = scoreOf(state.highlighted) ?? scoreOf(state.value) ?? 0;
	return Math.min(1, Math.max(0, Number((shown - (index - 1)).toFixed(4))));
};
function itemState(state, index) {
	const highlighted = scoreOf(state.highlighted);
	return {
		index,
		fill: fillOf(state, index),
		checked: state.value !== null && Math.ceil(Number(state.value)) === index,
		highlighted: highlighted !== null && index <= Math.ceil(highlighted),
		disabled: isDisabled(state),
		readOnly: state.readOnly
	};
}
var labelSettings = (options) => ({
	max: options.max ?? 5,
	getValueLabel: options.getValueLabel
});
var labelOf = (state, value) => (state.getValueLabel ?? defaultLabel)(value, state.max);
var interactive = (state) => !isDisabled(state) && !state.readOnly;
function ratingApiBody(context) {
	const { store, options } = context;
	const radio = radioGroupApi({
		...context,
		options: () => radioOptions(options()),
		onOptions: (listener) => context.onOptions((next, synced) => listener(radioOptions(next), synced))
	}, slotNames);
	return {
		...radio,
		getValue: () => scoreOf(radio.getValue()),
		setValue: (value, details) => radio.setValue(keyOf(value) ?? null, details),
		internal: {
			...radio.internal,
			check: (key, details) => radio.setValue(key === store.get().value && options().deselectable ? null : key, details),
			highlight(key) {
				if (store.get().highlighted !== key) store.set({ highlighted: key });
			},
			max: () => options().max ?? 5,
			partsPerStar: () => partsPerStar(options().step ?? 1),
			values: (index) => ratingItemValues(index, options().step ?? 1)
		}
	};
}
var rating = /* @__PURE__ */ definePrimitive({
	name: "rating",
	options: {
		value: "number",
		defaultValue: "number",
		onValueChange: "callback",
		max: "number",
		step: "number",
		deselectable: "boolean",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		getValueLabel: "value",
		controller: "value"
	},
	state: (options) => ({
		...radioGroupState(radioOptions(options), { highlighted: null }),
		...labelSettings(options)
	}),
	sync: (options) => ({
		...syncRadioGroup(radioOptions(options)),
		...labelSettings(options)
	}),
	api: ratingApiBody,
	slots: (slot) => {
		const { item, input } = radioSlots(slot, () => ({}), (state, key, api) => {
			const parts = api.internal.partsPerStar();
			const value = Number(key);
			const part = Math.round((value - Math.ceil(value) + 1) * parts);
			return {
				"aria-label": labelOf(state, value),
				style: `position:absolute;inset-block:0;inset-inline-start:${(part - 1) / parts * 100}%;width:${100 / parts}%;margin:0;padding:0;border:0;background:none`,
				...state.readOnly ? {
					"aria-hidden": "true",
					tabindex: "-1"
				} : {}
			};
		});
		return {
			root: slot({
				role: (state) => state.readOnly ? "img" : "radiogroup",
				roles: ["radiogroup", "img"],
				keys: { none: "Focus stays on a star's radio, whose keydown handles them." },
				state: (state) => ({
					value: scoreOf(state.value),
					highlighted: scoreOf(state.highlighted),
					disabled: isDisabled(state),
					readOnly: state.readOnly,
					required: state.required
				}),
				attrs: (state, { api }) => state.readOnly ? {
					"aria-label": labelOf(state, scoreOf(state.value) ?? 0),
					"data-readonly": "",
					"data-disabled": isDisabled(state) ? "" : void 0,
					"data-required": state.required ? "" : void 0
				} : radioGroupAttrs(state),
				on: {
					pointermove: (event, { api, store }) => {
						if (event.pointerType === "touch" || !interactive(store.get())) return;
						const radio = event.target.closest?.("[role=\"radio\"]");
						const over = api.internal.roving.items().find((entry) => entry.el === radio);
						if (over && !api.internal.itemProps(over.key).disabled) api.internal.highlight(over.key);
					},
					pointerleave: (_event, { api }) => api.internal.highlight(null)
				},
				bind: (el, { api, store }) => bindRadioGroup(el, api, store)
			}),
			item: slot({
				props: { index: "number" },
				state: (state, { props }) => itemState(state, props.index),
				attrs: (state, { props }) => {
					const { fill, checked, highlighted, disabled, readOnly } = itemState(state, props.index);
					return {
						"data-filled": fill === 1 ? "" : void 0,
						"data-partial": fill > 0 && fill < 1 ? "" : void 0,
						"data-checked": checked ? "" : void 0,
						"data-highlighted": highlighted ? "" : void 0,
						"data-disabled": disabled ? "" : void 0,
						"data-readonly": readOnly ? "" : void 0,
						style: `position:relative;--rating-fill:${fill}`
					};
				}
			}),
			radio: item,
			input
		};
	},
	agent: {
		actions: ["setValue"],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/rating.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ItemContext = import_react.createContext(null);
function Rating({ value, defaultValue, onValueChange, max = 5, step = 1, deselectable, disabled, readOnly, required, name, form, loop, getValueLabel, controller, debug, render, children, ...props }) {
	const field = useJoinField(import_react.useContext(FieldContext));
	const control = usePrimitive(rating, {
		value,
		defaultValue,
		onValueChange,
		max,
		step,
		deselectable,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		loop,
		getValueLabel,
		controller,
		debug
	});
	const stars = Array.from({ length: max }, (_, at) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemContext.Provider, {
		value: {
			index: at + 1,
			step
		},
		children: children ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingItem, {})
	}, at));
	return usePart(control, "root", {}, {
		...props,
		render: controlRender(field, "div", render),
		children: stars
	});
}
function RatingRadio({ value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [usePart(rating, "radio", { value }, {}, "button"), usePart(rating, "input", { value }, {}, "input")] });
}
function RatingItem({ children, ...props }) {
	const item = import_react.useContext(ItemContext);
	if (!item) throw new Error("RatingItem must be used inside <Rating>.");
	const radios = ratingItemValues(item.index, item.step).map((score) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingRadio, { value: String(score) }, score));
	return usePart(rating, "item", { index: item.index }, {
		...props,
		children: (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [typeof children === "function" ? children(state) : children, radios] })
	}, "span");
}
//#endregion
//#region src/components/liquid-glass/glass-rating.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-rating.tsx";
/**
* The star, and the space between two of them: it is part of both, so there is no gap to fall into. Stars
* to press stand further apart than stars to read, which makes the smallest 24 px wide.
*/
var SIZE = {
	sm: {
		star: 16,
		read: 2,
		press: 8,
		box: "[&_svg]:size-4",
		text: "gap-1.5 text-[13px] leading-5"
	},
	md: {
		star: 24,
		read: 4,
		press: 8,
		box: "[&_svg]:size-6",
		text: "gap-2 text-[15px] leading-5"
	},
	lg: {
		star: 32,
		read: 4,
		press: 8,
		box: "[&_svg]:size-8",
		text: "gap-2.5 text-[17px] leading-6"
	}
};
/**
* The colour of a full star, and of the line round it: darker than the fill on a light page, where yellow on
* its own is 1.5:1 (the line is 3.9:1 or more), and the fill's own on a dark one.
*/
var FULL = {
	yellow: "text-[#a36a00] dark:text-[#ffd60a] [[data-glass-tone=light]_&]:text-[#a36a00] [[data-glass-tone=dark]_&]:text-[#ffd60a] [&_svg_*]:fill-[#ffcc00] dark:[&_svg_*]:fill-[#ffd60a]",
	orange: "text-[#b34d00] dark:text-[#ff9230] [[data-glass-tone=light]_&]:text-[#b34d00] [[data-glass-tone=dark]_&]:text-[#ff9230] [&_svg_*]:fill-[#ff8d28] dark:[&_svg_*]:fill-[#ff9230]",
	red: "text-[#c4161c] dark:text-[#ff4245] [[data-glass-tone=light]_&]:text-[#c4161c] [[data-glass-tone=dark]_&]:text-[#ff4245] [&_svg_*]:fill-[#ff383c] dark:[&_svg_*]:fill-[#ff4245]",
	green: "text-[#1d7a35] dark:text-[#30d158] [[data-glass-tone=light]_&]:text-[#1d7a35] [[data-glass-tone=dark]_&]:text-[#30d158] [&_svg_*]:fill-[#34c759] dark:[&_svg_*]:fill-[#30d158]",
	blue: "text-[#0062c4] dark:text-[#0091ff] [[data-glass-tone=light]_&]:text-[#0062c4] [[data-glass-tone=dark]_&]:text-[#0091ff] [&_svg_*]:fill-[#0088ff] dark:[&_svg_*]:fill-[#0091ff]",
	neutral: `${INK} [&_svg_*]:fill-current`
};
/** The chosen star grows by this much in the time of a press and comes back on the spring. */
var SWELL = {
	by: 1.25,
	up: 150,
	ms: 750
};
/** (As wide as its box: a fraction of the box is a fraction of the star.) */
var STAR = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.5",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M11.17 2.88Q12 .95 12.83 2.88L14.78 7.41Q15.14 8.23 16.03 8.32L20.94 8.77Q23.03 8.97 21.45 10.35L17.75 13.6Q17.07 14.2 17.27 15.08L18.36 19.89Q18.82 21.93 17.01 20.86L12.77 18.35Q12 17.89 11.23 18.35L6.99 20.86Q5.18 21.93 5.64 19.89L6.73 15.08Q6.93 14.2 6.25 13.6L2.55 10.35Q.97 8.97 3.06 8.77L7.97 8.32Q8.86 8.23 9.22 7.41Z" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 101,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 100,
	columnNumber: 3
}, void 0);
function GlassRating({ value: givenValue, defaultValue = null, onValueChange, max = 5, allowHalf = false, required = false, clearable = !required, readOnly = false, count, size = "md", icon = STAR, tone = "yellow", valueLabel = (score, of) => `${score} of ${of} stars`, countLabel = (ratings) => `${ratings} ${ratings === 1 ? "rating" : "ratings"}`, className = "", "aria-label": label, ...rest }) {
	const given = Number.isNaN(givenValue) ? null : givenValue;
	const [score, setScore] = useValue(given, defaultValue, onValueChange);
	const [yours, setYours] = (0, import_react.useState)(false);
	if (given !== void 0 && !yours) setYours(true);
	const [cleared, setCleared] = (0, import_react.useState)(null);
	const row = (0, import_react.useRef)(null);
	const running = (0, import_react.useRef)([]);
	const locale = usePageLocale();
	useInputShake(row, !readOnly);
	const s = SIZE[size];
	const gap = readOnly ? s.read : s.press;
	const wide = s.star + gap;
	const choose = (next, { reason }) => {
		const back = [
			"imperative",
			"reset",
			"restore"
		].includes(reason);
		setCleared(next === null && !back ? score : null);
		setScore(next);
		if (!back && (given === void 0 ? next : given) === null) {
			const input = row.current?.querySelector("input");
			tellForm(input, "input", "change");
		}
		for (const animation of running.current) animation.cancel();
		running.current = [];
		if (back || next === null || !row.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const last = Math.ceil(next);
		for (const star of row.current.querySelectorAll(`[data-star="${last}"]`)) running.current.push(star.animate([
			{
				scale: 1,
				easing: "ease-out"
			},
			{
				scale: SWELL.by,
				offset: SWELL.up / SWELL.ms,
				easing: SPRING
			},
			{ scale: 1 }
		], SWELL.ms));
	};
	/** Where the full stars end, `score` along the row: between two stars after a whole one, which leaves it room to swell. */
	const end = (score) => {
		const whole = Math.floor(score);
		if (whole >= max) return "-8px";
		return `calc(100% - ${whole * wide + (score > whole ? gap / 2 + (score - whole) * s.star : 0)}px)`;
	};
	const stars = (star) => Array.from({ length: max }, (_, i) => star(i + 1));
	const cell = {
		width: wide,
		paddingInline: gap / 2
	};
	const rating = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Rating, {
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		...rest,
		ref: row,
		value: yours ? score : given,
		defaultValue: given === void 0 ? defaultValue : void 0,
		onValueChange: choose,
		max,
		step: allowHalf ? .5 : 1,
		deselectable: clearable,
		readOnly,
		required,
		getValueLabel: valueLabel,
		"aria-label": readOnly && label ? `${label}, ${valueLabel(score ?? 0, max)}` : label,
		onPointerLeave: (event) => {
			rest.onPointerLeave?.(event);
			setCleared(null);
		},
		render: (props, { value, highlighted }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...props,
			children: [props.children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				style: { "--glass-rating": end((highlighted !== cleared ? highlighted : null) ?? value ?? 0) },
				className: `pointer-events-none absolute inset-0 flex transition-[clip-path] duration-150 ease-out [clip-path:inset(-8px_var(--glass-rating)_-8px_-8px)] motion-reduce:transition-none rtl:[clip-path:inset(-8px_-8px_-8px_var(--glass-rating))] ${FULL[tone]}`,
				children: stars((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex shrink-0 items-center",
					style: cell,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-star": i,
						className: "relative",
						children: icon
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 200,
						columnNumber: 17
					}, this)
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 199,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 193,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 191,
			columnNumber: 9
		}, this),
		style: {
			marginInline: -gap / 2,
			...rest.style
		},
		className: `relative inline-flex w-fit shrink-0 ${s.box}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RatingItem, {
			"data-glass-pick": readOnly ? void 0 : "",
			style: cell,
			className: `flex shrink-0 items-center rounded-full ${readOnly ? "" : "-my-1 py-1"} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0 has-[:focus-visible]:outline-[#3291FF] has-[:focus-visible]:outline-solid [&>[role=radio]]:cursor-pointer [&>[role=radio]]:outline-none [&>[role=radio]]:after:absolute [&>[role=radio]]:after:-inset-y-2.5 [&>[role=radio]]:after:inset-x-0 data-[disabled]:[&>[role=radio]]:cursor-not-allowed`,
			children: ({ index }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-star": index,
				className: QUIET,
				children: icon
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 170,
		columnNumber: 5
	}, this);
	if (count === void 0) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex ${hugs(className)} has-data-disabled:opacity-40 ${className}`,
		children: rating
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 226,
		columnNumber: 35
	}, this);
	const written = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
	const figure = (n) => readOnly ? written.format(n) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
		value: n,
		text: written.format(n),
		follow: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 229,
		columnNumber: 65
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `relative flex ${hugs(className)} items-center has-data-disabled:opacity-40 ${s.text} ${className}`,
		children: [
			rating,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `font-medium tabular-nums ${INK}`,
				children: [score !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [figure(score), " "] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 234,
					columnNumber: 28
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `font-normal ${QUIET}`,
					children: [
						"(",
						figure(count),
						")"
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 235,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 233,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only",
				children: countLabel(count)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 237,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 231,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassRating as t };
