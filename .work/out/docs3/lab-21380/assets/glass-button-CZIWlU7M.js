import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { et as giveWay, gt as onlyChild } from "./glass-parts-DyUxHPok.js";
import { t as Button } from "./button-BmHBkDeJ.js";
import { S as useGlassSurface, f as offProps, g as DEFAULT_SURFACE, o as GlassSwap, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-button.tsx";
var sizes = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
};
var fallback = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
/** Clear glass before it draws, for another part that is one of the row (GlassBreadcrumb's body). */
var BUTTON_FALLBACK = fallback.clear;
/** Its heights, room and words, for a control that is one and opens a popup of its own (GlassPopconfirm). */
var BUTTON_SIZES = sizes;
/** A button that is an icon alone: as wide as it is tall (GlassToggle, GlassCopyButton). */
var BUTTON_SQUARE = {
	sm: "w-8 px-0!",
	md: "w-10 px-0!",
	lg: "w-12 px-0!",
	xl: "w-16 px-0!"
};
function GlassButton({ children, material = "clear", surface, size = "md", icon, iconPosition = "end", tint, pull = true, slack, backdrop, asChild = false, tempo, className = "", type = "button", ...rest }) {
	const child = asChild ? onlyChild(children) : null;
	const own = child ? `${child.props.className ?? ""} ${className}` : className;
	const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(own) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:not-aria-busy:cursor-not-allowed aria-disabled:opacity-40 aria-busy:cursor-progress [&_svg]:shrink-0 ${giveWay(own, sizes[size])} ${fallback[material]}`;
	const glass = useGlassSurface(surface, tint === void 0 && !own.includes("--glass-tint") ? DEFAULT_SURFACE : "liquid");
	const content = (label) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			material,
			surface: glass,
			tint,
			pull,
			slack,
			backdrop
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 106,
			columnNumber: 7
		}, this),
		icon && iconPosition === "start" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 108,
			columnNumber: 44
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: label }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 109,
			columnNumber: 7
		}, this),
		icon && iconPosition === "end" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 110,
			columnNumber: 42
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 105,
		columnNumber: 5
	}, this);
	if (child) {
		const { disabled, ...others } = rest;
		return (0, import_react.cloneElement)(child, {
			...others,
			...offProps(child, disabled),
			"data-glass-host": "",
			"data-glass-tempo": tempo,
			className: `${classes} ${child.props.className ?? ""} ${className}`
		}, content(child.props.children));
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		"data-glass-host": "",
		"data-glass-tempo": tempo,
		type,
		className: `${classes} ${className}`,
		...rest,
		children: content(children)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 122,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassButton as i, BUTTON_SIZES as n, BUTTON_SQUARE as r, BUTTON_FALLBACK as t };
