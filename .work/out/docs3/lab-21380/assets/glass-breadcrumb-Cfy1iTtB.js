import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { h as clamp } from "./engine-BkCMjP0V.js";
import { $ as fitWidth, F as QUIET, I as QUIET_ON_GLASS, ct as isFit, g as Glyph, gt as onlyChild, ht as noWider, m as FullWidth, u as FOCUS, y as INK } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { c as bodies } from "./glass-button-group-BhVl92CJ.js";
import { a as GlassMenuItem, m as GlassMenuTrigger, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
//#region src/components/liquid-glass/glass-breadcrumb.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-breadcrumb.tsx";
var sizes = {
	sm: {
		text: "text-[13px]",
		item: "h-7 [&_svg]:size-3.5",
		dots: "h-6! w-8!",
		more: 62,
		edge: 4
	},
	md: {
		text: "text-sm",
		item: "h-8 [&_svg]:size-4",
		dots: "h-7! w-9!",
		more: 66,
		edge: 6
	},
	lg: {
		text: "text-[15px]",
		item: "h-10 [&_svg]:size-[18px]",
		dots: "h-8! w-10!",
		more: 70,
		edge: 8
	}
};
var PlaceContext = (0, import_react.createContext)({
	at: "row",
	current: false,
	size: "md",
	glass: false
});
/**
* How many levels fold, counted from the second one down: `least` whatever the room, and past that
* as many as it takes, by the width each has. `cut`: even so there is no room for the names left.
*/
function foldFor(widths, room, more, least) {
	const width = (folded) => widths.reduce((sum, w, i) => i > 0 && i <= folded ? sum : sum + w, folded ? more : 0);
	let folded = least;
	while (folded < widths.length - 2 && width(folded) > room) folded++;
	return {
		folded,
		cut: width(folded) > room,
		full: Math.ceil(width(0))
	};
}
/** The levels that fold, measured: before the first paint, and again when the room or a name changes. `own`: it is as wide as its levels. */
function useFold(nav, list, more, least, own) {
	const [fit, setFit] = (0, import_react.useState)(null);
	const held = (0, import_react.useRef)(false);
	const measure = () => {
		if (!nav.current?.clientWidth || !list.current) return;
		const widths = [...nav.current.querySelectorAll("[data-crumb]")].sort((a, b) => Number(a.dataset.crumb) - Number(b.dataset.crumb)).map((el) => {
			const name = el.querySelector("[data-crumb-name]");
			return parseFloat(getComputedStyle(el).width) + (name ? name.scrollWidth - name.clientWidth : 0);
		});
		const body = list.current.parentElement;
		const around = body && body !== nav.current ? body.offsetWidth - list.current.offsetWidth : own ? parseFloat(getComputedStyle(list.current).marginInlineStart) : 0;
		const next = foldFor(widths, parseFloat(getComputedStyle(nav.current).width) - around + .1, more, least);
		next.full = Math.ceil(next.full + around);
		held.current = nav.current.contains(document.activeElement);
		setFit((was) => was?.folded === next.folded && was.cut === next.cut && was.full === next.full ? was : next);
	};
	(0, import_react.useLayoutEffect)(() => {
		if (!held.current || document.activeElement !== document.body) return;
		const there = fit?.folded ? "[aria-haspopup=menu]" : "[data-crumb]:not([data-crumb=\"0\"]) :is(a[href],button)";
		list.current?.querySelector(there)?.focus();
	}, [list, fit]);
	const latest = (0, import_react.useRef)(measure);
	latest.current = measure;
	(0, import_react.useLayoutEffect)(() => latest.current());
	(0, import_react.useEffect)(() => {
		const observer = new ResizeObserver(() => latest.current());
		if (nav.current) observer.observe(nav.current);
		if (list.current) observer.observe(list.current);
		return () => observer.disconnect();
	}, [nav, list]);
	return fit;
}
/** The body of the `glass` variant. The menu has a glass of its own, so the trail stays while it is open. */
function Body({ surface, className, children }) {
	const glass = useGlassSurface(surface, DEFAULT_SURFACE);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-host": "",
		className: `inline-flex max-w-full rounded-full font-medium ${BUTTON_FALLBACK} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			surface: glass,
			swell: false
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 134,
			columnNumber: 7
		}, this), children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 132,
		columnNumber: 5
	}, this);
}
/** Where the menu's glass comes out of the dots, which have none of their own in the body: their middle. */
function Anchor() {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0",
		children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 145,
			columnNumber: 17
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 144,
		columnNumber: 5
	}, this);
}
function GlassBreadcrumb({ children, variant = "plain", size = "md", maxItems, moreLabel = "Show more", surface, className = "", ...rest }) {
	const nav = (0, import_react.useRef)(null);
	const list = (0, import_react.useRef)(null);
	const s = sizes[size];
	const glass = variant === "glass";
	const levels = import_react.Children.toArray(children);
	const last = levels.length - 1;
	const least = maxItems === void 0 ? 0 : clamp(levels.length - Math.max(2, maxItems), 0, Math.max(0, last - 1));
	const fit = useFold(nav, list, s.more, least, isFit(className));
	const folded = clamp(fit?.folded ?? 0, least, Math.max(least, last - 1));
	const isFolded = (i) => i > 0 && i <= folded;
	const [open, setOpen] = (0, import_react.useState)(false);
	if (open && !folded) setOpen(false);
	const dots = `relative mx-1.5 before:absolute before:-inset-2 ${s.dots}`;
	const chevron = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: "chevron-right",
		className: "mx-0.5 size-3.5! opacity-60"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 167,
		columnNumber: 19
	}, this);
	const level = (child, i, at) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlaceContext.Provider, {
		value: {
			at,
			current: i === last,
			size,
			glass
		},
		children: child
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 169,
		columnNumber: 5
	}, this);
	const menu = (inside) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, {
		surface,
		open,
		onOpenChange: setOpen,
		children: inside
	}, "more", false, {
		fileName: _jsxFileName,
		lineNumber: 175,
		columnNumber: 5
	}, this);
	const more = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
		className: "flex shrink-0 items-center",
		children: [
			glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: size === "lg" ? "md" : "sm",
					variant: "bare",
					iconOnly: true,
					"aria-label": moreLabel,
					className: `data-[open]:opacity-100 ${dots}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 184,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "more" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 185,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 183,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 182,
				columnNumber: 9
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
				"aria-label": moreLabel,
				className: `px-0! ${dots}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "more" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 190,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 189,
				columnNumber: 9
			}, this),
			chevron,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
				sideOffset: glass ? 8 + s.edge : void 0,
				children: levels.map((child, i) => isFolded(i) && level(child, i, "menu"))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 194,
				columnNumber: 7
			}, this)
		]
	}, "more", true, {
		fileName: _jsxFileName,
		lineNumber: 180,
		columnNumber: 5
	}, this);
	const trail = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
		ref: list,
		className: `flex min-w-0 items-center ${s.text} ${glass ? "" : "-ms-1.5 max-w-[calc(100%+0.375rem)]"}`,
		children: levels.map((child, i) => isFolded(i) ? i === 1 && menu(more) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			"data-crumb": i,
			className: `flex min-w-0 items-center ${i === last ? "shrink-[9999]" : fit?.cut ? "max-w-1/2" : ""}`,
			children: [level(child, i, "row"), i < last && chevron]
		}, i, true, {
			fileName: _jsxFileName,
			lineNumber: 204,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 198,
		columnNumber: 5
	}, this);
	const width = `${fitWidth(className) ? "" : "w-full"} ${noWider(className)}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		ref: nav,
		"aria-label": "Breadcrumb",
		className: `not-prose relative min-w-0 ${isFit(className) ? "grid grid-cols-[minmax(0,1fr)] justify-items-start" : "flex"} ${fit ? "" : "overflow-x-clip"} ${width} ${className}`,
		...rest,
		children: [
			fit && isFit(className) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FullWidth, { of: fit.full }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 217,
				columnNumber: 35
			}, this),
			glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Body, {
				surface,
				className: bodies[size].pad,
				children: trail
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 219,
				columnNumber: 9
			}, this) : trail,
			folded > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: `invisible absolute flex size-0 overflow-hidden ${glass ? "font-medium" : ""} ${s.text}`,
				children: levels.map((child, i) => isFolded(i) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-crumb": i,
					className: "flex shrink-0 items-center",
					children: [level(child, i, "row"), chevron]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 230,
					columnNumber: 17
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 226,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 216,
		columnNumber: 5
	}, this);
}
/** One level: a link with `href` (or your own, with `asChild`), plain words without. The last one is the page itself. */
function GlassBreadcrumbItem({ children, icon, asChild = false, className = "", ...rest }) {
	const { at, current, size, glass } = (0, import_react.useContext)(PlaceContext);
	const own = asChild ? onlyChild(children) : null;
	const name = own ? own.props.children : children;
	const link = own ?? (rest.href === void 0 ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 247,
		columnNumber: 57
	}, this));
	if (at === "menu") {
		const row = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [icon, name] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 251,
			columnNumber: 7
		}, this);
		return link ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
			asChild: true,
			children: (0, import_react.cloneElement)(link, rest, row)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 256,
			columnNumber: 19
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
			disabled: true,
			children: row
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 256,
			columnNumber: 92
		}, this);
	}
	const ink = glass ? current ? "" : `${QUIET_ON_GLASS} ${link ? "hover:opacity-100" : ""}` : current ? `font-medium ${INK}` : `${QUIET} ${link ? "hover:text-neutral-900 dark:hover:text-white in-data-[glass-tone]:hover:text-inherit!" : ""}`;
	return (0, import_react.cloneElement)(link ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 263,
		columnNumber: 13
	}, this), {
		...rest,
		"aria-current": current ? "page" : void 0,
		className: `inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap transition-[color,opacity] duration-150 [&_svg]:shrink-0 rounded-full ${glass ? "px-2.5" : "px-1.5"} ${sizes[size].item} ${ink} ${FOCUS} ${own?.props.className ?? ""} ${className}`
	}, icon, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-crumb-name": "",
		className: "truncate",
		children: name
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 270,
		columnNumber: 5
	}, this));
}
//#endregion
export { GlassBreadcrumbItem as n, GlassBreadcrumb as t };
