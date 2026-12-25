import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { p as isDisabled } from "./form-BsPiX7lj.js";
import { i as orientationOf } from "./collection-C1b1s1N_.js";
import { n as controlRender, o as useJoinField, t as FieldContext } from "./field-context-CjGgO5IE.js";
import { W as SURFACE_INK, ht as noWider, ot as hugs } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer, s as OFF_AS_ONE } from "./glass-layer-Cyo_Ij7I.js";
import { n as directionBetween, t as bindIndicator } from "./indicator-Cq11yGH_.js";
import { c as syncRadioGroup, o as radioGroupApi, r as radioSlots, s as radioGroupState } from "./radio-parts-C1Ao5fNb.js";
import { t as GlassLens } from "./glass-lens-B8vsDaVl.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/segmented-control/segmented-control.js
var slotNames = {
	group: "root",
	item: "item"
};
var indicatorVariables = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
];
var orientation = (options) => orientationOf(options.orientation, "horizontal");
var segmentedControl = /* @__PURE__ */ definePrimitive({
	name: "segmented-control",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		orientation: "string",
		controller: "value"
	},
	state: (options) => radioGroupState(options, {
		orientation: orientation(options),
		direction: "none"
	}),
	sync: (options) => ({
		...syncRadioGroup(options),
		orientation: orientation(options)
	}),
	api: (context) => radioGroupApi(context, slotNames),
	slots: (slot) => {
		const { group, item, input } = radioSlots(slot, (state) => ({
			value: state.value,
			disabled: isDisabled(state),
			readOnly: state.readOnly,
			required: state.required,
			orientation: state.orientation ?? "horizontal"
		}));
		return {
			root: group,
			item,
			input,
			indicator: slot({
				role: "presentation",
				state: (state) => ({
					value: state.value,
					orientation: state.orientation ?? "horizontal",
					direction: state.direction ?? "none"
				}),
				attrs: (state) => ({
					"data-orientation": state.orientation,
					"data-activation-direction": state.direction ?? "none"
				}),
				bind(el, { api, store }) {
					let value = store.get().value;
					const rect = (key) => key === null ? void 0 : api.internal.radio(key)?.getBoundingClientRect();
					return bindIndicator({
						list: () => api.internal.group() ?? el.parentElement,
						active: () => {
							const { value: value2 } = store.get();
							return value2 === null ? void 0 : api.internal.radio(value2);
						},
						itemSelector: "[role=\"radio\"]",
						subscribe: (remeasure) => store.subscribe(() => {
							if (store.get().value === value) return;
							const direction = directionBetween(rect(value), rect(store.get().value), store.get().orientation ?? "horizontal");
							value = store.get().value;
							el.setAttribute("data-activation-direction", direction);
							store.set({ direction });
							remeasure();
						}),
						write(box) {
							for (const name of indicatorVariables) if (box) el.style.setProperty(`--segmented-control-indicator-${name}`, `${box[name]}px`);
							else el.style.removeProperty(`--segmented-control-indicator-${name}`);
						}
					});
				}
			})
		};
	},
	agent: {
		actions: ["setValue"],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/segmented-control.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(segmentedControl, { indicator: "span" });
function SegmentedControl({ value, defaultValue, onValueChange, disabled, readOnly, required, name, form, loop, orientation, controller, debug, render, ...props }) {
	const field = useJoinField(import_react.useContext(FieldContext));
	const control = usePrimitive(segmentedControl, {
		value,
		defaultValue,
		onValueChange,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		loop,
		orientation,
		controller,
		debug
	});
	return usePart(control, "root", {}, {
		...props,
		render: controlRender(field, "div", render)
	});
}
function SegmentedControlInput(props) {
	return usePart(segmentedControl, "input", props, {}, "input");
}
function SegmentedControlItem({ value, disabled, render, ...props }) {
	const input = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SegmentedControlInput, {
		value,
		disabled
	});
	return usePart(segmentedControl, "item", {
		value,
		disabled
	}, {
		...props,
		render: controlRender(null, "button", render, input)
	}, "button");
}
parts.Indicator;
//#endregion
//#region src/components/liquid-glass/glass-tabs.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tabs.tsx";
/** The lens takes the light of a press, not the track under it. */
var TRACK = { pointerLight: false };
/** Over text the track covers what is behind it as GlassCard does, and the labels are a shade stronger. (Not a track in a colour of yours.) */
var COVERED = "[[data-glass-over-text]&]:bg-neutral-100/90 [[data-glass-over-text]&]:backdrop-blur-[3px] dark:[[data-glass-over-text]&]:bg-neutral-900/90 [[data-glass-tone=light]_[data-glass-over-text]&]:bg-neutral-100/90 [[data-glass-tone=dark]_[data-glass-over-text]&]:bg-neutral-900/90";
var LABEL_OVER_TEXT = "[[data-glass-over-text]_&]:not-hover:text-neutral-600 dark:[[data-glass-over-text]_&]:not-hover:text-neutral-300 [[data-glass-tone=light]_[data-glass-over-text]_&]:not-hover:text-neutral-600 [[data-glass-tone=dark]_[data-glass-over-text]_&]:not-hover:text-neutral-300";
/** The track's ground where it is no glass. (Not a track in a colour of yours.) */
var GROUND = "bg-black/[0.05] dark:bg-white/[0.08]";
var GROUND_ON_GLASS = "[[data-glass-tone=light]_&]:bg-black/[0.05] [[data-glass-tone=dark]_&]:bg-white/[0.08]";
/** The chosen option's ground, on a track of glass and on a plain one. */
var CHOSEN = {
	glass: "bg-black/[0.075] dark:bg-black/[0.34] [[data-glass-tone=light]_&]:bg-black/[0.075] [[data-glass-tone=dark]_&]:bg-black/[0.34]",
	plain: "bg-white dark:bg-neutral-700 [[data-glass-tone=light]_&]:bg-white [[data-glass-tone=dark]_&]:bg-neutral-700"
};
/** The chosen option's words on a plain track. */
var CHOSEN_INK = "text-neutral-900 dark:text-white [[data-glass-tone=light]_&]:text-neutral-900 [[data-glass-tone=dark]_&]:text-white";
var sizes = {
	sm: "h-7 text-xs gap-1.5 [&_svg]:size-3.5",
	md: "h-8 text-[13px] gap-1.5 [&_svg]:size-4",
	lg: "h-10 text-sm gap-2 [&_svg]:size-4"
};
/**
* The room at an option's two ends (12, 14 and 16 px), all but 6 px of it in two pieces that give way: in a row with
* more names than its place has room for they go first, and only then the names are cut.
*/
var SPACERS = "px-1.5 before:shrink-[99999] after:shrink-[99999] before:content-[''] after:content-['']";
var ends = {
	sm: `${SPACERS} before:-me-1.5 before:w-1.5 after:-ms-1.5 after:w-1.5`,
	md: `${SPACERS} before:-me-1.5 before:w-2 after:-ms-1.5 after:w-2`,
	lg: `${SPACERS} before:-me-2 before:w-2.5 after:-ms-2 after:w-2.5`
};
var stackedEnds = {
	sm: "px-3",
	md: "px-3.5",
	lg: "px-4"
};
var stacked = {
	sm: "rounded-[18px]",
	md: "rounded-[20px]",
	lg: "rounded-[24px]"
};
function GlassTabs({ options, value, onValueChange, orientation = "horizontal", name, size = "md", surface, highlightClassName, className = "", ...aria }) {
	const glass = useGlassSurface(surface, highlightClassName || /(^|\s)!?bg-/.test(className) ? "liquid" : DEFAULT_SURFACE);
	const frosted = glass !== "liquid";
	const highlight = highlightClassName ?? (frosted ? CHOSEN.glass : CHOSEN.plain);
	const vertical = orientation === "vertical";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : vertical ? stacked[size] : "rounded-full";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SegmentedControl, {
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		"aria-label": aria["aria-label"],
		value,
		onValueChange: (next) => {
			if (next !== null) onValueChange(next);
		},
		orientation,
		name,
		"data-glass-host": "",
		className: `relative isolate inline-flex ${noWider(className)} ${OFF_AS_ONE} ${vertical ? "flex-col items-stretch" : `items-center ${hugs(className)}`} gap-1 ${corners} ${frosted ? `bg-white/70 backdrop-blur-md dark:bg-neutral-800/70 ${SURFACE_INK}` : `${GROUND} ${/(^|\s)!?bg-/.test(className) ? "" : `${GROUND_ON_GLASS} ${COVERED}`}`} p-1 ${className}`,
		children: [
			frosted && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface: glass,
				swell: false,
				optics: TRACK
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 126,
				columnNumber: 19
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLens, {
				value,
				orientation,
				surface: glass
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 127,
				columnNumber: 7
			}, this),
			options.map((o) => {
				const selected = o.value === value;
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SegmentedControlItem, {
					value: o.value,
					"aria-label": o["aria-label"],
					className: `relative inline-flex min-w-0 cursor-pointer aria-disabled:cursor-not-allowed items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${sizes[size]} ${vertical ? stackedEnds[size] : `flex-auto ${ends[size]}`} ${frosted ? "" : selected ? `${CHOSEN_INK} [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400 [[data-glass-tone=light]_[data-glass-traveling]_&]:text-neutral-500 [[data-glass-tone=dark]_[data-glass-traveling]_&]:text-neutral-400` : `text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white [[data-glass-tone=light]_&]:text-neutral-500 [[data-glass-tone=light]_&]:hover:text-neutral-900 [[data-glass-tone=dark]_&]:text-neutral-400 [[data-glass-tone=dark]_&]:hover:text-white ${LABEL_OVER_TEXT}`}`,
					children: [
						selected && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							"data-glass-highlight": "",
							className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${highlight}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 144,
							columnNumber: 15
						}, this),
						o.icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "relative z-20 flex shrink-0",
							children: o.icon
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 150,
							columnNumber: 24
						}, this),
						o.label !== void 0 && o.label !== null && o.label !== "" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "relative z-20 -mx-2.5 min-w-0 overflow-x-clip px-2.5 text-ellipsis",
							children: o.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 151,
							columnNumber: 77
						}, this)
					]
				}, o.value, true, {
					fileName: _jsxFileName,
					lineNumber: 131,
					columnNumber: 11
				}, this);
			})
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 112,
		columnNumber: 5
	}, this);
}
//#endregion
export { GROUND_ON_GLASS as a, GROUND as i, CHOSEN_INK as n, GlassTabs as o, COVERED as r, LABEL_OVER_TEXT as s, CHOSEN as t };
