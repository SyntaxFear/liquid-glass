import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, G as TONE, u as FOCUS, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassSeparator } from "./glass-separator-weIM20lh.js";
//#region src/components/liquid-glass/glass-marker.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-marker.tsx";
/**
* A pill over words that go by, frosted by CSS: dark or light by the page, and by the glass around it where
* there is any. (GlassMessage's actions lie on it too, under a finger.)
*/
var FROST_PILL = "rounded-full border border-black/8 bg-white/75 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md backdrop-saturate-150 dark:border-white/8 dark:bg-[#2c2d31]/75 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:border-white/8 [[data-glass-tone=dark]_&]:bg-[#2c2d31]/75";
function GlassMarker({ children, variant = "line", sticky = false, tone = "neutral", icon, action, className = "", ...rest }) {
	const has = (what) => new RegExp(`(^|\\s)!?-?(${what})-`).test(className);
	const room = has("m|my|mt|mb") ? "" : "my-4";
	const ink = tone === "neutral" ? QUIET : TONE[tone].text;
	const words = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "me-1.5 inline-flex align-[-0.15em] [&_svg]:size-3.5",
			children: icon
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 61,
			columnNumber: 16
		}, this),
		children,
		action && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "ms-2",
			children: action
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 63,
			columnNumber: 18
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 60,
		columnNumber: 5
	}, this);
	if (sticky) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-marker": "sticky",
		"data-glass-skip": "",
		className: `pointer-events-none sticky z-1 flex justify-center ${has("top") ? "" : "top-2"} ${room} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `pointer-events-auto min-w-0 truncate px-3 text-[13px] leading-[26px] font-medium ${FROST_PILL} ${tone === "neutral" ? INK : ink}`,
			children: words
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 71,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 70,
		columnNumber: 7
	}, this);
	if (variant === "plain") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-marker": "",
		className: `text-center text-[13px] leading-5 text-balance wrap-anywhere ${ink} ${room} ${className}`,
		...rest,
		children: words
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 76,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSeparator, {
		"data-glass-marker": "",
		className: `${room} ${ink} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: tone === "neutral" ? "" : `font-medium ${ink}`,
			children: words
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 82,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 81,
		columnNumber: 5
	}, this);
}
/** A word that is pressed, in a line of small text: Undo, Show. (20 px to see, 44 to press. GlassMessage's and GlassAttachment's Try again, too.) */
function GlassMarkerAction({ children, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		"data-glass-pick": "",
		className: `relative shrink-0 cursor-pointer rounded-[6px] font-semibold before:absolute before:-inset-x-2 before:-inset-y-3 enabled:hover:underline disabled:cursor-not-allowed disabled:opacity-40 ${TONE.blue.text} ${FOCUS} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 91,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassMarker as n, GlassMarkerAction as r, FROST_PILL as t };
