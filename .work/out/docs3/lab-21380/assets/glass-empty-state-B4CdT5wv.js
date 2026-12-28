import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, bt as ownWidth, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
//#region src/components/liquid-glass/glass-empty-state.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-empty-state.tsx";
/** The marks the kit's glyphs do not have: an empty tray, and a cloud with a line through it. */
var OWN = {
	empty: "M3.5 13.5 6 6.6A2 2 0 0 1 7.9 5.3h8.2A2 2 0 0 1 18 6.6l2.5 6.9v3.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2zh4.3a1 1 0 0 1 .9.5l.6 1.1a1 1 0 0 0 .9.5h3.6a1 1 0 0 0 .9-.5l.6-1.1a1 1 0 0 1 .9-.5h4.3",
	offline: "M9.4 6.1a5.6 5.6 0 0 1 8.1 4.1 4.1 4.1 0 0 1 2.7 6.7M15.4 18.5h-8a4.4 4.4 0 0 1-.8-8.8M4.5 4.5l15 15"
};
var KIND = {
	empty: { mark: "empty" },
	search: {
		mark: "search",
		role: "status"
	},
	error: {
		mark: "error",
		role: "alert"
	},
	offline: {
		mark: "offline",
		role: "status"
	},
	done: {
		mark: "check",
		role: "status"
	}
};
var SIZE = {
	sm: {
		sides: "px-4",
		room: "py-6",
		disc: "size-10 [&_svg]:size-5!",
		pen: 2,
		gap: "mt-3",
		title: "max-w-64 text-sm leading-5",
		text: "mt-0.5 max-w-64 text-[13px] leading-5",
		actions: "mt-3 gap-x-2 gap-y-3"
	},
	md: {
		sides: "px-6",
		room: "py-10",
		disc: "size-16 [&_svg]:size-7!",
		pen: 1.75,
		gap: "mt-5",
		title: "max-w-80 text-[17px] leading-6",
		text: "mt-1 max-w-80 text-[15px] leading-5.5",
		actions: "mt-5 gap-3"
	},
	lg: {
		sides: "px-6",
		room: "py-16",
		disc: "size-20 [&_svg]:size-9!",
		pen: 1.5,
		gap: "mt-6",
		title: "max-w-md text-[22px] leading-7",
		text: "mt-2 max-w-sm text-base leading-6",
		actions: "mt-6 gap-3"
	}
};
/** How it floats: three seconds up and three down, on half a sine. The glass goes with its host and is not drawn again for it. */
var FLOAT = "@keyframes glass-empty-state{from{translate:0 1.5px}to{translate:0 -1.5px}}";
var FLOATS = "motion-safe:animate-[glass-empty-state_3s_cubic-bezier(0.37,0,0.63,1)_infinite_alternate]";
var Size = (0, import_react.createContext)("md");
function GlassEmptyState({ kind = "empty", size = "md", icon, art, title, children, actions, className = "", ...rest }) {
	const { mark, role } = KIND[kind];
	const s = SIZE[size];
	const plain = size === "sm";
	const sign = icon ?? (mark === "empty" || mark === "offline" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": true,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: s.pen,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: OWN[mark] }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 98,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 97,
		columnNumber: 7
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: mark,
		strokeWidth: s.pen
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 101,
		columnNumber: 7
	}, this));
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const disc = `grid shrink-0 place-items-center rounded-full ${s.disc}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role,
		className: `flex ${ownWidth(className) ? "" : "w-full"} min-w-0 flex-col items-center justify-center text-center ${plain ? "" : INK} ${has("p|px") ? "" : s.sides} ${has("p|py") ? "" : s.room} ${className}`,
		...rest,
		children: [
			art ?? (plain ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `bg-current/8 ${disc}`,
				children: sign
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 109,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: FLOATS,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
					href: "glass-empty-state",
					precedence: "default",
					children: FLOAT
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					className: disc,
					children: sign
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 117,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 113,
				columnNumber: 11
			}, this)),
			title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `w-full font-semibold wrap-anywhere text-balance ${s.gap} ${s.title}`,
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 120,
				columnNumber: 17
			}, this),
			children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `w-full wrap-anywhere text-balance ${plain ? "opacity-70" : "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!"} ${title ? "" : s.gap} ${s.text}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 121,
				columnNumber: 20
			}, this),
			actions && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `flex max-w-full flex-wrap items-center justify-center ${s.actions}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Size.Provider, {
					value: size,
					children: actions
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 124,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 123,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 106,
		columnNumber: 5
	}, this);
}
/** What to do about it: a GlassButton of the size of the whole, and a GlassSoftButton in `sm`. */
function GlassEmptyStateAction({ variant = "solid", className = "", ...rest }) {
	const size = (0, import_react.useContext)(Size);
	const solid = variant === "solid";
	if (size === "sm") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		variant,
		className,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 29
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		size,
		material: solid ? "tinted" : "clear",
		className: `${solid ? TONE.blue.solid : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 137,
		columnNumber: 10
	}, this);
}
//#endregion
export { GlassEmptyStateAction as n, GlassEmptyState as t };
