import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as moveTreeItem, r as renameTreeItem, t as GlassTreeView } from "./glass-tree-view-D9IJ1QwJ.js";
//#region src/docs/demos/glass-tree-view-move.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tree-view-move.tsx";
var outline = [
	{
		value: "opening",
		label: "Opening",
		children: [{
			value: "harbour",
			label: "The harbour at five"
		}, {
			value: "letter",
			label: "A letter nobody signed"
		}]
	},
	{
		value: "crossing",
		label: "The crossing",
		children: [{
			value: "storm",
			label: "Storm"
		}, {
			value: "radio",
			label: "What the radio said"
		}]
	},
	{
		value: "ending",
		label: "Ending",
		children: []
	},
	{
		value: "cut",
		label: "Scenes cut for now"
	}
];
function Demo() {
	const [items, setItems] = (0, import_react.useState)(outline);
	const [scene, setScene] = (0, import_react.useState)("letter");
	const [renaming, setRenaming] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-72 flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTreeView, {
			"aria-label": "Outline",
			items,
			value: scene,
			onValueChange: setScene,
			defaultExpanded: ["opening", "crossing"],
			onMove: (value, to) => setItems(moveTreeItem(items, value, to)),
			onRename: (value, label) => setItems(renameTreeItem(items, value, label)),
			renaming,
			onRenamingChange: setRenaming,
			className: "h-80"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			disabled: !scene,
			onClick: () => setRenaming(scene),
			children: "Rename"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
