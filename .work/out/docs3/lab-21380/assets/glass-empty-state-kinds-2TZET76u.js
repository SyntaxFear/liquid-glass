import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassEmptyStateAction, t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-empty-state-kinds.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-empty-state-kinds.tsx";
var kinds = [
	{
		value: "empty",
		label: "Empty",
		title: "No messages",
		text: "When somebody writes to you, it is here.",
		action: "Write one"
	},
	{
		value: "search",
		label: "Search",
		title: "No stays in Omalo in January",
		text: "The road is closed until May. Try another valley, or later dates.",
		action: "Change the dates"
	},
	{
		value: "error",
		label: "Error",
		title: "The list did not load",
		text: "Something went wrong on our side. Your bookings are safe.",
		action: "Try again"
	},
	{
		value: "offline",
		label: "Offline",
		title: "You are offline",
		text: "The tickets you have opened before are still in your bag.",
		action: "Open the bag"
	},
	{
		value: "done",
		label: "Done",
		title: "Everything is packed",
		text: "Nothing is left on the list. The taxi comes at 6:40.",
		action: "Show the list"
	}
];
function Demo() {
	const [kind, setKind] = (0, import_react.useState)("search");
	const { title, text, action } = kinds.find(({ value }) => value === kind);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full flex-col items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
			size: "sm",
			options: kinds.map(({ value, label }) => ({
				value,
				label
			})),
			value: kind,
			onValueChange: setKind,
			"aria-label": "Why there is nothing"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
			kind,
			title,
			actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyStateAction, {
				variant: "quiet",
				children: action
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 70
			}, this),
			children: text
		}, kind, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
