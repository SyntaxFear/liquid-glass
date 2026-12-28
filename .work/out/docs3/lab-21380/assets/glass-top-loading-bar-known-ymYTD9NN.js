import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as createLoadingBar, t as GlassTopLoadingBar } from "./glass-top-loading-bar-jWSTRdR2.js";
//#region src/docs/demos/glass-top-loading-bar-known.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-top-loading-bar-known.tsx";
var bar = createLoadingBar();
var photos = [
	"#0a5fd6",
	"#0f766e",
	"#b45309",
	"#7e22ce",
	"#be123c",
	"#15803d"
];
function Demo() {
	const [shown, setShown] = (0, import_react.useState)(photos.length);
	(0, import_react.useEffect)(() => {
		if (shown === photos.length) return;
		bar.start();
		return () => bar.done();
	}, [shown === photos.length]);
	(0, import_react.useEffect)(() => {
		if (shown === photos.length) return;
		if (shown) bar.set(shown / photos.length);
		const id = setTimeout(() => setShown(shown + 1), 420 + shown % 3 * 320);
		return () => clearTimeout(id);
	}, [shown]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative w-full overflow-hidden rounded-[20px] border border-black/10 bg-white p-2 dark:border-white/12 dark:bg-[#1c1d20]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTopLoadingBar, {
				controller: bar,
				color: "#ff2d55",
				label: "Loading photos",
				className: "absolute"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: "grid grid-cols-3 gap-2",
				children: photos.map((colour, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "aspect-square rounded-[12px] bg-current/5",
					children: i < shown && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block size-full rounded-[inherit] transition-opacity duration-200 starting:opacity-0",
						style: { background: colour }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 29
					}, this)
				}, colour, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setShown(0),
			children: "Load again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
