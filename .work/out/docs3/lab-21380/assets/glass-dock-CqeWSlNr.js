import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { C as LINE, Et as softButton, Ot as still, gt as onlyChild, ht as noWider, j as PICKED_RED, ot as hugs } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { i as ToolbarSeparator, n as ToolbarButton, t as Toolbar } from "./toolbar-B6tJPMeB.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController } from "./glass-tooltip-C-xyy9L5.js";
import { n as NO_BARS } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
//#region src/components/liquid-glass/glass-dock.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-dock.tsx";
/** One look, three sizes. The dock's corner is the tile's and the room between them: the two run round one centre. */
var SIZES = {
	sm: {
		soft: "md",
		tile: "rounded-[10px]! [&_svg]:size-4!",
		row: "gap-1.5 p-1.5",
		body: "rounded-[16px]",
		badge: "-end-1.5 -top-1.5 h-4 min-w-4 px-1 text-[10px] leading-4",
		before: "before:-inset-x-[3px]!"
	},
	md: {
		soft: "lg",
		tile: "rounded-[12px]! [&_svg]:size-5!",
		row: "gap-2 p-2",
		body: "rounded-[20px]",
		badge: "-end-2 -top-2 h-5 min-w-5 px-1.5 text-xs leading-5",
		before: "before:-inset-x-1"
	},
	lg: {
		soft: "xl",
		tile: "rounded-[14px]! [&_svg]:size-6!",
		row: "gap-2 p-2",
		body: "rounded-[22px]",
		badge: "-end-1.5 -top-1.5 h-5 min-w-5 px-1.5 text-xs leading-5",
		before: "before:-inset-x-1"
	}
};
/** The icon under the pointer is half as large again, and two and a half places to each side grow with it, less and less. */
var MAGNIFY = {
	by: .5,
	reach: 2.5
};
/** A hop: up as a thrown thing goes, and down as it falls, for as long as the work runs. */
var HOP = [
	{
		translate: "0 0",
		easing: "cubic-bezier(0.33,1,0.68,1)"
	},
	{
		translate: "0 -30%",
		easing: "cubic-bezier(0.32,0,0.67,0)"
	},
	{ translate: "0 0" }
];
var BREATHE = [
	{ opacity: 1 },
	{ opacity: .5 },
	{ opacity: 1 }
];
var DockContext = (0, import_react.createContext)({ size: "lg" });
/** How far a row may reach out of its place to each side before a box around it cuts it, or the window does. */
function roomBeside(el) {
	const box = el.getBoundingClientRect();
	let [left, right] = [0, document.documentElement.clientWidth];
	for (let at = el; getComputedStyle(at).position !== "fixed" && at.parentElement && at.parentElement !== document.body;) {
		at = at.parentElement;
		const { overflowX, contain } = getComputedStyle(at);
		if (overflowX === "visible" && !/paint|strict|content/.test(contain)) continue;
		const start = at.getBoundingClientRect().left + at.clientLeft;
		left = Math.max(left, start);
		right = Math.min(right, start + at.clientWidth);
	}
	return [box.left - left - 2, right - box.right - 2].map((free) => Math.max(0, free));
}
/**
* The growing. The row is a stretch of rubber held at the pointer: every place on it moves away from
* there by as much as what lies between has grown, and the place under the pointer stays. The icons
* only get a `transform`; the glass is made longer by a margin at each end that takes back what its
* padding gives, so its box in the page keeps the size it has at rest.
*/
function useMagnify(root, host, row, on) {
	(0, import_react.useEffect)(() => {
		const [frame, body, line] = [
			root.current,
			host.current,
			row.current
		];
		const engine = getGlassEngine();
		if (!on || !engine || !frame || !body || !line) return;
		/** How much of it there is (0 to 1), and where it is held (px from the row's left). */
		const much = {
			x: 0,
			v: 0
		};
		const at = {
			x: 0,
			v: 0
		};
		let goal = 0;
		let place = 0;
		let byHand = false;
		let over = 0;
		let release;
		let parts = [];
		let reach = 0;
		let free = [0, 0];
		let by = MAGNIFY.by;
		const measure = () => {
			parts = Array.from(line.children, (child) => {
				const el = child;
				return {
					el,
					tile: el.querySelector("[data-glass-dock-tile]"),
					middle: el.offsetLeft + el.offsetWidth / 2
				};
			});
			const tile = parts.find((part) => part.tile)?.el.offsetWidth ?? 0;
			reach = MAGNIFY.reach * (tile + parseFloat(getComputedStyle(line).columnGap || "0"));
			free = roomBeside(frame);
		};
		/** All that has grown between the pointer and a place `u` px from it, for tiles that grow to twice their size. */
		const between = (u) => {
			const c = clamp(u, -reach, reach);
			return reach ? (c + reach / Math.PI * Math.sin(Math.PI * c / reach)) / 2 : 0;
		};
		/** How far that place is pushed away. */
		const pushed = (u) => much.x * by * between(u);
		const write = () => {
			const none = much.x === 0;
			by = Math.min(MAGNIFY.by, free[0] / Math.max(1, between(at.x)), free[1] / Math.max(1, between(line.offsetWidth - at.x)));
			for (const { el, tile, middle } of parts) {
				const u = middle - at.x;
				const grown = Math.abs(u) < reach ? much.x * by * (1 + Math.cos(Math.PI * u / reach)) / 2 : 0;
				el.style.transform = none ? "" : `translateX(${pushed(u).toFixed(2)}px)`;
				if (tile) tile.style.transform = none ? "" : `scale(${(1 + grown).toFixed(4)})`;
			}
			const left = none ? "" : `${-pushed(-at.x).toFixed(2)}px`;
			const right = none ? "" : `${pushed(line.offsetWidth - at.x).toFixed(2)}px`;
			body.toggleAttribute("data-glass-dock-grown", !none);
			body.style.paddingLeft = left;
			body.style.paddingRight = right;
			body.style.marginLeft = left && `-${left}`;
			body.style.marginRight = right && `-${right}`;
			body.dispatchEvent(new Event("glass-measure"));
		};
		const step = (dt) => {
			const t = Math.min(dt, 1 / 30);
			if (much.x === 0) at.x = place, at.v = 0;
			const grows = stepSpring(much, goal, SPRINGS.slide, t);
			const goes = stepSpring(at, place, byHand ? SPRINGS.drag : SPRINGS.slide, t);
			if (much.x < .001 && goal === 0 && much.v <= 0) much.x = 0, much.v = 0;
			write();
			if (grows && much.x !== 0 || goes && much.x !== 0) return true;
			release = void 0;
			return false;
		};
		const go = (next, where = place) => {
			if (next === goal && where === place) return;
			if (!next && !goal) return;
			if (much.x === 0) measure();
			goal = next;
			place = where;
			release ??= engine.drive(step);
		};
		/** Where the focus is, when the keyboard brought it. */
		const held = () => {
			const part = line.querySelector("[data-glass-dock-tile]:focus-visible")?.closest("[data-glass-dock-part]");
			return part ? part.offsetLeft + part.offsetWidth / 2 : null;
		};
		const rest = () => {
			byHand = false;
			const middle = held();
			go(middle === null || still() ? 0 : 1, middle ?? place);
		};
		/** Where the pointer is, along the row. */
		const under = () => clamp(over - frame.getBoundingClientRect().left, 0, frame.offsetWidth);
		const onMove = (event) => {
			if (event.pointerType === "touch" || still()) return;
			byHand = true;
			over = event.clientX;
			go(1, under());
		};
		const onLeave = () => rest();
		const onFocus = () => !byHand && rest();
		const onBlur = (event) => !byHand && !line.contains(event.relatedTarget) && go(0);
		const news = () => {
			if (much.x === 0) return;
			measure();
			if (goal && byHand) go(1, under());
			write();
		};
		const size = new ResizeObserver(news);
		size.observe(line);
		const parted = new MutationObserver(news);
		parted.observe(line, { childList: true });
		body.addEventListener("pointermove", onMove);
		body.addEventListener("pointerleave", onLeave);
		body.addEventListener("focusin", onFocus);
		body.addEventListener("focusout", onBlur);
		rest();
		return () => {
			release?.();
			size.disconnect();
			parted.disconnect();
			body.removeEventListener("pointermove", onMove);
			body.removeEventListener("pointerleave", onLeave);
			body.removeEventListener("focusin", onFocus);
			body.removeEventListener("focusout", onBlur);
			much.x = 0;
			write();
		};
	}, [
		root,
		host,
		row,
		on
	]);
}
/** Whether all of the row is seen: only then may an icon grow out of it. Until that is known, and without a script, the row is a box that scrolls. */
function useRoom(row) {
	const [room, setRoom] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		const line = row.current;
		if (!line) return;
		const measure = () => {
			const { columnGap, paddingLeft, paddingRight } = getComputedStyle(line);
			const icons = Array.from(line.children);
			const wide = icons.reduce((sum, el) => sum + el.offsetWidth, 0) + (parseFloat(columnGap) || 0) * Math.max(0, icons.length - 1);
			setRoom(wide + parseFloat(paddingLeft) + parseFloat(paddingRight) <= line.clientWidth + 1);
		};
		const size = new ResizeObserver(measure);
		const watch = () => {
			size.disconnect();
			for (const el of [line, ...line.children]) size.observe(el);
		};
		const parted = new MutationObserver(() => (watch(), measure()));
		parted.observe(line, { childList: true });
		watch();
		measure();
		return () => {
			size.disconnect();
			parted.disconnect();
		};
	}, [row]);
	return room;
}
function GlassDock({ children, size = "lg", magnify = true, surface, tempo, className = "", ref, "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const own = (0, import_react.useRef)(null);
	const hold = (0, import_react.useCallback)((el) => {
		own.current = el;
		if (typeof ref === "function") return ref(el);
		if (ref) ref.current = el;
	}, [ref]);
	const host = (0, import_react.useRef)(null);
	const row = (0, import_react.useRef)(null);
	const [tips] = (0, import_react.useState)(createTooltipController);
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const room = useRoom(row);
	useSideFade(row, !room);
	useMagnify(own, host, row, magnify && room);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: hold,
		hidden: !import_react.Children.toArray(children).length,
		className: `min-w-0 ${hugs(className)} ${noWider(className)} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toolbar, {
			ref: host,
			"aria-label": label,
			"aria-labelledby": labelledBy,
			"data-glass-host": "",
			"data-glass-tempo": tempo,
			className: `flex select-none ${SIZES[size].body} ${BUTTON_FALLBACK}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface: made,
				swell: false,
				slack: { x: 48 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 312,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: row,
				...room ? void 0 : {
					"data-drawer-no-drag": "",
					"data-carousel-no-drag": ""
				},
				className: `relative flex min-w-0 flex-1 items-center justify-[safe_center] ${SIZES[size].row} ${room ? "" : `scroll-px-8 overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[inherit] ${NO_BARS}`}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DockContext.Provider, {
					value: {
						size,
						tips
					},
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 318,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 313,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 310,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 321,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 5
	}, this);
}
/** The icon hops while the work runs, and comes down before it rests. */
function useHop(face, busy) {
	(0, import_react.useEffect)(() => {
		const el = face.current;
		if (!busy || !el) return;
		const hop = el.animate(still() ? BREATHE : HOP, {
			duration: 600,
			iterations: Infinity
		});
		return () => {
			const { currentIteration } = hop.effect?.getComputedTiming() ?? {};
			hop.effect?.updateTiming({ iterations: (currentIteration ?? 0) + 1 });
		};
	}, [face, busy]);
}
/** One icon of the dock. */
function GlassDockItem({ label, icon, color, children, badge, badgeLabel, running = false, runningLabel = "open", onSelect, onClick, disabled = false, asChild = false, className = "", style, ...rest }) {
	const { size, tips } = (0, import_react.useContext)(DockContext);
	const s = SIZES[size];
	const [busy, setBusy] = (0, import_react.useState)(false);
	const at = (0, import_react.useRef)(false);
	const face = (0, import_react.useRef)(null);
	useHop(face, busy);
	const count = typeof badge === "number" && badge > 0 ? Math.floor(badge) : 0;
	const word = typeof badge === "string" ? badge : "";
	const said = typeof badgeLabel === "string" ? badgeLabel : count ? badgeLabel ? badgeLabel(count) : `${count} new` : word;
	const marked = count > 0 || word !== "";
	const link = asChild ? onlyChild(children) : null;
	const press = (event) => {
		if (at.current || disabled) return event.preventDefault();
		onClick?.(event);
		if (event.defaultPrevented) return;
		const work = onSelect?.();
		if (!work || typeof work.then !== "function") return;
		at.current = true;
		setBusy(true);
		Promise.resolve(work).finally(() => {
			at.current = false;
			setBusy(false);
		});
	};
	const look = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: face,
		"aria-hidden": true,
		className: `grid size-full place-items-center rounded-[inherit] ${asChild || !children ? "" : "overflow-clip [&>*]:size-full [&>img]:object-cover [&>svg]:size-full!"}`,
		children: asChild ? icon : children ?? icon
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 371,
		columnNumber: 7
	}, this), marked && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `absolute grid contain-layout max-w-[calc(100%+0.5rem)] place-items-center rounded-full ${s.badge} font-semibold tabular-nums ${PICKED_RED}`,
		children: word ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "max-w-full truncate",
			children: word
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 377,
			columnNumber: 19
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
			value: Math.min(count, 99),
			text: count > 99 ? "99+" : void 0
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 377,
			columnNumber: 73
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 376,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 370,
		columnNumber: 5
	}, this);
	const button = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarButton, {
		disabled,
		type: link ? void 0 : "button",
		render: link ? (0, import_react.cloneElement)(link, void 0, look) : void 0,
		"data-glass-pick": "",
		"data-glass-dock-tile": "",
		"aria-busy": busy || void 0,
		...rest,
		"aria-label": [
			label,
			running && runningLabel,
			marked && said
		].filter(Boolean).join(", "),
		onClick: press,
		style: {
			backgroundColor: color,
			...style
		},
		className: `${softButton(s.soft, "quiet", true)} ${s.tile} origin-bottom focus-visible:-outline-offset-2! before:absolute before:inset-y-0 ${s.before} in-data-[glass-dock-grown]:backdrop-blur-md ${color ? "text-white focus-visible:outline-white! hover:brightness-95 dark:hover:brightness-110" : ""} ${className}`,
		children: link ? void 0 : look
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 383,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-dock-part": "",
		className: "relative flex shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
			...button.props,
			controller: tips,
			payload: label,
			render: ({ "aria-describedby": _, ...props }) => (0, import_react.cloneElement)(button, props)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 404,
			columnNumber: 7
		}, this), running && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "absolute start-1/2 top-full mt-px size-1 -translate-x-1/2 rounded-full bg-current opacity-60 rtl:translate-x-1/2 forced-colors:bg-[CanvasText]"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 411,
			columnNumber: 19
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 403,
		columnNumber: 5
	}, this);
}
/** A hairline between two groups of icons. */
function GlassDockSeparator({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "shrink-0 self-stretch py-1",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarSeparator, { className: `h-full w-px rounded-full ${LINE} ${className}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 420,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 419,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassDockItem as n, GlassDockSeparator as r, GlassDock as t };
