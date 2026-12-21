import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, Q as fills } from "./glass-parts-DyUxHPok.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
//#region src/components/liquid-glass/glass-description-list.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-description-list.tsx";
var SIZE = {
	sm: {
		row: "text-[13px] leading-5",
		name: "text-[13px]",
		tall: "py-2",
		stack: "py-2.5"
	},
	md: {
		row: "text-sm leading-5",
		name: "text-sm",
		tall: "py-3",
		stack: "py-3"
	},
	lg: {
		row: "text-[15px] leading-6",
		name: "text-[15px]",
		tall: "py-3.5",
		stack: "py-3.5"
	}
};
/** The hairline over a cell. (A shadow, so that it takes no room.) */
var HAIRLINE = "shadow-[inset_0_1px_color-mix(in_srgb,currentColor_15%,transparent)]";
/** How many columns there are at each width of the place, which cells a `wide` one takes, and which cells are in the first row and so have no line over them. */
var COLUMNS = {
	1: {
		list: "*:first:shadow-none",
		wide: ""
	},
	2: {
		list: "*:first:shadow-none @min-[480px]/list:grid-cols-2 @min-[480px]/list:[&>:first-child:not([data-wide])+:not([data-wide])]:shadow-none",
		wide: "@min-[480px]/list:col-span-2"
	},
	3: {
		list: "*:first:shadow-none @min-[480px]/list:grid-cols-2 @min-[480px]/list:[&>:first-child:not([data-wide])+:not([data-wide])]:shadow-none @min-[720px]/list:grid-cols-3 @min-[720px]/list:[&>:first-child:not([data-wide])+:not([data-wide])+:not([data-wide])]:shadow-none",
		wide: "@min-[480px]/list:col-span-2 @min-[720px]/list:col-span-3"
	}
};
var List = (0, import_react.createContext)({
	columns: 1,
	layout: "beside",
	variant: "bare",
	size: "md",
	empty: "–",
	emptyLabel: "None"
});
function GlassDescriptionList({ children, columns = 1, layout = columns === 1 ? "beside" : "above", variant = "panel", size = "md", empty = "–", emptyLabel = "None", className = "", ...rest }) {
	const shape = (0, import_react.useMemo)(() => ({
		columns,
		layout,
		variant,
		size,
		empty,
		emptyLabel
	}), [
		columns,
		layout,
		variant,
		size,
		empty,
		emptyLabel
	]);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const width = fills(className);
	const list = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "@container/list",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
			className: `grid grid-cols-[minmax(0,1fr)] gap-x-8 ${COLUMNS[columns].list}`,
			...rest,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List.Provider, {
				value: shape,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 99,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 98,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 97,
		columnNumber: 5
	}, this);
	if (variant === "bare") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `not-prose min-w-0 ${width} ${className}`,
		children: list
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 103,
		columnNumber: 34
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: `min-w-0 ${width} ${has("p") || has("px") ? "" : "px-4"} ${className}`,
		children: list
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 104,
		columnNumber: 10
	}, this);
}
/** One name and its value. */
function GlassDescriptionItem({ label, children, copy = false, copyLabel = "Copy", action, wide = false, className = "", ...rest }) {
	const { columns, layout, variant, size, empty, emptyLabel } = (0, import_react.useContext)(List);
	const s = SIZE[size];
	const beside = layout === "beside";
	const nothing = children == null || typeof children === "boolean" || children === "";
	const text = typeof copy === "string" ? copy : typeof children === "string" || typeof children === "number" ? String(children) : "";
	const copies = copy !== false && !nothing && !!text;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-wide": wide ? "" : void 0,
		className: `min-w-0 ${HAIRLINE} ${s.row} ${beside ? `grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-4 ${s.tall}` : `flex flex-col gap-0.5 ${s.stack}`} ${wide ? COLUMNS[columns].wide : ""} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
			className: `text-pretty wrap-anywhere ${s.name} ${variant === "panel" ? QUIET : "opacity-70"}`,
			children: label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 121,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
			className: "flex min-w-0 items-start gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "min-w-0 flex-1 font-medium text-pretty wrap-anywhere *:data-glass-chip:-my-0.5",
					children: nothing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `font-normal ${variant === "panel" ? QUIET : "opacity-70"}`,
						children: empty
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 127,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children: emptyLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 130,
						columnNumber: 15
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 126,
						columnNumber: 13
					}, this) : typeof children === "string" || typeof children === "number" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", { children }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 134,
						columnNumber: 13
					}, this) : children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 124,
					columnNumber: 9
				}, this),
				copies && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
					variant: "soft",
					size: "sm",
					iconOnly: true,
					value: text,
					label: typeof label === "string" ? `${copyLabel} ${label}` : copyLabel,
					className: "-my-1"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 140,
					columnNumber: 20
				}, this),
				action && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "-my-1.5 flex shrink-0 items-center",
					children: action
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 141,
					columnNumber: 20
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 122,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 116,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassDescriptionList as n, GlassDescriptionItem as t };
