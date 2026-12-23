import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { Et as softButton, et as giveWay, gt as onlyChild } from "./glass-parts-DyUxHPok.js";
import { f as offProps, o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-soft-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-soft-button.tsx";
/** The same text, or the same element: its type, its key, and which icon it is (`name` of Glyph, `icon` of an icon set). Only what React would build anew, or another icon, is something else. */
function isSame(a, b) {
	if (!(0, import_react.isValidElement)(a) || !(0, import_react.isValidElement)(b)) return Object.is(a, b);
	return a.type === b.type && a.key === b.key && a.props.name === b.props.name && a.props.icon === b.props.icon;
}
function GlassSoftButton({ size = "md", variant = "quiet", iconOnly = false, asChild = false, className = "", type = "button", children, ...rest }) {
	if (asChild) {
		const child = onlyChild(children);
		const { disabled, ...others } = rest;
		return (0, import_react.cloneElement)(child, {
			...others,
			...offProps(child, disabled),
			"data-glass-pick": "",
			className: `${giveWay(`${child.props.className ?? ""} ${className}`, softButton(size, variant, iconOnly))} ${child.props.className ?? ""} ${className}`
		});
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		"data-glass-pick": "",
		type,
		className: `${giveWay(className, softButton(size, variant, iconOnly))} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, {
			same: isSame,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSoftButton as t };
