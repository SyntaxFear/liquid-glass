import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassSplitButton } from "./glass-split-button-GX1Fp0La.js";
//#region src/docs/demos/glass-split-button-remember.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-split-button-remember.tsx";
var ways = [
	{
		value: "merge",
		label: "Merge",
		description: "Keep all six commits, and add one that joins them."
	},
	{
		value: "squash",
		label: "Squash and merge",
		description: "Put the six commits into one."
	},
	{
		value: "rebase",
		label: "Rebase and merge",
		description: "Put the six commits on top of main, one by one."
	}
];
var wait = () => new Promise((done) => setTimeout(done, 1400));
function Demo() {
	const [merged, setMerged] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[21rem] w-full max-w-md flex-col items-center gap-4 pt-10",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSplitButton, {
			remember: true,
			"aria-label": "Merge",
			material: "tinted",
			className: "bg-[#1763e0] text-white",
			actions: ways,
			pendingLabel: "Merging",
			menuLabel: "How to merge",
			onAction: async (value) => {
				await wait();
				setMerged(ways.find((way) => way.value === value)?.label ?? "");
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-sm text-neutral-600 dark:text-neutral-400",
			children: merged ? `Done: ${merged}` : "Amina approved these changes"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
