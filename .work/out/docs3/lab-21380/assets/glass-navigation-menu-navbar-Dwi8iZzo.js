import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as BookOpen01Icon } from "./BookOpen01Icon-f_wmhLhW.js";
import { t as Camera01Icon } from "./Camera01Icon-BumqhV4Q.js";
import { t as Compass01Icon } from "./Compass01Icon-DYG7b0fP.js";
import { t as Tree06Icon } from "./Tree06Icon-C_jqL3N2.js";
import { t as UserGroupIcon } from "./UserGroupIcon-nMfP2UvJ.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { i as GlassNavbarBrand, n as GlassNavbarAction, r as GlassNavbarActions, t as GlassNavbar } from "./glass-navbar-BlfBV5Dg.js";
import { a as GlassNavigationMenuLink, i as GlassNavigationMenuItem, o as GlassNavigationMenuTrigger, r as GlassNavigationMenuContent, t as GlassNavigationMenu } from "./glass-navigation-menu-B_wvBdP6.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/GiftIcon.js
var GiftIcon = [
	["path", {
		d: "M4 11V15C4 18.2998 4 19.9497 5.02513 20.9749C6.05025 22 7.70017 22 11 22H13C16.2998 22 17.9497 22 18.9749 20.9749C20 19.9497 20 18.2998 20 15V11",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M3 9C3 8.25231 3 7.87846 3.20096 7.6C3.33261 7.41758 3.52197 7.26609 3.75 7.16077C4.09808 7 4.56538 7 5.5 7H18.5C19.4346 7 19.9019 7 20.25 7.16077C20.478 7.26609 20.6674 7.41758 20.799 7.6C21 7.87846 21 8.25231 21 9C21 9.74769 21 10.1215 20.799 10.4C20.6674 10.5824 20.478 10.7339 20.25 10.8392C19.9019 11 19.4346 11 18.5 11H5.5C4.56538 11 4.09808 11 3.75 10.8392C3.52197 10.7339 3.33261 10.5824 3.20096 10.4C3 10.1215 3 9.74769 3 9Z",
		stroke: "currentColor",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M6 3.78571C6 2.79949 6.79949 2 7.78571 2H8.14286C10.2731 2 12 3.7269 12 5.85714V7H9.21429C7.43908 7 6 5.56091 6 3.78571Z",
		stroke: "currentColor",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}],
	["path", {
		d: "M18 3.78571C18 2.79949 17.2005 2 16.2143 2H15.8571C13.7269 2 12 3.7269 12 5.85714V7H14.7857C16.5609 7 18 5.56091 18 3.78571Z",
		stroke: "currentColor",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "3"
	}],
	["path", {
		d: "M12 11L12 22",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "4"
	}]
];
//#endregion
//#region src/docs/demos/glass-navigation-menu-navbar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-navigation-menu-navbar.tsx";
var panels = [{
	word: "Visit",
	links: [
		{
			name: "The garden",
			line: "Open till dusk",
			icon: Tree06Icon
		},
		{
			name: "Walks",
			line: "Sundays, with Mateo",
			icon: Compass01Icon
		},
		{
			name: "Groups",
			line: "Up to forty people",
			icon: UserGroupIcon
		},
		{
			name: "Photographs",
			line: "Tripods before ten",
			icon: Camera01Icon
		}
	]
}, {
	word: "Shop",
	links: [{
		name: "Seeds",
		line: "Picked and dried here",
		icon: GiftIcon
	}, {
		name: "Books",
		line: "Ferns, mosses, one on rain",
		icon: BookOpen01Icon
	}]
}];
var beds = [
	["Ferns", "#166534"],
	["Magnolias", "#be185d"],
	["Irises", "#4338ca"],
	["Marigolds", "#c2410c"],
	["Blue poppies", "#0369a1"],
	["Camellias", "#9f1239"]
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)("Map");
	const go = (name) => ({
		href: "#garden",
		current: name === at,
		onClick: (event) => (event.preventDefault(), setAt(name))
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `h-[28rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
			tabIndex: 0,
			role: "group",
			"aria-label": "The page",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbar, {
				skipTo: "#garden",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarBrand, {
						href: "#garden",
						children: "Fern Hill"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenu, {
						"aria-label": "Fern Hill",
						children: [panels.map(({ word, links }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuTrigger, { children: word }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuContent, {
							className: links.length > 2 ? "w-80 sm:w-[27rem] sm:grid-cols-2" : "w-72",
							children: links.map(({ name, line, icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuLink, {
								...go(name),
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 47,
									columnNumber: 77
								}, this),
								description: line,
								children: name
							}, name, false, {
								fileName: _jsxFileName,
								lineNumber: 47,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 17
						}, this)] }, word, true, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 15
						}, this)), ["Map", "Join"].map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuItem, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavigationMenuLink, {
							...go(name),
							children: name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 17
						}, this) }, name, false, {
							fileName: _jsxFileName,
							lineNumber: 55,
							columnNumber: 15
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarActions, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarAction, {
						variant: "solid",
						children: "Tickets"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 61,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 60,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				id: "garden",
				className: "px-5 pt-7 pb-8",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "text-[28px] leading-9 font-semibold",
					children: at
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3",
					children: beds.map(([name, colour]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
						className: "flex h-56 items-end rounded-2xl p-4 text-[17px] font-semibold text-white",
						style: { background: colour },
						children: name
					}, name, false, {
						fileName: _jsxFileName,
						lineNumber: 68,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 66,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 64,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 75,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 37,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
