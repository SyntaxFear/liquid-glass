import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassEditableText } from "./glass-editable-text-5o8FCqru.js";
//#region src/docs/demos/glass-editable-text-save.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-editable-text-save.tsx";
var start = [
	{
		id: 1,
		name: "Tickets",
		count: 4
	},
	{
		id: 2,
		name: "Places to stay",
		count: 7
	},
	{
		id: 3,
		name: "Packing",
		count: 12
	}
];
/** What your server would do: it takes a moment, and refuses a name that is there already. */
var rename = (names, next) => new Promise((done, refuse) => setTimeout(() => names.includes(next) ? refuse(/* @__PURE__ */ new Error(`There is a “${next}” already`)) : done(), 1200));
function Demo() {
	const [lists, setLists] = (0, import_react.useState)(start);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "flex w-full max-w-xs flex-col gap-5 text-neutral-900 dark:text-white",
		children: lists.map(({ id, name, count }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: "flex items-baseline justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEditableText, {
				label: "List name",
				required: true,
				className: "min-w-0 text-lg leading-7 font-medium",
				value: name,
				onSave: async (next) => {
					await rename(lists.filter((list) => list.id !== id).map((list) => list.name), next);
					setLists((was) => was.map((list) => list.id === id ? {
						...list,
						name: next
					} : list));
				},
				errorLabel: (error) => error.message
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "text-sm text-neutral-600 tabular-nums dark:text-neutral-400",
				children: count
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 11
			}, this)]
		}, id, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
