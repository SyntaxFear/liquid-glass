import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { C as LINE, F as QUIET, Ht as useWritten, R as ROW_CORNERS, Vt as useValue, a as EASE, bt as ownWidth, d as FOCUS_INSIDE, f as FRAMED, g as Glyph, gt as onlyChild, q as TURNS } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, u as joined } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { r as slideMark } from "./glass-listbox-DnQ1YnyE.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as FOLD_QUICK } from "./glass-alert-ZK55O8LC.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { t as useShortcut } from "./shortcuts-CptE15JN.js";
import { n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { i as GlassSheetContent, s as GlassSheetTitle, t as GlassSheet } from "./glass-sheet-7kiybLDJ.js";
//#region src/components/liquid-glass/glass-sidebar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-sidebar.tsx";
var SidebarContext = (0, import_react.createContext)(null);
var useAround = () => {
	const sidebar = (0, import_react.useContext)(SidebarContext);
	if (!sidebar) throw new Error("useGlassSidebar and GlassSidebar’s parts stand in a <GlassSidebarProvider>.");
	return sidebar;
};
/** The sidebar around: its state, and what changes it. */
var useGlassSidebar = useAround;
var never = () => () => {};
/** What is kept in the browser: `open`, `folded`, or nothing (never asked, a private window). */
var read = (key) => {
	try {
		return key && localStorage.getItem(key);
	} catch {
		return null;
	}
};
var keep = (key, open) => {
	try {
		if (key) localStorage.setItem(key, open ? "open" : "folded");
	} catch {}
};
/** Run by the browser as it reads the page, on the element it is written in: folded last time, it is folded from the first paint. */
var WAS = `try{var s=document.currentScript.parentNode,k=localStorage.getItem(s.dataset.glassSidebar);if(k)s.toggleAttribute('data-sidebar-folded',k==='folded')}catch(e){}`;
var PHONE = "(width < 48rem)";
var onPhone = (listener) => {
	const media = matchMedia(PHONE);
	media.addEventListener("change", listener);
	return () => media.removeEventListener("change", listener);
};
function GlassSidebarProvider({ children, open: given, defaultOpen = true, onOpenChange, storageKey = "glass-sidebar", shortcut = "mod+b", className = "", ...rest }) {
	const kept = (0, import_react.useSyncExternalStore)(never, () => read(storageKey), () => null);
	const [own, setOwn] = (0, import_react.useState)(null);
	const open = given ?? (own?.key === storageKey ? own.open : kept ? kept === "open" : defaultOpen);
	const [openMobile, setOpenMobile] = (0, import_react.useState)(false);
	const isMobile = (0, import_react.useSyncExternalStore)(onPhone, () => matchMedia(PHONE).matches, () => false);
	if (openMobile && !isMobile) setOpenMobile(false);
	const told = (0, import_react.useRef)(onOpenChange);
	told.current = onOpenChange;
	const setOpen = (0, import_react.useCallback)((next) => {
		setOwn({
			key: storageKey,
			open: next
		});
		told.current?.(next);
	}, [storageKey]);
	(0, import_react.useEffect)(() => {
		if (own) keep(storageKey, open);
	}, [
		own,
		open,
		storageKey
	]);
	const yours = given !== void 0;
	const sidebar = (0, import_react.useMemo)(() => ({
		state: open ? "expanded" : "collapsed",
		open,
		setOpen,
		openMobile,
		setOpenMobile,
		isMobile,
		toggleSidebar: () => isMobile ? setOpenMobile((was) => !was) : setOpen(!open),
		storageKey: yours ? null : storageKey
	}), [
		open,
		setOpen,
		openMobile,
		isMobile,
		yours,
		storageKey
	]);
	const root = (0, import_react.useRef)(null);
	useShortcut(shortcut, sidebar.toggleSidebar, {
		layer: root,
		when: () => !document.activeElement?.isContentEditable,
		description: "Toggle sidebar"
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SidebarContext.Provider, {
		value: sidebar,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: root,
			className: `flex ${ownWidth(className) ? "" : "w-full"} ${/(^|\s)!?(min-)?h-/.test(className) ? "" : "min-h-svh"} ${className}`,
			...rest,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 229,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 228,
		columnNumber: 5
	}, this);
}
var PlaceContext = (0, import_react.createContext)(null);
var usePlace = () => {
	const place = (0, import_react.useContext)(PlaceContext);
	if (!place) throw new Error("GlassSidebar’s parts stand in a <GlassSidebar>.");
	return place;
};
/**
* Its width, open and folded. The icons keep their place on the way: 12 px of room, then 11 px in a row
* 40 px wide that is as wide as the panel lets it be. Glass has its 12 px from the edge besides.
*/
var WIDTH = {
	plain: {
		open: "w-64",
		folded: "data-[sidebar-folded]:w-16"
	},
	glass: {
		open: "w-67",
		folded: "data-[sidebar-folded]:w-19"
	}
};
/** What is not the icon of its row: it fades and is cut, and never wraps. */
var NAMES = "in-data-[sidebar-folded]:opacity-0! transition-opacity duration-150";
/** The picture its glass has of the page is wide enough for the glass at both widths. */
var SLACK = { x: 200 };
/** The highlight goes from the row it was on to the one it is on now, as Listbox's does. Each row has its own, so a group that folds above takes it along. */
function useHighlight() {
	const last = (0, import_react.useRef)(null);
	return (0, import_react.useCallback)((mark) => {
		const from = last.current;
		if (!mark || from?.mark === mark) return;
		last.current = { mark };
		if (!from?.mark.isConnected || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		last.current.slide = slideMark(mark, from.mark, from.slide);
	}, []);
}
function GlassSidebar({ children, label = "Sidebar", side = "start", variant = "plain", className = "", ...rest }) {
	const { open, openMobile, setOpenMobile, storageKey } = useAround();
	const root = (0, import_react.useRef)(null);
	const written = useWritten();
	const [controller] = (0, import_react.useState)(createTooltipController);
	const [name, about] = (0, import_react.useState)("");
	const tip = (0, import_react.useMemo)(() => ({
		controller,
		about
	}), [controller]);
	const [here, there] = [useHighlight(), useHighlight()];
	const panel = (0, import_react.useMemo)(() => ({
		sheet: false,
		folded: !open,
		arrive: here,
		tip
	}), [
		open,
		here,
		tip
	]);
	const sheet = (0, import_react.useMemo)(() => ({
		sheet: true,
		folded: false,
		arrive: there,
		tip
	}), [there, tip]);
	(0, import_react.useLayoutEffect)(() => {
		if (root.current) followGlass(root.current);
	}, [open]);
	const glass = variant === "glass";
	const width = WIDTH[variant];
	const inside = "sticky flex flex-col";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-glass-sidebar": storageKey ?? "",
		"data-sidebar-folded": open ? void 0 : "",
		"data-side": side,
		suppressHydrationWarning: true,
		className: `group/sidebar relative shrink-0 transition-[width] max-md:hidden ${EASE} ${ownWidth(className) ? "" : width.open} ${width.folded} ${side === "end" ? "order-1" : ""} ${glass ? `py-3 ${side === "end" ? "pe-3" : "ps-3"}` : ""} ${className}`,
		...rest,
		children: [
			written && storageKey && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", { dangerouslySetInnerHTML: { __html: WAS } }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 301,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlaceContext.Provider, {
				value: panel,
				children: glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					slack: SLACK,
					tintAmount: "tinted",
					className: `${inside} [--glass-card-blur:16px]! top-3 h-[calc(100svh-1.5rem)] max-h-full rounded-[26px]`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 306,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
					slack: SLACK,
					className: `${inside} top-0 h-svh max-h-full rounded-none`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 311,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 303,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
				controller,
				type: "description",
				disabled: open,
				delay: 200,
				children: name && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, {
					side: side === "end" ? "start" : "end",
					sideOffset: 14,
					children: name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 316,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 314,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 289,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheet, {
		side,
		open: openMobile,
		onOpenChange: setOpenMobile,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetContent, {
			"data-sidebar-sheet": "",
			className: "w-[min(20rem,calc(100%-3rem))]! gap-0! p-0!",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTitle, {
				className: "sr-only",
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 324,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlaceContext.Provider, {
				value: sheet,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 325,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 323,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 322,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 288,
		columnNumber: 5
	}, this);
}
/** At the top: the app's name, a switch between workspaces, a search. It stays while the rest scrolls. */
function GlassSidebarHeader({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex shrink-0 flex-col gap-2 overflow-clip p-3 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 334,
		columnNumber: 10
	}, this);
}
/** At the foot: who is signed in. It stays while the rest scrolls. */
function GlassSidebarFooter({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `mt-auto flex shrink-0 flex-col gap-2 overflow-clip p-3 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 339,
		columnNumber: 10
	}, this);
}
/** The links, a `<nav>` that scrolls when there are more than fit. Name it with `aria-label`. */
function GlassSidebarContent({ className = "", "aria-label": label = "Main", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		"aria-label": label,
		className: `flex min-h-0 flex-1 flex-col gap-3 overflow-x-clip overflow-y-auto px-3 py-1 ${NO_BARS} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 347,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { className: "in-data-[sidebar-folded]:hidden" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 348,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 346,
		columnNumber: 5
	}, this);
}
var useFolds = ({ collapsible = false, open, defaultOpen, onOpenChange }, first) => {
	const id = (0, import_react.useId)();
	const [is, set] = useValue(open, defaultOpen ?? first, onOpenChange);
	return (0, import_react.useMemo)(() => ({
		id,
		collapsible,
		open: !collapsible || is,
		toggle: () => set(!is)
	}), [
		id,
		collapsible,
		is,
		set
	]);
};
/** What a group or an item folds: Alert's `FOLD_QUICK`. It is cut only while it is on its way, or the highlight could not slide in or out of it. */
function Folding({ id, open, folded = false, children }) {
	const shown = open && !folded;
	const root = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (!shown && root.current?.contains(document.activeElement)) root.current.parentElement?.closest("li,[role=group]")?.querySelector("a[href],button")?.focus();
	}, [shown]);
	const [moves, setMoves] = (0, import_react.useState)(false);
	const [was, setWas] = (0, import_react.useState)(shown);
	if (was !== shown) {
		setWas(shown);
		setMoves(true);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		id,
		"data-folded": open ? void 0 : "",
		inert: !shown,
		onTransitionEnd: (event) => event.target === event.currentTarget && event.propertyName !== "opacity" && setMoves(false),
		className: FOLD_QUICK,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `min-h-0 ${moves || !shown ? "overflow-clip" : ""}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 393,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 384,
		columnNumber: 5
	}, this);
}
var GroupContext = (0, import_react.createContext)({
	id: "",
	label: "",
	name: () => {},
	collapsible: false,
	open: true,
	toggle: () => {}
});
/** Links that belong together, under a GlassSidebarGroupLabel. */
function GlassSidebarGroup({ collapsible, open, defaultOpen, onOpenChange, children, className = "", ...rest }) {
	const fold = useFolds({
		collapsible,
		open,
		defaultOpen,
		onOpenChange
	}, true);
	const [named, name] = (0, import_react.useState)();
	const group = (0, import_react.useMemo)(() => ({
		...fold,
		label: `${fold.id}label`,
		name
	}), [fold]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupContext.Provider, {
		value: group,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "group",
			"aria-labelledby": named,
			className: `relative ${className}`,
			...rest,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 408,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 407,
		columnNumber: 5
	}, this);
}
/** The name of a group; a button that folds it, where the group is `collapsible`. Folded, the sidebar has a hairline in its place, which is still that button. */
function GlassSidebarGroupLabel({ children, className = "", ...rest }) {
	const { id, label: own, name, collapsible, open, toggle } = (0, import_react.useContext)(GroupContext);
	const label = rest.id ?? own;
	(0, import_react.useLayoutEffect)(() => (name(label), () => name(void 0)), [name, label]);
	const look = `relative flex h-8 w-full items-center ps-[11px] pe-3 text-start text-xs font-medium whitespace-nowrap ${className}`;
	const words = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `min-w-0 truncate ${QUIET} ${NAMES}`,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 421,
		columnNumber: 17
	}, this);
	const line = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `absolute inset-x-2 top-1/2 h-px opacity-0 transition-opacity duration-150 in-data-[sidebar-folded]:opacity-100 ${LINE}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 422,
		columnNumber: 16
	}, this);
	if (!collapsible) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		id: label,
		className: look,
		...rest,
		children: [words, line]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 425,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		"data-glass-item": "",
		id: label,
		"aria-expanded": open,
		"aria-controls": id,
		className: `cursor-pointer ${ROW_CORNERS} transition-[background-color] duration-150 hover:bg-current/10 ${look} ${FOCUS_INSIDE}`,
		...rest,
		onClick: (event) => {
			rest.onClick?.(event);
			toggle();
		},
		children: [
			words,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "chevron-down",
				className: `ms-auto opacity-60 transition-[rotate,opacity] in-data-[sidebar-folded]:opacity-0 duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "" : "-rotate-90 rtl:rotate-90"}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 446,
				columnNumber: 7
			}, this),
			line
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 432,
		columnNumber: 5
	}, this);
}
/** What a group holds: a GlassSidebarMenu. */
function GlassSidebarGroupContent({ children, ...rest }) {
	const { id, open } = (0, import_react.useContext)(GroupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Folding, {
		id,
		open,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...rest,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 457,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 456,
		columnNumber: 5
	}, this);
}
var ItemContext = (0, import_react.createContext)({
	id: "",
	collapsible: false,
	open: true,
	toggle: () => {},
	holds: false,
	claim: () => () => {}
});
/** A list of links: a GlassSidebarMenuItem each. */
function GlassSidebarMenu({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: `flex flex-col gap-0.5 ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 468,
		columnNumber: 10
	}, this);
}
/** One of them: a GlassSidebarMenuButton, with a GlassSidebarMenuBadge and a GlassSidebarMenuSub where it has them. */
function GlassSidebarMenuItem({ collapsible, open, defaultOpen, onOpenChange, className = "", ...rest }) {
	const fold = useFolds({
		collapsible,
		open,
		defaultOpen,
		onOpenChange
	}, false);
	const [holds, setHolds] = (0, import_react.useState)(false);
	const claim = (0, import_react.useCallback)(() => (setHolds(true), () => setHolds(false)), []);
	const item = (0, import_react.useMemo)(() => ({
		...fold,
		holds,
		claim
	}), [
		fold,
		holds,
		claim
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ItemContext.Provider, {
		value: item,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			className: `group/item relative ${className}`,
			...rest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 480,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 479,
		columnNumber: 5
	}, this);
}
/** The highlight of a row, under it. Seen where `on`; on its way to another row it is that row's own. */
function Mark({ on, tall }) {
	const { arrive } = usePlace();
	const mark = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (on) arrive(mark.current);
	}, [on, arrive]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: mark,
		"aria-hidden": true,
		"data-sidebar-mark": "",
		className: `pointer-events-none absolute inset-x-0 top-0 ${ROW_CORNERS} ${FRAMED} bg-current/10 ${tall} ${on ? "" : "opacity-0"}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 492,
		columnNumber: 10
	}, this);
}
/** Heights: 40 px beside a page, 44 in the sheet of a phone. (`size="lg"`: 48.) */
var TALL = {
	md: "h-10 in-data-[sidebar-sheet]:h-11",
	lg: "h-12",
	sub: "h-8 in-data-[sidebar-sheet]:h-11"
};
var ROW = `relative flex w-full cursor-pointer items-center overflow-clip ${ROW_CORNERS} text-start font-medium aria-[current]:font-semibold whitespace-nowrap select-none transition-[background-color] duration-150 not-aria-[current]:not-disabled:not-aria-disabled:hover:bg-current/10 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 [&_svg]:shrink-0 ${FOCUS_INSIDE}`;
/** The words of a row in elements of their own, so that they can fade and be cut. */
var parted = (children) => import_react.Children.map(joined(children), (child) => typeof child === "string" || typeof child === "number" ? typeof child === "string" && !child.trim() ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "min-w-0 truncate",
	children: child
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 504,
	columnNumber: 9
}, void 0) : child);
/** One row: your element, a link, or a button. `also`: another part's props for the same element (the tooltip's), whose handlers run too. */
function Row({ asChild, children, href, disabled, also, more, ...props }) {
	const child = asChild ? onlyChild(children) : null;
	const own = child ?? (href === void 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		disabled
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 517,
		columnNumber: 46
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", { href: disabled ? void 0 : href }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 517,
		columnNumber: 93
	}, this));
	const refs = [
		child?.props.ref,
		props.ref,
		also?.ref
	];
	const ref = (0, import_react.useCallback)((el) => {
		for (const one of refs) if (typeof one === "function") one(el);
		else if (one) one.current = el;
	}, refs);
	const all = {
		"data-glass-item": "",
		...also,
		...props,
		ref,
		className: `${props.className} ${child?.props.className ?? ""}`
	};
	for (const name of /* @__PURE__ */ new Set([...Object.keys(also ?? {}), "onClick"])) {
		const heard = [
			child?.props[name],
			props[name],
			also?.[name]
		].filter((one) => typeof one === "function");
		if (/^on[A-Z]/.test(name) && heard.length > 1) all[name] = (event) => heard.forEach((one) => one(event));
	}
	if (disabled && (child || href !== void 0)) Object.assign(all, {
		"aria-disabled": true,
		tabIndex: -1,
		onClick: (event) => event.preventDefault()
	});
	return (0, import_react.cloneElement)(own, all, parted(child ? child.props.children : children), more);
}
/** A link or a button. In an item that is `collapsible` a button folds what is under it; a link keeps to its page and has a button for that beside it. */
function GlassSidebarMenuButton({ current, size = "md", tooltip, toggleLabel = "Toggle", className = "", onClick, ...rest }) {
	const id = (0, import_react.useId)();
	const { setOpen, setOpenMobile } = useGlassSidebar();
	const { sheet, folded, tip } = usePlace();
	const item = (0, import_react.useContext)(ItemContext);
	const popup = (0, import_react.useContext)(GlassPopupContext);
	const goes = rest.href !== void 0 || !!rest.asChild;
	const folds = item.collapsible && !goes;
	const press = (event) => {
		onClick?.(event);
		if ((goes || current !== void 0 && !folds) && sheet && !event.metaKey && !event.ctrlKey && !event.shiftKey) setOpenMobile(false);
		if (!folds || event.defaultPrevented) return;
		if (folded) setOpen(true);
		if (!folded || !item.open) item.toggle();
	};
	const chevron = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: "chevron-down",
		className: `${folds ? "opacity-60" : ""} ${TURNS} ${item.open ? "" : "-rotate-90 rtl:rotate-90"}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 554,
		columnNumber: 19
	}, this);
	const look = `${ROW} ${TALL[size]} ${size === "lg" ? "gap-3 ps-1 pe-2 text-[15px]" : `gap-2.5 ps-[11px] text-[15px] in-data-[sidebar-sheet]:text-base [&>svg]:size-[18px] ${folds ? "pe-3" : item.collapsible ? "pe-9 group-has-data-[sidebar-badge]/item:pe-17" : "pe-3 group-has-data-[sidebar-badge]/item:pe-11"}`} [&>:not(:first-child)]:transition-opacity [&>:not(:first-child)]:duration-150 in-data-[sidebar-folded]:pe-0! in-data-[sidebar-folded]:[&>:not(:first-child)]:opacity-0 ${className}`;
	const props = {
		...rest,
		id: rest.id ?? id,
		"aria-current": current ? "page" : void 0,
		...folds ? {
			"aria-expanded": item.open && !folded,
			"aria-controls": item.id
		} : void 0,
		onClick: press,
		className: look
	};
	const more = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [folds && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "ms-auto flex group-has-data-[sidebar-badge]/item:ps-8",
		children: chevron
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 559,
		columnNumber: 17
	}, this), popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute! inset-0",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 562,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 561,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 558,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {
			on: !!current || item.holds && (folded || !item.open),
			tall: TALL[size]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 569,
			columnNumber: 7
		}, this),
		sheet ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
			...props,
			more
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 571,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
			controller: tip.controller,
			onPointerEnter: (event) => tip.about(tooltip ?? event.currentTarget.textContent ?? ""),
			onFocus: (event) => tip.about(tooltip ?? event.currentTarget.textContent ?? ""),
			render: ({ "aria-describedby": _, type: __, ...own }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				...props,
				also: own,
				more
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 578,
				columnNumber: 93
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 573,
			columnNumber: 9
		}, this),
		item.collapsible && goes && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			size: sheet ? "md" : "sm",
			variant: "bare",
			iconOnly: true,
			id: `${id}more`,
			"aria-label": toggleLabel,
			"aria-labelledby": `${id}more ${rest.id ?? id}`,
			"aria-expanded": item.open,
			"aria-controls": item.id,
			onClick: item.toggle,
			className: "absolute! end-1.5 top-1.5 transition-[scale,opacity,visibility]! before:absolute before:-inset-1! in-data-[sidebar-folded]:invisible in-data-[sidebar-folded]:opacity-0!",
			children: chevron
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 582,
			columnNumber: 9
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 568,
		columnNumber: 5
	}, this);
}
/** A count at the end of the row: how much is new there. Given as a number, it rolls to the next one (GlassCounter). Folded, it is a dot on the icon. */
function GlassSidebarMenuBadge({ children, className = "", ...rest }) {
	const { collapsible } = (0, import_react.useContext)(ItemContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-sidebar-badge": "",
		className: `pointer-events-none absolute top-0 flex h-10 items-center text-[13px] font-medium tabular-nums in-data-[sidebar-sheet]:h-11 in-data-[sidebar-sheet]:text-sm ${collapsible ? "end-9" : "end-3"} ${QUIET} ${NAMES} ${className}`,
		...rest,
		children: typeof children === "number" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
			value: children,
			follow: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 607,
			columnNumber: 41
		}, this) : children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 606,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute start-[25px] top-2 size-2 rounded-full bg-[#0088ff] opacity-0 transition-opacity duration-150 in-data-[sidebar-folded]:opacity-100 dark:bg-[#0091ff]"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 609,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 605,
		columnNumber: 5
	}, this);
}
/** The links under an item, in line with its name: a GlassSidebarMenuSubItem each. */
function GlassSidebarMenuSub({ className = "", ...rest }) {
	const { id, open } = (0, import_react.useContext)(ItemContext);
	const { folded } = usePlace();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "in-data-[sidebar-folded]:[&>div]:grid-rows-[minmax(0,0fr)] in-data-[sidebar-folded]:[&>div]:opacity-0",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Folding, {
			id,
			open,
			folded,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: `flex flex-col gap-0.5 pt-0.5 ${className}`,
				...rest
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 622,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 621,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 620,
		columnNumber: 5
	}, this);
}
function GlassSidebarMenuSubItem({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
		className: `relative ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 629,
		columnNumber: 10
	}, this);
}
/** A link under an item: a GlassSidebarMenuButton without an icon, 32 px tall. */
function GlassSidebarMenuSubButton({ current = false, className = "", onClick, ...rest }) {
	const { setOpenMobile } = useGlassSidebar();
	const { sheet, folded } = usePlace();
	const { open, claim } = (0, import_react.useContext)(ItemContext);
	(0, import_react.useLayoutEffect)(() => current ? claim() : void 0, [current, claim]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {
		on: current && open && !folded,
		tall: TALL.sub
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 640,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
		...rest,
		"aria-current": current ? "page" : void 0,
		onClick: (event) => {
			onClick?.(event);
			if (sheet && !event.metaKey && !event.ctrlKey && !event.shiftKey) setOpenMobile(false);
		},
		className: `${ROW} ${TALL.sub} ps-[39px] pe-3 text-[13px] in-data-[sidebar-sheet]:text-[15px] ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 641,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 639,
		columnNumber: 5
	}, this);
}
/** The button that folds and unfolds it, and brings the sheet on a phone: a GlassButton, 40 px round. It stands anywhere in the provider. */
function GlassSidebarTrigger({ children, label = "Toggle sidebar", asChild = false, className = "", onClick, ...rest }) {
	const { open, openMobile, isMobile, toggleSidebar } = useGlassSidebar();
	const props = {
		...rest,
		"aria-label": label,
		"aria-expanded": isMobile ? openMobile : open,
		onClick: (event) => {
			onClick?.(event);
			toggleSidebar();
		}
	};
	if (asChild) {
		const child = onlyChild(children);
		const own = child.props;
		return (0, import_react.cloneElement)(child, {
			...props,
			"aria-label": own["aria-label"] ?? label,
			className: `${own.className ?? ""} ${className}`,
			onClick: (event) => (own.onClick?.(event), props.onClick(event))
		});
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		...props,
		onClick: (event) => props.onClick(event),
		className: `${BUTTON_SQUARE.md} ${className}`,
		children: children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			"aria-hidden": true,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: "rtl:-scale-x-100",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M6.5 4.5h11a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3M9.5 4.5v15" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 678,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 677,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 674,
		columnNumber: 5
	}, this);
}
/** Drags the edge: the width under the hand is written on the element, and past the middle of its way it is the other state. */
function useDrag(rail) {
	const { open, setOpen } = useGlassSidebar();
	/** `asked`: what it was told last. (Where `open` is yours you may say no, or later: it is not asked again on every move.) */
	const held = (0, import_react.useRef)(null);
	/** It has been dragged, so the click that ends the press is not a press. */
	const moved = (0, import_react.useRef)(false);
	const end = () => {
		const side = rail.current?.closest("[data-glass-sidebar]");
		held.current = null;
		if (!side) return;
		Object.assign(side.style, {
			width: "",
			transition: ""
		});
		followGlass(side);
	};
	(0, import_react.useEffect)(() => end, []);
	return {
		moved,
		onPointerDown: (event) => {
			const side = event.currentTarget.closest("[data-glass-sidebar]");
			moved.current = false;
			if (event.button || !side || held.current) return;
			event.currentTarget.setPointerCapture(event.pointerId);
			const folded = side.hasAttribute("data-sidebar-folded");
			const from = side.offsetWidth;
			side.style.transition = "none";
			const [least, most] = [true, false].map((is) => (side.toggleAttribute("data-sidebar-folded", is), side.offsetWidth));
			side.toggleAttribute("data-sidebar-folded", folded);
			side.offsetWidth;
			side.style.transition = "";
			held.current = {
				x: event.clientX,
				from,
				least,
				most,
				id: event.pointerId,
				asked: open,
				way: (getComputedStyle(side).direction === "rtl" ? -1 : 1) * (side.dataset.side === "end" ? -1 : 1)
			};
		},
		onPointerMove: (event) => {
			const hand = held.current;
			const side = event.currentTarget.closest("[data-glass-sidebar]");
			if (!hand || !side || event.pointerId !== hand.id) return;
			const by = (event.clientX - hand.x) * hand.way;
			if (!moved.current && Math.abs(by) < 4) return;
			moved.current = true;
			const width = Math.min(hand.most, Math.max(hand.least, hand.from + by));
			Object.assign(side.style, {
				width: `${width}px`,
				transition: "none"
			});
			followGlass(side);
			const next = width > (hand.least + hand.most) / 2;
			if (next === hand.asked) return;
			hand.asked = next;
			setOpen(next);
		},
		onPointerUp: end,
		onPointerCancel: end
	};
}
/** The strip along its inner edge: a press folds and unfolds it, and so does dragging it. Put it last in the GlassSidebar. */
function GlassSidebarRail({ label = "Toggle sidebar", className = "", onClick, ...rest }) {
	const rail = (0, import_react.useRef)(null);
	const { toggleSidebar } = useGlassSidebar();
	const { sheet } = usePlace();
	const { moved, ...drag } = useDrag(rail);
	if (sheet) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		ref: rail,
		type: "button",
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		tabIndex: -1,
		"aria-hidden": true,
		"aria-label": label,
		onClick: (event) => {
			onClick?.(event);
			if (!moved.current) toggleSidebar();
		},
		className: `absolute inset-y-0 z-20 w-4 cursor-ew-resize touch-none after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:transition-[background-color] after:duration-150 hover:after:bg-current/15 active:after:bg-[#0088ff] dark:active:after:bg-[#0091ff] group-data-[side=end]/sidebar:-start-2 group-data-[side=start]/sidebar:-end-2 rtl:after:translate-x-1/2 pointer-coarse:w-6 ${className}`,
		...drag,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 749,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSidebarTrigger as _, GlassSidebarGroupContent as a, GlassSidebarMenu as c, GlassSidebarMenuItem as d, GlassSidebarMenuSub as f, GlassSidebarRail as g, GlassSidebarProvider as h, GlassSidebarGroup as i, GlassSidebarMenuBadge as l, GlassSidebarMenuSubItem as m, GlassSidebarContent as n, GlassSidebarGroupLabel as o, GlassSidebarMenuSubButton as p, GlassSidebarFooter as r, GlassSidebarHeader as s, GlassSidebar as t, GlassSidebarMenuButton as u };
