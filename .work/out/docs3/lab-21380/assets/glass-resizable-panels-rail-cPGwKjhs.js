import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as InboxIcon } from "./InboxIcon-Co30LIwK.js";
import { t as Invoice01Icon } from "./Invoice01Icon-CMS9U3mF.js";
import { t as UserGroupIcon } from "./UserGroupIcon-nMfP2UvJ.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { i as createResizableController, n as GlassResizablePanel, r as GlassResizablePanels, t as GlassResizableHandle } from "./glass-resizable-panels-IvGPJa2C.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/SidebarLeftIcon.js
var SidebarLeftIcon = [
	["path", {
		d: "M2 12C2 8.31087 2 6.4663 2.81382 5.15877C3.1149 4.67502 3.48891 4.25427 3.91891 3.91554C5.08116 3 6.72077 3 10 3H14C17.2792 3 18.9188 3 20.0811 3.91554C20.5111 4.25427 20.8851 4.67502 21.1862 5.15877C22 6.4663 22 8.31087 22 12C22 15.6891 22 17.5337 21.1862 18.8412C20.8851 19.325 20.5111 19.7457 20.0811 20.0845C18.9188 21 17.2792 21 14 21H10C6.72077 21 5.08116 21 3.91891 20.0845C3.48891 19.7457 3.1149 19.325 2.81382 18.8412C2 17.5337 2 15.6891 2 12Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M9.5 3L9.5 21",
		stroke: "currentColor",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M5 7H6M5 10H6",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/docs/demos/glass-resizable-panels-rail.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-resizable-panels-rail.tsx";
var pages = [
	{
		name: "Inbox",
		icon: InboxIcon
	},
	{
		name: "Calendar",
		icon: Calendar03Icon
	},
	{
		name: "Guests",
		icon: UserGroupIcon
	},
	{
		name: "Invoices",
		icon: Invoice01Icon
	}
];
function Demo() {
	const [panels] = (0, import_react.useState)(createResizableController);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "h-72 w-full max-w-xl text-sm leading-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanels, {
			controller: panels,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
					id: "harbour-pages",
					defaultSize: "184px",
					minSize: "144px",
					maxSize: 50,
					collapsible: true,
					collapsedSize: "56px",
					className: "p-1.5",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
						"aria-label": "Pages",
						children: pages.map(({ name, icon }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							"data-glass-item": "",
							href: "#harbour",
							"aria-current": i === 0 ? "page" : void 0,
							onClick: (event) => event.preventDefault(),
							className: "flex h-10 items-center gap-3 rounded-[14px] ps-[13px] font-medium transition-[background-color] duration-150 outline-none hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] aria-[current]:bg-current/10",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
								icon,
								size: 18,
								className: "shrink-0"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 28,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "truncate transition-opacity duration-150 in-data-collapsed:opacity-0",
								children: name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 29,
								columnNumber: 17
							}, this)]
						}, name, true, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizableHandle, {
					label: "Resize the pages",
					grabber: false
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassResizablePanel, {
					className: "flex flex-col items-start gap-4 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						className: "w-8 px-0!",
						"aria-label": "Fold the pages",
						onClick: () => panels.collapse("harbour-pages") || panels.expand("harbour-pages"),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: SidebarLeftIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 37,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 36,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-[17px] leading-6 font-semibold",
						children: "Inbox"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 opacity-70",
						children: "Four letters since this morning."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
