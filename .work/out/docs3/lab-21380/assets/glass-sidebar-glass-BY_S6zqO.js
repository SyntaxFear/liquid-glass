import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Bicycle01Icon } from "./Bicycle01Icon-C4DeZ1Va.js";
import { t as Bus01Icon } from "./Bus01Icon-CjmX-Bh8.js";
import { t as Logout01Icon } from "./Logout01Icon-DWNU0bxM.js";
import { t as Settings01Icon } from "./Settings01Icon-q4JClYF4.js";
import { t as Train01Icon } from "./Train01Icon-Ci2zf92v.js";
import { t as Tree06Icon } from "./Tree06Icon-C_jqL3N2.js";
import { t as WalkingIcon } from "./WalkingIcon-BaQpoopw.js";
import { a as GlassMenuItem, m as GlassMenuTrigger, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { _ as GlassSidebarTrigger, a as GlassSidebarGroupContent, c as GlassSidebarMenu, d as GlassSidebarMenuItem, g as GlassSidebarRail, h as GlassSidebarProvider, i as GlassSidebarGroup, n as GlassSidebarContent, o as GlassSidebarGroupLabel, r as GlassSidebarFooter, t as GlassSidebar, u as GlassSidebarMenuButton } from "./glass-sidebar-BpCRfWIo.js";
//#region src/docs/demos/glass-sidebar-glass.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sidebar-glass.tsx";
var layers = [
	{
		name: "Trams",
		icon: Train01Icon
	},
	{
		name: "Buses",
		icon: Bus01Icon
	},
	{
		name: "Bicycles",
		icon: Bicycle01Icon
	},
	{
		name: "On foot",
		icon: WalkingIcon
	},
	{
		name: "Parks",
		icon: Tree06Icon
	}
];
var blocks = [
	[
		2,
		2,
		"#86c98f"
	],
	[
		1,
		1,
		"#f1c27a"
	],
	[
		2,
		1,
		"#e7e3da"
	],
	[
		3,
		2,
		"#6fb1e4"
	],
	[
		1,
		1,
		"#e98b75"
	],
	[
		2,
		1,
		"#e7e3da"
	],
	[
		1,
		2,
		"#e7e3da"
	],
	[
		2,
		2,
		"#e98b75"
	],
	[
		1,
		1,
		"#b69be0"
	],
	[
		2,
		1,
		"#e7e3da"
	],
	[
		3,
		1,
		"#6fb1e4"
	],
	[
		2,
		2,
		"#f1c27a"
	],
	[
		1,
		1,
		"#86c98f"
	],
	[
		2,
		1,
		"#e7e3da"
	],
	[
		2,
		2,
		"#86c98f"
	],
	[
		1,
		1,
		"#e98b75"
	],
	[
		2,
		2,
		"#e7e3da"
	],
	[
		1,
		1,
		"#6fb1e4"
	],
	[
		3,
		1,
		"#b69be0"
	],
	[
		2,
		1,
		"#e7e3da"
	],
	[
		1,
		1,
		"#f1c27a"
	],
	[
		2,
		1,
		"#e98b75"
	],
	[
		1,
		1,
		"#e7e3da"
	],
	[
		2,
		1,
		"#86c98f"
	]
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)("Trams");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarProvider, {
		storageKey: null,
		shortcut: null,
		className: "relative isolate h-[30rem] max-w-2xl overflow-hidden rounded-[36px] bg-[#f7f4ec] dark:bg-[#26292e]",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 -z-10 grid auto-rows-[4.5rem] grid-flow-dense grid-cols-8 gap-2.5 overflow-hidden dark:opacity-40",
				children: blocks.map(([span, tall, colour], i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
					gridColumn: `span ${span}`,
					gridRow: `span ${tall}`,
					background: colour
				} }, i, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebar, {
				variant: "glass",
				className: "w-59",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarContent, {
						"aria-label": "The map",
						className: "pt-3",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroupLabel, { children: "On the map" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 39,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenu, { children: layers.map(({ name, icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuButton, {
							current: name === at,
							onClick: () => setAt(name),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 45,
								columnNumber: 23
							}, this), name]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 21
						}, this) }, name, false, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 19
						}, this)) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 41,
							columnNumber: 15
						}, this) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 38,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarFooter, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuButton, {
							size: "lg",
							tooltip: "Aiko Tanaka",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
								name: "Aiko Tanaka",
								className: "size-8",
								"aria-hidden": true
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 58,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "Aiko Tanaka" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 59,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 57,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
						side: "top",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Settings01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 64,
							columnNumber: 17
						}, this), "Settings"] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Logout01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 17
						}, this), "Sign out"] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 62,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 55,
						columnNumber: 11
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 54,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarRail, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 74,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 flex-1 p-3",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarTrigger, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 77,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 76,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
