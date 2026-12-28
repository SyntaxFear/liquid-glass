import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassSortableList, n as GlassSortableGroup } from "./glass-sortable-list-CjEZJ4-I.js";
//#region src/docs/demos/glass-sortable-list-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sortable-list-group.tsx";
var start = {
	left: [
		{
			value: "passports",
			label: "Passports"
		},
		{
			value: "charger",
			label: "Phone charger"
		},
		{
			value: "coat",
			label: "Rain coat"
		},
		{
			value: "book",
			label: "A long book"
		}
	],
	packed: [{
		value: "socks",
		label: "Six pairs of socks"
	}, {
		value: "soap",
		label: "Soap"
	}]
};
function Demo() {
	const [lists, setLists] = (0, import_react.useState)(start);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid min-h-80 w-full max-w-lg content-start gap-6 sm:grid-cols-2 sm:gap-4",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableGroup, {
			lists,
			onListsChange: setLists,
			children: ["left", "packed"].map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					id: name,
					className: "px-5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400",
					children: name === "left" ? "To pack" : "In the bag"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableList, {
					name,
					"aria-labelledby": name,
					empty: name === "left" ? "All packed" : "Nothing yet"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
