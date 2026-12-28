import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { i as GlassReadMore } from "./glass-collapsible-BhK0caA1.js";
//#region src/docs/demos/glass-collapsible-read-more.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-collapsible-read-more.tsx";
var reviews = [{
	name: "Tariq Aziz",
	stay: "Stayed in May",
	text: "We came for two nights and stayed for five. The rooms look over the harbour, and from six in the morning you can watch the boats come in with the night’s catch. Breakfast is on the roof when the wind allows it: bread from the corner, white cheese, and tomatoes that taste of something. The stairs are steep and there is no lift, so pack light or ask Ines at the desk, who will carry more than you can. If you sleep lightly, take a room at the back."
}, {
	name: "Mei Chen",
	stay: "Stayed in April",
	text: "Quiet, clean, and five minutes from the ferry. We would come back."
}];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "flex w-full max-w-md flex-col gap-7 text-neutral-900 dark:text-white",
		children: reviews.map(({ name, stay, text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: "flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-3 text-sm leading-5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
					name,
					"aria-hidden": true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "font-medium",
					children: name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-neutral-600 dark:text-neutral-400",
					children: stay
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReadMore, {
				lines: 3,
				className: "text-[15px] leading-6",
				children: text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this)]
		}, name, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
