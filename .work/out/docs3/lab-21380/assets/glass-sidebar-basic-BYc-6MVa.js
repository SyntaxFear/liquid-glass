import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as InboxIcon } from "./InboxIcon-Co30LIwK.js";
import { t as Invoice01Icon } from "./Invoice01Icon-CMS9U3mF.js";
import { t as Route01Icon } from "./Route01Icon-CVg-bvMx.js";
import { t as Settings01Icon } from "./Settings01Icon-q4JClYF4.js";
import { t as UserGroupIcon } from "./UserGroupIcon-nMfP2UvJ.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { _ as GlassSidebarTrigger, a as GlassSidebarGroupContent, c as GlassSidebarMenu, d as GlassSidebarMenuItem, f as GlassSidebarMenuSub, g as GlassSidebarRail, h as GlassSidebarProvider, i as GlassSidebarGroup, l as GlassSidebarMenuBadge, m as GlassSidebarMenuSubItem, n as GlassSidebarContent, o as GlassSidebarGroupLabel, p as GlassSidebarMenuSubButton, r as GlassSidebarFooter, s as GlassSidebarHeader, t as GlassSidebar, u as GlassSidebarMenuButton } from "./glass-sidebar-BpCRfWIo.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/CargoShipIcon.js
var CargoShipIcon = [
	["path", {
		d: "M2 21.494C3.2945 21.5899 4.38367 20.5 5.33333 20.5C6.283 20.5 7.82473 21.5053 8.66667 21.494C9.67699 21.5025 10.8604 20.5 12 20.5C13.1396 20.5 14.323 21.5025 15.3333 21.494C16.6278 21.5899 17.717 20.5 18.6667 20.5C19.6163 20.5 21.1581 21.5053 22 21.494",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M6 20.5C4.58214 18.7336 3.58286 16.4728 3.15734 15.2748C3.0224 14.8949 2.95494 14.705 3.03329 14.5234C3.11163 14.3419 3.30377 14.2568 3.68803 14.0866L11.1772 10.7692C11.5824 10.5897 11.785 10.5 12 10.5C12.215 10.5 12.4176 10.5897 12.8228 10.7692L20.312 14.0866C20.6962 14.2568 20.8884 14.3419 20.9667 14.5234C21.0451 14.705 20.9776 14.8949 20.8427 15.2748C20.4171 16.4728 19.4179 18.7336 18 20.5",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M6 13L6.21591 10.1932C6.35068 8.44115 6.41807 7.56511 6.99316 7.03256C7.56826 6.5 8.44688 6.5 10.2041 6.5H13.7959C15.5531 6.5 16.4317 6.5 17.0068 7.03256C17.5819 7.56511 17.6493 8.44115 17.7841 10.1932L18 13",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}],
	["path", {
		d: "M8.5 6.5L8.67151 5.1279C8.82792 3.87661 8.90613 3.25097 9.33147 2.87548C9.75681 2.5 10.3873 2.5 11.6483 2.5H12.3517C13.6127 2.5 14.2432 2.5 14.6685 2.87548C15.0939 3.25097 15.1721 3.87661 15.3285 5.1279L15.5 6.5",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "3"
	}]
];
//#endregion
//#region src/docs/demos/glass-sidebar-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sidebar-basic.tsx";
var work = [
	{
		name: "Inbox",
		icon: InboxIcon,
		count: 12
	},
	{
		name: "Calendar",
		icon: Calendar03Icon
	},
	{
		name: "Routes",
		icon: Route01Icon,
		routes: [
			"Porto to Bergen",
			"Batumi to Varna",
			"Kobe to Busan"
		]
	}
];
var office = [
	{
		name: "Crew",
		icon: UserGroupIcon
	},
	{
		name: "Invoices",
		icon: Invoice01Icon,
		count: 3
	},
	{
		name: "Settings",
		icon: Settings01Icon
	}
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)("Inbox");
	const page = (name) => ({
		href: "#harbour",
		current: name === at,
		onClick: (event) => (event.preventDefault(), setAt(name))
	});
	const links = (list) => list.map(({ name, icon, count, routes }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuItem, {
		collapsible: !!routes,
		defaultOpen: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuButton, {
				...page(name),
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 11
				}, this), name]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this),
			count && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuBadge, { children: count }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 19
			}, this),
			routes && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuSub, { children: routes.map((route) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuSubItem, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuSubButton, {
				...page(route),
				children: route
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 17
			}, this) }, route, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 15
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this)
		]
	}, name, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 7
	}, this));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarProvider, {
		storageKey: "harbour-sidebar",
		className: "h-[34.5rem] max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebar, {
			className: "w-60",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuButton, {
					size: "lg",
					href: "#harbour",
					onClick: (event) => event.preventDefault(),
					tooltip: "Harbour",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#1e6ef4] text-white",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
							icon: CargoShipIcon,
							size: 18
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 50,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "font-semibold",
						children: "Harbour"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 53,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 11
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarContent, {
					"aria-label": "Harbour",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenu, { children: links(work) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 57,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroup, {
						collapsible: true,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroupLabel, { children: "Office" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 59,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenu, { children: links(office) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 61,
							columnNumber: 15
						}, this) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 56,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarFooter, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarMenuButton, {
					size: "lg",
					tooltip: "Ines Duarte",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
						name: "Ines Duarte",
						className: "size-8",
						"aria-hidden": true
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 leading-[18px]",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "block truncate",
							children: "Ines Duarte"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 69,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "block truncate text-xs font-normal opacity-70",
							children: "Porto, day shift"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 70,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 68,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 66,
					columnNumber: 11
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 65,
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
			lineNumber: 47,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			id: "harbour",
			className: "min-w-0 flex-1 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSidebarTrigger, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 77,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "px-3 pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "truncate text-[22px] leading-7 font-semibold",
					children: at
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 79,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"aria-hidden": true,
					className: "mt-5 flex flex-col gap-3",
					children: [
						72,
						100,
						88,
						94
					].map((width) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "h-3 rounded-full bg-current/10",
						style: { width: `${width}%` }
					}, width, false, {
						fileName: _jsxFileName,
						lineNumber: 82,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 80,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 78,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 76,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 46,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
