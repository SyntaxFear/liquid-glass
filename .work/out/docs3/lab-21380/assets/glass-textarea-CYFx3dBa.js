import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { At as upTo, Lt as useInputShake, Y as TypedTextarea, t as AUTOFILL, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { s as INPUT_GLASS, u as InputGroup } from "./glass-input-DF8dWODo.js";
import { t as Textarea } from "./textarea-DpYp4gEd.js";
//#region src/components/liquid-glass/glass-textarea.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-textarea.tsx";
var sizes = {
	sm: {
		corners: "rounded-[16px]",
		text: "text-[16px] leading-6 sm:text-[13px] sm:leading-5",
		above: "py-[3px] sm:py-[5px]",
		beside: "px-3"
	},
	md: {
		corners: "rounded-[20px]",
		text: "text-[16px] leading-6 sm:text-sm sm:leading-5",
		above: "py-[7px] sm:py-[9px]",
		beside: "px-4"
	},
	lg: {
		corners: "rounded-[24px]",
		text: "text-[16px] leading-6",
		above: "py-[11px]",
		beside: "px-[18px]"
	}
};
/** The same for the field that holds a text of more than one line and its controls (GlassInputGroup). */
var TEXTAREA_SIZES = sizes;
function GlassTextarea({ size = "md", rows = 3, maxRows = 8, shake = true, material = "clear", surface, tint: ownTint, blur: ownBlur, optics, className = "", inputClassName = "", ...rest }) {
	const s = sizes[size];
	const made = useGlassSurface(surface, ownTint === void 0 && ownBlur === void 0 && !optics ? DEFAULT_SURFACE : "liquid");
	const glass = (0, import_react.useMemo)(() => ({
		...INPUT_GLASS.optics,
		...optics,
		dark: {
			...INPUT_GLASS.optics.dark,
			...optics?.dark
		}
	}), [optics]);
	const host = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	useInputShake(host, shake);
	useGrow(host, inside);
	const width = upTo(className, "w-72");
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : s.corners;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputGroup, {
		ref: host,
		"data-glass-host": "",
		className: `group/glass relative inline-flex ${ownHeight(className) ? "shrink-0" : ""} cursor-text items-start has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:opacity-40 ${corners} ${s.text} ${width} ${material === "tinted" ? "border border-transparent" : INPUT_GLASS.fallback.clear} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			material,
			surface: made,
			tint: ownTint ?? INPUT_GLASS.tint,
			blur: ownBlur ?? INPUT_GLASS.blur,
			swell: false,
			optics: glass
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 116,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "h-full w-full overflow-clip rounded-[inherit]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: inside,
				className: s.above,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
					render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TypedTextarea, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 121,
						columnNumber: 21
					}, this),
					autoResize: true,
					rows,
					className: `block w-full min-w-0 resize-none ${s.beside} ${NO_BARS} bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`,
					style: {
						minHeight: `${rows}lh`,
						maxHeight: `${Math.max(rows, maxRows)}lh`
					},
					...rest
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 120,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 128,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 119,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 118,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 110,
		columnNumber: 5
	}, this);
}
//#endregion
export { TEXTAREA_SIZES as n, GlassTextarea as t };
