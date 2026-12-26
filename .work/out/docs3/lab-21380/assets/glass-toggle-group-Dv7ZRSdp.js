import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { a as EASE, ot as hugs } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, o as GlassSwap, r as GlassLayer, s as OFF_AS_ONE } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { c as bodies, l as items, s as STACKED } from "./glass-button-group-BhVl92CJ.js";
import { a as Toggle, i as useFlood, o as ToggleGroup, r as TOGGLE_TONE, t as FLOODS } from "./glass-toggle-BtL71XFR.js";
//#region src/components/liquid-glass/glass-toggle-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-toggle-group.tsx";
/** The keyboard's ring, as a GlassButtonGroupItem has it; on a fill, which is blue too, inside it and in the colour of the words. */
var RING = "outline-none focus-visible:z-1 focus-visible:ring-2 focus-visible:ring-[#3291FF] data-pressed:focus-visible:ring-0 data-pressed:focus-visible:outline-2 data-pressed:focus-visible:-outline-offset-4 data-pressed:focus-visible:outline-current data-pressed:focus-visible:outline-solid";
var GroupContext = (0, import_react.createContext)({
	size: "md",
	vertical: false,
	tone: "blue"
});
/** A fill's corners: half an item's height, in px, or they would not be seen on their way to square. */
var CORNERS = {
	sm: "rounded-[14px]",
	md: "rounded-[16px]",
	lg: "rounded-[20px]"
};
/**
* Two pressed side by side are one shape: the corners that face each other go, and the second reaches
* a px into the first, so that no light comes through between them. (The words of a GlassTooltip
* round an item stand in the page after it.)
*/
var JOINS = {
	row: "[[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:-start-px [[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:rounded-s-none [[data-pressed]:has(+[data-pressed],+[role=tooltip]+[data-pressed])>&]:rounded-e-none",
	stack: "[[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:-top-px [[data-pressed]:is([data-pressed]+*,[data-pressed]+[role=tooltip]+*)>&]:rounded-t-none [[data-pressed]:has(+[data-pressed],+[role=tooltip]+[data-pressed])>&]:rounded-b-none"
};
/**
* The same for two that stand by themselves in the one body of a GlassToolbar, where each is a unit of
* the bar with a hairline between them that is not shown. (In bodies of their own there is none, and
* they stay apart.)
*/
var UNITS = {
	row: "[[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:-start-px [[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-s-none [[data-toolbar-unit]:has(+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed])>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-e-none",
	stack: "[[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:-top-px [[data-toolbar-unit]:has(>[data-toolbar-part=tool]>[data-pressed])+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-t-none [[data-toolbar-unit]:has(+[role=separator]+[data-toolbar-unit]>[data-toolbar-part=tool]>[data-pressed])>[data-toolbar-part=tool]>[data-pressed]>&]:rounded-b-none"
};
function GlassToggleGroup({ children, multiple, value, defaultValue, onValueChange, tone = "blue", size = "md", orientation = "horizontal", surface, tint, tempo, bare = false, className = "", disabled, ...rest }) {
	const off = !!useFieldControl()?.disabled || disabled;
	const vertical = orientation === "vertical";
	const glass = useGlassSurface(surface, tint === void 0 && !className.includes("--glass-tint") ? DEFAULT_SURFACE : "liquid");
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : vertical ? bodies[size].stacked : "rounded-full";
	const list = (one) => one === void 0 || Array.isArray(one) ? one : one === null ? [] : [one];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToggleGroup, {
		multiple,
		value: list(value),
		defaultValue: list(defaultValue),
		onValueChange: (next) => onValueChange?.(multiple ? next : next[0] ?? null),
		orientation,
		disabled: off,
		"data-glass-host": bare ? void 0 : "",
		"data-glass-tempo": tempo,
		className: `inline-flex shrink-0 ${OFF_AS_ONE} ${vertical ? "flex-col items-stretch" : `items-center ${hugs(className)}`} font-semibold whitespace-nowrap select-none ${bare ? "" : `${corners} ${bodies[size].pad} ${BUTTON_FALLBACK}`} ${className}`,
		...rest,
		children: [!bare && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			surface: glass,
			tint,
			optics: vertical ? STACKED : void 0
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 143,
			columnNumber: 17
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
			value: {
				size,
				vertical,
				tone
			},
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 144,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 130,
		columnNumber: 5
	}, this);
}
/** One toggle of the group: a plain button that lies in the group's glass, and fills while it is pressed. */
function GlassToggleGroupItem({ children, icon, pressedIcon, className = "", ...rest }) {
	const { size, tone } = (0, import_react.useContext)(GroupContext);
	const alone = children === void 0 || children === null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toggle, {
		className: `relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-[color] duration-150 ${items[size]} ${alone ? "px-0!" : ""} ${TOGGLE_TONE[tone].ink} ${RING} aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:shrink-0 ${className}`,
		...rest,
		children: ({ pressed }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fill, { on: pressed }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 160,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: pressed ? pressedIcon ?? icon : icon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 161,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 162,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 159,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 154,
		columnNumber: 5
	}, this);
}
function Fill({ on }) {
	const { size, vertical, tone } = (0, import_react.useContext)(GroupContext);
	const fill = (0, import_react.useRef)(null);
	useFlood(fill, on);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: fill,
		"aria-hidden": true,
		"data-off": on ? void 0 : "",
		"data-glass-skip": on ? void 0 : "",
		className: `${FLOODS} inset-0 transition-[border-radius] ${EASE} ${CORNERS[size]} ${vertical ? `${JOINS.stack} ${UNITS.stack}` : `${JOINS.row} ${UNITS.row}`} ${TOGGLE_TONE[tone].fill}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 176,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassToggleGroupItem as n, GroupContext as r, GlassToggleGroup as t };
