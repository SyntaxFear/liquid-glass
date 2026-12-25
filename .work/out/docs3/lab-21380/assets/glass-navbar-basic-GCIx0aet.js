import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Compass01Icon } from "./Compass01Icon-DYG7b0fP.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassNavbarLink, i as GlassNavbarBrand, n as GlassNavbarAction, o as GlassNavbarLinks, r as GlassNavbarActions, t as GlassNavbar } from "./glass-navbar-BlfBV5Dg.js";
//#region src/docs/demos/glass-navbar-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-navbar-basic.tsx";
var sections = [
	{
		name: "Trips",
		line: "Four ways to spend a week in May.",
		cards: [
			[
				"Svaneti",
				"6 days on foot",
				"#0f766e"
			],
			[
				"Lofoten",
				"8 days by boat",
				"#0a5fd6"
			],
			[
				"Oaxaca",
				"5 days, all food",
				"#b45309"
			],
			[
				"Shikoku",
				"9 days by bicycle",
				"#be123c"
			],
			[
				"Puglia",
				"7 days by the sea",
				"#7e22ce"
			],
			[
				"Azores",
				"10 days, two islands",
				"#15803d"
			]
		]
	},
	{
		name: "Places",
		line: "Where our guides live.",
		cards: [
			[
				"Tbilisi",
				"14 guides",
				"#be123c"
			],
			[
				"Bergen",
				"6 guides",
				"#0f766e"
			],
			[
				"Kyoto",
				"9 guides",
				"#7e22ce"
			],
			[
				"Lisbon",
				"11 guides",
				"#b45309"
			],
			[
				"Cusco",
				"5 guides",
				"#15803d"
			],
			[
				"Hobart",
				"3 guides",
				"#0a5fd6"
			]
		]
	},
	{
		name: "Journal",
		line: "Written on the way.",
		cards: [
			[
				"Rain in Mestia",
				"Nino, 4 min",
				"#15803d"
			],
			[
				"The last ferry",
				"Ingrid, 6 min",
				"#7e22ce"
			],
			[
				"Nine kinds of mole",
				"Mateo, 5 min",
				"#0a5fd6"
			],
			[
				"Tyres and tea",
				"Haruka, 3 min",
				"#be123c"
			],
			[
				"Bread at five",
				"Chiara, 4 min",
				"#0f766e"
			],
			[
				"Whales, maybe",
				"Tiago, 7 min",
				"#b45309"
			]
		]
	}
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)("Trips");
	const { line, cards } = sections.find(({ name }) => name === at);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
			tabIndex: 0,
			role: "group",
			"aria-label": "The page",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbar, {
				skipTo: "#wayfare",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarBrand, {
						href: "#wayfare",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
							icon: Compass01Icon,
							strokeWidth: 2
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 13
						}, this), "Wayfare"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLinks, {
						"aria-label": "Wayfare",
						children: sections.map(({ name }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarLink, {
							href: "#wayfare",
							current: name === at,
							onClick: (event) => (event.preventDefault(), setAt(name)),
							children: name
						}, name, false, {
							fileName: _jsxFileName,
							lineNumber: 32,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarActions, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarAction, {
						variant: "solid",
						children: "Book"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				id: "wayfare",
				className: "scroll-mt-20 px-5 pt-7 pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-[28px] leading-9 font-semibold",
						children: at
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 text-[15px] text-neutral-600 dark:text-neutral-400",
						children: line
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
						className: "mt-5 grid grid-cols-2 gap-3",
						children: cards.map(([name, more, colour]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
							className: "flex h-36 flex-col justify-end rounded-2xl p-4 text-white",
							style: { background: colour },
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-[17px] leading-6 font-semibold",
								children: name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 47,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-sm",
								children: more
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 48,
								columnNumber: 17
							}, this)]
						}, name, true, {
							fileName: _jsxFileName,
							lineNumber: 46,
							columnNumber: 15
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 54,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
