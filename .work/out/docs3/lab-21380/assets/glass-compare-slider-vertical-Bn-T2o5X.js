import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassCompareSlider } from "./glass-compare-slider-C902au12.js";
//#region src/docs/demos/glass-compare-slider-vertical.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-compare-slider-vertical.tsx";
/** A flat plan where you would have an aerial photo: a riverside, before the park and with it. */
var plan = (ground, paths, extra) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 120 120"><path fill="${ground}" d="M0 0h120v120H0z"/><path fill="#6fb3cf" d="M70 0c-6 26 16 40 10 62s-20 34-12 58h28c-8-24 8-36 14-58S92 28 100 0z"/><path fill="none" stroke="${paths}" stroke-width="5" d="M0 30h73M0 88h70M34 0v120M88 62h32"/>${extra}</svg>`)}`;
var yard = plan("#d8d3c8", "#b7b0a3", "<path fill=\"#a59d8f\" d=\"M6 38h22v18H6zm34 0h26v14H40zm0 20h16v22H40zM6 62h14v18H6zm2-54h18v14H8zm34 0h20v14H42z\"/><path fill=\"#8d8577\" d=\"M6 38h22v4H6zm34 0h26v4H40zm0 20h16v4H40zM6 62h14v4H6zm2-54h18v4H8zm34 0h20v4H42zm62 14h12v20h-12zm0 56h12v26h-12z\"/>");
var park = plan("#a9c98f", "#efe6cf", "<path fill=\"#efe6cf\" d=\"M58 70a9 9 0 1 1-18 0 9 9 0 0 1 18 0\"/><path fill=\"#6fb3cf\" d=\"M53 70a4 4 0 1 1-8 0 4 4 0 0 1 8 0\"/><g fill=\"#5d8a4f\"><circle cx=\"12\" cy=\"44\" r=\"5\"/><circle cx=\"23\" cy=\"50\" r=\"6\"/><circle cx=\"10\" cy=\"56\" r=\"4\"/><circle cx=\"44\" cy=\"42\" r=\"5\"/><circle cx=\"58\" cy=\"46\" r=\"6\"/><circle cx=\"12\" cy=\"70\" r=\"6\"/><circle cx=\"24\" cy=\"78\" r=\"5\"/><circle cx=\"14\" cy=\"14\" r=\"6\"/><circle cx=\"26\" cy=\"20\" r=\"4\"/><circle cx=\"46\" cy=\"14\" r=\"6\"/><circle cx=\"60\" cy=\"20\" r=\"5\"/><circle cx=\"14\" cy=\"102\" r=\"6\"/><circle cx=\"26\" cy=\"108\" r=\"5\"/><circle cx=\"48\" cy=\"104\" r=\"6\"/><circle cx=\"108\" cy=\"24\" r=\"6\"/><circle cx=\"114\" cy=\"40\" r=\"4\"/><circle cx=\"106\" cy=\"84\" r=\"5\"/><circle cx=\"114\" cy=\"98\" r=\"6\"/></g>");
function Demo() {
	const [value, setValue] = (0, import_react.useState)(45);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col items-center gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCompareSlider, {
			orientation: "vertical",
			value,
			onValueChange: setValue,
			before: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				src: yard,
				alt: "The riverside with its warehouses"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 17
			}, this),
			after: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				src: park,
				alt: "The same place as a park"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 16
			}, this),
			beforeLabel: "2019",
			afterLabel: "Today",
			className: "aspect-square"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				onClick: () => setValue(100),
				children: "2019"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				onClick: () => setValue(0),
				children: "Today"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 39,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
