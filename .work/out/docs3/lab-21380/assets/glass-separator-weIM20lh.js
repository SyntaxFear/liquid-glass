import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { C as LINE, F as QUIET } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/separator/separator.js
function settings(options) {
	return {
		orientation: options.orientation === "vertical" ? "vertical" : "horizontal",
		decorative: !!options.decorative
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/separator.js
var Separator = createParts(/* @__PURE__ */ definePrimitive({
	name: "separator",
	options: {
		orientation: "string",
		decorative: "boolean"
	},
	state: settings,
	sync: settings,
	api: () => ({}),
	slots: (slot) => ({ root: slot({
		role: (state) => state.decorative ? "none" : "separator",
		roles: ["none", "separator"],
		state: (state) => ({ orientation: state.orientation }),
		attrs: (state) => ({
			"aria-orientation": state.decorative ? void 0 : state.orientation,
			"data-orientation": state.orientation
		})
	}) }),
	agent: { shown: () => false }
}), { root: "div" }).Root;
//#endregion
//#region src/components/liquid-glass/glass-separator.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-separator.tsx";
/** All bevel, and lit along both edges: thin as it is, that is what it is seen by. */
var CLEAR = {
	bendMode: "bezel",
	bendDepth: 1,
	rimShine: 1
};
/** The rod before the glass draws, and for good without WebGL2. */
var ROD = "relative rounded-full border border-black/10 bg-white/50 backdrop-blur-md dark:border-white/15 dark:bg-white/20";
function GlassSeparator({ children, orientation = "horizontal", variant = "plain", inset = false, decorative = false, className = "", ...rest }) {
	const upright = orientation === "vertical";
	const glass = variant === "glass";
	const line = `${glass ? `${ROD} ${upright ? "w-[3px]" : "h-[3px]"}` : `${LINE} ${upright ? "w-px" : "h-px"}`}`;
	const place = `self-stretch ${upright ? "min-h-4" : ""} ${inset ? upright ? "my-2" : "mx-4" : ""}`;
	const half = `${line} flex-1 ${upright ? "min-h-2" : "min-w-4"}`;
	const rod = glass && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
		surface: "liquid",
		tint: .1,
		swell: false,
		optics: CLEAR
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 54,
		columnNumber: 24
	}, this);
	const host = glass ? { "data-glass-host": "" } : void 0;
	if (children == null || typeof children === "boolean" || children === "") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Separator, {
		orientation,
		decorative,
		className: `shrink-0 ${line} ${place} ${className}`,
		...host,
		...rest,
		children: rod
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 60,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex items-center gap-3 text-[13px] leading-5 ${upright ? "flex-col" : ""} ${place} ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Separator, {
				orientation,
				decorative,
				className: half,
				...host,
				children: rod
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 68,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `min-w-0 text-center text-balance wrap-anywhere [&_svg]:size-4 ${glass ? "font-medium" : QUIET}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 71,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: half,
				...host,
				children: rod
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 72,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 67,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSeparator as t };
