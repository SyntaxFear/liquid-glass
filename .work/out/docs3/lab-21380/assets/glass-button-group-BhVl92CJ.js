import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { gt as onlyChild, ot as hugs, wt as settled } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, i as GlassReveal, l as followGlass, o as GlassSwap, r as GlassLayer, s as OFF_AS_ONE, t as GLASS_REVEAL } from "./glass-layer-Cyo_Ij7I.js";
import { i as ToolbarSeparator, n as ToolbarButton, r as ToolbarGroup, t as Toolbar } from "./toolbar-B6tJPMeB.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
//#region src/components/liquid-glass/glass-button-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-button-group.tsx";
var GroupContext = (0, import_react.createContext)({
	size: "md",
	vertical: false
});
/** Whether a toolbar is around: the outermost group is the toolbar, the groups in it are its groups. */
var Bar = (0, import_react.createContext)(false);
/** The group's element: the toolbar itself, or a group of the toolbar it is nested in. */
function Frame({ children, orientation, disabled, loop, ...rest }) {
	if ((0, import_react.useContext)(Bar)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarGroup, {
		disabled,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 112,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toolbar, {
		orientation,
		disabled,
		loop,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar.Provider, {
			value: true,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 119,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 118,
		columnNumber: 5
	}, this);
}
var bodies = {
	sm: {
		pad: "p-0.25",
		tinted: "p-0.5",
		stacked: "rounded-[16px]"
	},
	md: {
		pad: "p-0.75",
		tinted: "p-1",
		stacked: "rounded-[20px]"
	},
	lg: {
		pad: "p-0.75",
		tinted: "p-1",
		stacked: "rounded-[24px]"
	}
};
var rules = {
	sm: "h-3.5",
	md: "h-4",
	lg: "h-5"
};
var items = {
	sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
	md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
};
var pads = {
	sm: 12,
	md: 14,
	lg: 18
};
/** The space between an item's icon and its word (px), as `items` has it. */
var gaps = {
	sm: 6,
	md: 8,
	lg: 8
};
/** How long a word a finger brought stays after the finger has lifted (ms). */
var TOUCH_HOLD = 1200;
var STACKED = {
	shadowOffset: .35,
	shadowSoftness: .35
};
var WHITE = "bg-white text-neutral-900";
var fallback = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function GlassButtonGroup({ children, orientation = "horizontal", size = "md", material: ownMaterial, surface, tint, backdrop, disabled, loop, tempo, bare = false, className = "", ...rest }) {
	const vertical = orientation === "vertical";
	const coloured = /(^|\s)!?bg-/.test(className);
	const material = ownMaterial ?? (coloured ? "tinted" : "clear");
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const glass = useGlassSurface(surface, tint === void 0 && !className.includes("--glass-tint") ? DEFAULT_SURFACE : "liquid");
	if (import_react.Children.toArray(children).some((child) => (0, import_react.isValidElement)(child) && settled(child.type) === GlassButtonGroup)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Frame, {
		orientation,
		disabled,
		loop,
		"data-glass-tempo": tempo,
		className: `inline-flex shrink-0 gap-2 ${OFF_AS_ONE} ${vertical ? "flex-col items-stretch" : "items-center"} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 7
	}, this);
	const white = material === "tinted" && !coloured ? WHITE : "";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : vertical ? bodies[size].stacked : "rounded-full";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Frame, {
		orientation,
		disabled,
		loop,
		"data-glass-host": bare ? void 0 : "",
		"data-glass-tempo": tempo,
		"data-glass-fill": popup && material === "tinted" ? "" : void 0,
		className: `inline-flex shrink-0 ${OFF_AS_ONE} ${vertical ? "flex-col items-stretch" : `items-center ${hugs(className)}`} font-semibold whitespace-nowrap select-none ${bare ? "" : `${corners} ${material === "clear" ? bodies[size].pad : bodies[size].tinted} ${fallback[material]} ${white}`} ${className}`,
		...rest,
		children: [!bare && (popup ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			tint
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 26
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			material,
			surface: glass,
			tint,
			backdrop,
			optics: vertical ? STACKED : void 0
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 75
		}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
			value: {
				size,
				vertical
			},
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 213,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 201,
		columnNumber: 5
	}, this);
}
/** One action of the group: a plain button that lies in the group's glass. */
function GlassButtonGroupItem({ children, asChild = false, reveal, className = "", type = "button", ...rest }) {
	const { size } = (0, import_react.useContext)(GroupContext);
	const bar = (0, import_react.useContext)(Bar);
	const classes = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${items[size]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`;
	const [open, setOpen] = (0, import_react.useState)(false);
	const closing = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => clearTimeout(closing.current), []);
	const opening = reveal !== void 0 && !asChild;
	const turn = (el, next, after = 0) => {
		clearTimeout(closing.current);
		const go = () => {
			setOpen(next);
			followGlass(el.closest("[role=\"toolbar\"]") ?? el.closest("[data-glass-host]") ?? el);
		};
		if (after) closing.current = window.setTimeout(go, after);
		else go();
	};
	const { onPointerEnter, onPointerLeave, onFocus, onBlur, style, ...plain } = rest;
	const reach = opening ? {
		"aria-label": reveal,
		...plain,
		style: {
			"--glass-gap": `${gaps[size]}px`,
			...style,
			paddingInline: `calc(${pads[size]}px * max(var(--glass-open, 0), ${open ? 1 : 0}))`
		},
		onPointerEnter: (event) => (onPointerEnter?.(event), turn(event.currentTarget, true)),
		onPointerLeave: (event) => (onPointerLeave?.(event), turn(event.currentTarget, false, event.pointerType === "touch" ? TOUCH_HOLD : 0)),
		onFocus: (event) => (onFocus?.(event), event.currentTarget.matches(":focus-visible") && turn(event.currentTarget, true)),
		onBlur: (event) => (onBlur?.(event), turn(event.currentTarget, false))
	} : rest;
	const shape = opening ? `transition-[padding] ${GLASS_REVEAL}` : "";
	const face = opening ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassReveal, {
		word: reveal,
		shown: open,
		keep: true,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 255,
		columnNumber: 5
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 259,
		columnNumber: 5
	}, this);
	if (bar) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarButton, {
		render: asChild ? onlyChild(children) : void 0,
		type,
		className: `${classes} ${shape} ${className}`,
		...reach,
		children: asChild ? void 0 : face
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 265,
		columnNumber: 7
	}, this);
	if (asChild) {
		const child = onlyChild(children);
		return (0, import_react.cloneElement)(child, {
			...rest,
			className: `${classes} ${child.props.className ?? ""} ${className}`
		});
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type,
		className: `${classes} ${shape} ${className}`,
		...reach,
		children: face
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 276,
		columnNumber: 5
	}, this);
}
/** A hairline between two items. It turns with the group. */
function GlassButtonGroupSeparator({ className = "" }) {
	const { size, vertical } = (0, import_react.useContext)(GroupContext);
	const bar = (0, import_react.useContext)(Bar);
	const line = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "separator",
		"aria-orientation": vertical ? "horizontal" : "vertical",
		className: `shrink-0 bg-current opacity-20 ${vertical ? "mx-2.5 my-0.5 h-px" : `mx-0.5 ${rules[size]} w-px`} ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 287,
		columnNumber: 5
	}, this);
	return bar ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarSeparator, { render: line }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 293,
		columnNumber: 16
	}, this) : line;
}
/** Text that is not a button: a unit, a count, a label for the items next to it. */
function GlassButtonGroupText({ children, className = "", ...rest }) {
	const { size } = (0, import_react.useContext)(GroupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `inline-flex shrink-0 items-center justify-center ${items[size]} font-medium opacity-70 ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 300,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassButtonGroupText as a, bodies as c, GlassButtonGroupSeparator as i, items as l, GlassButtonGroup as n, GroupContext as o, GlassButtonGroupItem as r, STACKED as s, Bar as t };
