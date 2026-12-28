import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Camera01Icon } from "./Camera01Icon-BumqhV4Q.js";
import { t as Location01Icon } from "./Location01Icon-nvPwHYzE.js";
import { t as Note01Icon } from "./Note01Icon-fecF-q_6.js";
import { t as Wallet01Icon } from "./Wallet01Icon-BTEsOU7U.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassFloatingActionButton } from "./glass-floating-action-button-B6iwqGvY.js";
//#region src/docs/demos/glass-floating-action-button-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-floating-action-button-basic.tsx";
var plan = [
	{
		time: "07:40",
		what: "Ferry to Naxos",
		where: "Pier 7, seats 14 and 15"
	},
	{
		time: "11:15",
		what: "Keys from Eleni",
		where: "Blue door, behind the bakery"
	},
	{
		time: "13:00",
		what: "Lunch at the harbour",
		where: "Table for five, outside"
	},
	{
		time: "16:30",
		what: "Walk to Portara",
		where: "Forty minutes, take water"
	}
];
function Demo() {
	const [added, setAdded] = (0, import_react.useState)("");
	const add = (what) => () => setAdded(what);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "h-[27rem] w-full max-w-sm overflow-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "px-5 pt-5 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "text-[17px] leading-6 font-semibold",
					children: "Saturday"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm opacity-70",
					children: added ? `${added} added` : "Four things planned"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: plan.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex gap-4 px-5 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "w-11 shrink-0 text-sm leading-6 tabular-nums opacity-70",
					children: item.time
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block leading-6 font-medium",
					children: item.what
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block text-sm opacity-70",
					children: item.where
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this)]
			}, item.time, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 11
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFloatingActionButton, {
				label: "Add",
				className: "absolute",
				material: "tinted",
				buttonClassName: "bg-[#0088ff] text-white dark:bg-[#0091ff]",
				actions: [
					{
						label: "Photo",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Camera01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 35
						}, this),
						onSelect: add("Photo")
					},
					{
						label: "Note",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Note01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 34
						}, this),
						onSelect: add("Note")
					},
					{
						label: "Place",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Location01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 46,
							columnNumber: 35
						}, this),
						onSelect: add("Place")
					},
					{
						label: "Expense",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Wallet01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 47,
							columnNumber: 37
						}, this),
						onSelect: add("Expense")
					}
				]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
