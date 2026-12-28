import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { Bt as useScrolledDown, Et as softButton, G as TONE, bt as ownWidth, d as FOCUS_INSIDE, et as giveWay, gt as onlyChild, nt as goesWith, z as SETTLE } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, u as joined } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassLens } from "./glass-lens-B8vsDaVl.js";
import { c as GlassSheetTrigger, i as GlassSheetContent, l as DrawerClose, n as GlassSheetBody, s as GlassSheetTitle, t as GlassSheet } from "./glass-sheet-7kiybLDJ.js";
//#region src/components/liquid-glass/glass-navbar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-navbar.tsx";
/** It pictures this much more of the page above and below itself, and reads from that as the page goes by. */
var SLACK = {
	y: 128,
	fixedWidth: true
};
/** Scrolled this far (px) it is the smaller one; and past the second, more than its own height, it may go. */
var FROM = {
	small: 8,
	away: 80
};
/** How much of the material it is made of (GlassCard's `tintAmount`), at the top of the page and scrolled. */
var AMOUNT = [.5, 1];
/**
* 56 px, 48 scrolled, and the room at its ends with it, so that the 40 px controls keep the same
* distance to its edge all round. `--glass-navbar` is how far along it is, 0–1.
*/
var SIZE = "h-[calc(56px-8px*var(--glass-navbar,0))]";
var ENDS = "px-[calc(7px-4px*var(--glass-navbar,0))]";
/** Its corners, and its edge until the glass draws one. A strip is longer than the page is wide, so that its two ends are out of sight. */
var LOOK = {
	pill: "rounded-full shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_8px_24px_rgb(0_0_0/0.08)] dark:shadow-none",
	bar: "-mx-6 rounded-none border-0! shadow-[0_0.5px_0_rgb(0_0_0/0.15)] dark:shadow-[0_0.5px_0_rgb(255_255_255/0.2)]"
};
/** The links in the middle of the bar, whatever is at its two ends. Without them the name has all the room that is left, and is cut where that is too little. */
var COLUMNS = "grid h-full grid-cols-[1fr_auto_1fr_auto] items-center max-md:grid-cols-[minmax(0,1fr)_0_auto_auto] data-[folded]:grid-cols-[minmax(0,1fr)_0_auto_auto]";
/** The bar's own state, for its parts. `claim`: this link is the current one, until what it gives back is called. */
var Bar = (0, import_react.createContext)(null);
/** In the sheet: closes it. In the bar itself: null. */
var InSheet = (0, import_react.createContext)(null);
/** For a part that stands in a bar (GlassNavigationMenu): whether it does, and whether it is in the bar's sheet. */
var useNavbar = () => ({
	inBar: !!(0, import_react.useContext)(Bar),
	closeSheet: (0, import_react.useContext)(InSheet)
});
/** What is seen where the links have room, and what is where they have none. */
var WITH_ROOM = "max-md:hidden in-data-[folded]:hidden";
var WITHOUT_ROOM = "hidden! max-md:inline-flex! in-data-[folded]:inline-flex!";
/** How far the page has gone by under it: 0 at the top, 1 scrolled, 2 past its own height. */
function useDepth(root) {
	const [depth, setDepth] = (0, import_react.useState)(0);
	const hear = (at) => setDepth(at > FROM.away ? 2 : at > FROM.small ? 1 : 0);
	const down = useScrolledDown(root, true, hear);
	(0, import_react.useLayoutEffect)(() => {
		const bar = root.current;
		for (let el = bar?.parentElement; bar && el; el = el.parentElement) if (el.scrollTop > 0 && !goesWith(bar, el)) return hear(el.scrollTop);
	}, [root]);
	return {
		depth,
		down
	};
}
/** Its size and its frost go to where `small` says, on the engine's frame, and turn round from where they are. */
function useShrink(inside, small) {
	const [amount, setAmount] = (0, import_react.useState)(AMOUNT[0]);
	const spring = (0, import_react.useRef)({
		x: 0,
		v: 0
	});
	(0, import_react.useLayoutEffect)(() => {
		const host = inside.current?.parentElement;
		const at = spring.current;
		const goal = small ? 1 : 0;
		if (!host || at.x === goal && !at.v) return;
		const write = () => {
			host.style.setProperty("--glass-navbar", at.x.toFixed(4));
			host.dispatchEvent(new Event("glass-measure"));
			setAmount(Math.round((AMOUNT[0] + (AMOUNT[1] - AMOUNT[0]) * at.x) * 20) / 20);
		};
		const land = () => {
			Object.assign(at, {
				x: goal,
				v: 0
			});
			write();
		};
		const engine = getGlassEngine();
		if (!engine || matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
		return engine.drive((dt) => {
			const moving = stepSpring(at, goal, SETTLE, Math.min(dt, 1 / 30));
			if (moving) write();
			else land();
			return moving;
		});
	}, [inside, small]);
	return amount;
}
/** Whether what stands in the bar is wider than the bar. It is measured with all of it there: folded, the links say nothing about the room they need. */
function useFolded(row, children) {
	const [folded, setFolded] = (0, import_react.useState)(false);
	const measure = (0, import_react.useCallback)(() => {
		const el = row.current;
		if (!el?.clientWidth) return;
		const was = el.hasAttribute("data-folded");
		el.removeAttribute("data-folded");
		const wide = el.scrollWidth - 2 > el.clientWidth;
		el.toggleAttribute("data-folded", was);
		setFolded(wide);
	}, [row]);
	(0, import_react.useLayoutEffect)(measure, [measure, children]);
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		if (!el) return;
		const sizes = new ResizeObserver(measure);
		const watch = () => {
			sizes.disconnect();
			for (const part of [el, ...el.children]) sizes.observe(part);
		};
		watch();
		const parts = new MutationObserver(watch);
		parts.observe(el, { childList: true });
		return () => {
			sizes.disconnect();
			parts.disconnect();
		};
	}, [row, measure]);
	return folded;
}
/** The glass and what is on it. (A part of its own, so that its size and its frost change without the page around it.) */
function Body({ small, variant, surface, children }) {
	const row = (0, import_react.useRef)(null);
	const amount = useShrink(row, small);
	const folded = useFolded(row, children);
	const [current, setCurrent] = (0, import_react.useState)(null);
	const bar = (0, import_react.useMemo)(() => ({ claim: (id) => {
		setCurrent(id);
		return () => setCurrent((is) => is === id ? null : is);
	} }), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		surface,
		tintAmount: amount,
		slack: SLACK,
		className: `${SIZE} ${ENDS} ${LOOK[variant]} [--glass-card-blur:16px]!`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLens, {
			value: current,
			orientation: "horizontal",
			options: "[data-glass-navbar-link]",
			surface: "hybrid"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 239,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: row,
			"data-folded": folded ? "" : void 0,
			className: `${COLUMNS} ${variant === "bar" ? "mx-auto max-w-5xl px-6" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar.Provider, {
				value: bar,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 241,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 240,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 5
	}, this);
}
/** The link past the bar jumps by itself; this puts the focus there too, which not every browser does for what cannot have it. */
function goPast(to) {
	const content = document.getElementById(to.replace(/^#/, ""));
	if (!content) return;
	if (!content.hasAttribute("tabindex")) Object.assign(content, { tabIndex: -1 }).style.outline = "none";
	content.focus({ preventScroll: true });
}
function GlassNavbar({ children, variant = "pill", hideOnScroll = false, skipTo = "#main", skipLabel = "Skip to content", surface, className = "", ...rest }) {
	const root = (0, import_react.useRef)(null);
	const { depth, down } = useDepth(root);
	const away = hideOnScroll && down && depth === 2;
	(0, import_react.useLayoutEffect)(() => {
		if (root.current) followGlass(root.current);
	}, [away]);
	const has = (what) => new RegExp(`(^|\\s)!?(${what})(-|\\s|$)`).test(className);
	const over = has("fixed|absolute");
	const place = `${over ? "inset-x-0" : has("relative|static") ? "" : "sticky"} ${has("z") ? "" : "z-40"} min-w-0 ${ownWidth(className) ? "" : "w-full"}`;
	const pill = `pointer-events-none mx-auto px-2 *:pointer-events-auto md:px-3 ${over || has("mt|m") ? "" : "mt-[max(0.5rem,env(safe-area-inset-top))] md:mt-3"} ${has("top") ? "" : "top-[max(0.5rem,env(safe-area-inset-top))] md:top-3"} ${has("max-w") ? "" : "max-w-[66rem]"}`;
	const bar = `${has("top") ? "" : "top-0"} has-[[data-glass-ready]]:[clip-path:inset(0_0_-6rem)]`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
		ref: root,
		"data-glass-skip": "",
		className: `h-14 overflow-x-clip ${place} ${variant === "pill" ? pill : bar} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-away": away ? "" : void 0,
			className: "relative [transition:translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] motion-safe:data-away:not-has-[:focus-visible,[aria-expanded=true]]:-translate-y-[calc(100%+2.5rem)] motion-reduce:[transition:opacity_.15s_ease-out] motion-reduce:data-away:not-has-[:focus-visible,[aria-expanded=true]]:opacity-0",
			children: [skipTo !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: skipTo,
				onClick: () => goPast(skipTo),
				className: `absolute start-2 top-2 z-10 flex h-10 items-center rounded-full px-4 text-sm font-semibold not-focus-visible:sr-only ${TONE.neutral.solid} outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF]`,
				children: skipLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 287,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Body, {
				small: depth > 0,
				variant,
				surface,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 282,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 273,
		columnNumber: 5
	}, this);
}
/** The look on the child of yours, or on an element of the bar's own. Both presses run. */
function put(own, asChild, children, props, inside) {
	const child = asChild ? onlyChild(children) : null;
	if (!child) return (0, import_react.cloneElement)(own, props, inside(children));
	const press = child.props.onClick;
	const { onClick } = props;
	return (0, import_react.cloneElement)(child, {
		...props,
		className: `${props.className} ${child.props.className ?? ""}`,
		onClick: !press ? onClick : (event) => (press(event), onClick?.(event)),
		...props.disabled ? {
			disabled: void 0,
			"aria-disabled": true,
			tabIndex: -1,
			onClick: (event) => event.preventDefault()
		} : void 0
	}, inside(child.props.children));
}
var plain = (words) => words;
/** The site's name, at the start: a link to its first page. */
function GlassNavbarBrand({ children, asChild = false, className = "", ...rest }) {
	return put(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 325,
		columnNumber: 5
	}, this), asChild, children, {
		...asChild ? void 0 : { href: "/" },
		...rest,
		className: `col-start-1 row-start-1 ${giveWay(className, "h-10 px-3")} inline-flex items-center justify-self-start gap-2 max-md:max-w-full in-data-[folded]:max-w-full rounded-full text-[15px] font-semibold whitespace-nowrap [&_svg]:size-5 [&_svg]:shrink-0 ${FOCUS_INSIDE} ${className}`
	}, (words) => import_react.Children.map(joined(words), (word) => typeof word === "string" && word.trim() ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "truncate",
		children: word
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 329,
		columnNumber: 97
	}, this) : word));
}
/** The sections of the site, in the middle; without room for them, in a sheet behind a button at the end. */
function GlassNavbarLinks({ children, "aria-label": label = "Main", menuLabel, closeLabel, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		"aria-label": label,
		className: `col-start-2 row-start-1 mx-3 ${WITH_ROOM} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "flex items-center gap-1",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 338,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 337,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarMenu, {
		label: menuLabel,
		closeLabel,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
			"aria-label": label,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: "flex flex-col gap-1",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 342,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 341,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 340,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 336,
		columnNumber: 5
	}, this);
}
/** A control of the bar is pressed 2 px past its edge too: 44 px for a thumb. */
var EDGE_ROOM = "before:absolute before:-inset-0.5";
/** Two lines that turn into a cross. `under`: they lie where the sheet's own will be, and are lines while it is open only where the sheet does not cover them: it is 32rem wide at most. */
function Lines({ crossed, under = false }) {
	const line = "absolute inset-x-0 top-1/2 -mt-px h-0.5 rounded-full bg-current transition-[translate,rotate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "relative block size-[18px]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `${line} ${crossed ? `rotate-45 ${under ? "min-[34rem]:-translate-y-[3.5px] min-[34rem]:rotate-0" : ""} motion-safe:starting:-translate-y-[3.5px] motion-safe:starting:rotate-0` : "-translate-y-[3.5px]"}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 358,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `${line} ${crossed ? `-rotate-45 ${under ? "min-[34rem]:translate-y-[3.5px] min-[34rem]:rotate-0" : ""} motion-safe:starting:translate-y-[3.5px] motion-safe:starting:rotate-0` : "translate-y-[3.5px]"}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 359,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 357,
		columnNumber: 5
	}, this);
}
/** Where there is no room for the links: the button at the end of the bar, and the sheet that it brings. (GlassNavigationMenu's too.) */
function GlassNavbarMenu({ children, label = "Menu", closeLabel = "Close" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const button = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = button.current;
		if (!el) return;
		const observer = new ResizeObserver(() => {
			if (!el.offsetWidth) setOpen(false);
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	const close = (0, import_react.useMemo)(() => () => setOpen(false), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheet, {
		side: "top",
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				ref: button,
				size: "lg",
				variant: "bare",
				iconOnly: true,
				"aria-label": label,
				className: `col-start-4 row-start-1 ms-1 ${EDGE_ROOM} ${WITHOUT_ROOM}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lines, {
					crossed: open,
					under: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 383,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 382,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 381,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetContent, {
			className: "gap-2! px-2! pt-2!",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center justify-between ps-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTitle, { children: label }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 389,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DrawerClose, {
					"aria-label": closeLabel,
					"data-glass-pick": "",
					className: `${softButton("lg", "bare", true)} ${EDGE_ROOM}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lines, { crossed: open }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 391,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 390,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 388,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetBody, {
				className: "mx-0! px-0!",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InSheet.Provider, {
					value: close,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 395,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 394,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 387,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 380,
		columnNumber: 5
	}, this);
}
/** A row of the sheet. */
var SHEET_ROW = `flex min-h-12 items-center gap-3 rounded-2xl px-4 py-2 text-[17px] leading-6 font-medium ${FOCUS_INSIDE}`;
/** One section of the site. */
function GlassNavbarLink(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NavbarAnchor, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 409,
		columnNumber: 7
	}, this) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 408,
		columnNumber: 5
	}, this);
}
/** The link itself, without its place in a list: GlassNavigationMenu has one of its own. */
function NavbarAnchor({ children, current = false, asChild = false, className = "", onClick, ...rest }) {
	const id = (0, import_react.useId)();
	const bar = (0, import_react.useContext)(Bar);
	const close = (0, import_react.useContext)(InSheet);
	const claims = current && !close;
	(0, import_react.useLayoutEffect)(() => claims ? bar?.claim(id) : void 0, [
		claims,
		bar,
		id
	]);
	const props = {
		...rest,
		"aria-current": current ? "page" : void 0,
		onClick
	};
	return close ? put(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 425,
		columnNumber: 9
	}, this), asChild, children, {
		...props,
		"data-glass-item": "",
		onClick: (event) => {
			onClick?.(event);
			if (!event.metaKey && !event.ctrlKey && !event.shiftKey) close();
		},
		className: `${SHEET_ROW} transition-[background-color] duration-150 hover:bg-current/10 aria-[current]:bg-current/10 aria-[current]:font-semibold ${className}`
	}, plain) : put(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 441,
		columnNumber: 9
	}, this), asChild, children, {
		...props,
		"data-glass-navbar-link": "",
		className: `relative ${giveWay(className, "h-10 px-4")} inline-flex items-center rounded-full text-sm font-semibold whitespace-nowrap select-none ${FOCUS_INSIDE} ${className}`
	}, (words) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [current && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		"data-glass-highlight": "",
		className: "absolute inset-0 rounded-full bg-black/[0.075] in-data-[glass-tone=dark]:bg-black/[0.34] [[data-glass-moving]_&]:opacity-0"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 451,
		columnNumber: 25
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "relative z-20",
		children: words
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 452,
		columnNumber: 13
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 450,
		columnNumber: 11
	}, this));
}
/** What one comes to do, at the end: GlassNavbarActions, an avatar. They stay in the bar on a phone: hide what has no room there with `max-md:hidden`. */
function GlassNavbarActions({ children, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `col-start-3 row-start-1 flex items-center gap-1 justify-self-end ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 461,
		columnNumber: 5
	}, this);
}
/** A button of the bar: GlassSoftButton's look at 40 px, since glass never lies on glass. */
function GlassNavbarAction({ children, variant = "quiet", asChild = false, className = "", ...rest }) {
	return put(/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "button" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 471,
		columnNumber: 5
	}, this), asChild, children, {
		...rest,
		"data-glass-pick": "",
		className: `${giveWay(className, softButton("lg", variant))} ${/(^|\s)!?px?-/.test(className) ? "min-w-10" : ""} ${EDGE_ROOM} ${className}`
	}, plain);
}
//#endregion
export { GlassNavbarLink as a, NavbarAnchor as c, GlassNavbarBrand as i, WITH_ROOM as l, GlassNavbarAction as n, GlassNavbarLinks as o, GlassNavbarActions as r, GlassNavbarMenu as s, GlassNavbar as t, useNavbar as u };
