import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, p as SPRINGS, t as BUD, w as smooth, y as lerp } from "./engine-BkCMjP0V.js";
import { Mt as useAsOpen, Ot as still, Q as fills, Vt as useValue, bt as ownWidth, z as SETTLE } from "./glass-parts-DyUxHPok.js";
import { o as GlassPopoverTrigger, r as GlassPopoverContent, t as GlassPopover } from "./glass-popover-DKfIDNEr.js";
//#region src/components/liquid-glass/glass-dynamic-island.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-dynamic-island.tsx";
var SIZES = {
	sm: {
		pill: "h-8 text-[13px]! [&_svg]:size-4",
		words: "px-3",
		icon: "px-[7px]!",
		face: "gap-2",
		round: "w-8 px-0!"
	},
	md: {
		pill: "h-10 text-sm! [&_svg]:size-4.5",
		words: "px-3.5",
		icon: "px-[10px]!",
		face: "gap-2.5",
		round: "w-10 px-0!"
	},
	lg: {
		pill: "h-12 text-[15px] [&_svg]:size-5",
		words: "px-4",
		icon: "px-[13px]!",
		face: "gap-3",
		round: "w-12 px-0!"
	}
};
/** Between the pill and the droplet (px), and both of them together. */
var GAP = 8;
/** Without WebGL2 and with reduced motion what ends fades in this time (ms) and does not travel. */
var FADE = 150;
var ROOM = {
	sm: "calc(2rem + 8px)",
	md: "calc(2.5rem + 8px)",
	lg: "calc(3rem + 8px)"
};
/** The pill's width and the droplet's way out of its end, written on the engine's frame. */
function useMotion(pill, inside, side, there, two, onRest) {
	const rest = (0, import_react.useRef)(onRest);
	rest.current = onRest;
	const wants = (0, import_react.useRef)({
		there,
		two
	});
	const act = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		wants.current = {
			there,
			two
		};
		act.current?.();
	}, [there, two]);
	(0, import_react.useLayoutEffect)(() => {
		const body = pill.current;
		const text = inside.current;
		if (!body || !text) return;
		const wide = {
			x: 0,
			v: 0
		};
		const out = {
			x: wants.current.two ? 1 : 0,
			v: 0
		};
		let goal = 0;
		let release = null;
		let fades;
		const write = () => {
			body.style.width = `${wide.x.toFixed(2)}px`;
			body.dispatchEvent(new Event("glass-measure"));
			const box = side.current;
			const drop = box?.firstElementChild;
			if (!box || !drop) return;
			const tall = body.offsetHeight;
			const x = Math.min(out.x, 1 + BUD.overshoot);
			const home = out.x === 1 && out.v === 0;
			box.style.width = home ? `${tall + GAP}px` : `${(x * (tall + GAP)).toFixed(2)}px`;
			drop.style.transform = home ? "" : `scale(${lerp(BUD.seed, 1, smooth(0, BUD.grown, x)).toFixed(4)})`;
			drop.style.opacity = home ? "" : smooth(.3, .7, x).toFixed(3);
			drop.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));
		};
		const land = () => {
			release?.();
			release = null;
			wide.x = goal;
			out.x = wants.current.two ? 1 : 0;
			wide.v = out.v = 0;
			write();
			rest.current();
		};
		/** All at its place at once; what ends stays where it is until it has faded. */
		const jump = () => {
			const { there, two } = wants.current;
			const ends = !two && out.x > 0;
			side.current?.toggleAttribute("data-fades", ends);
			if (there && !ends) return land();
			release?.();
			release = null;
			if (there) wide.x = goal;
			write();
			fades = setTimeout(() => there ? land() : rest.current(), FADE);
		};
		const go = () => {
			clearTimeout(fades);
			if (!text.offsetWidth) return;
			const { paddingLeft, paddingRight } = getComputedStyle(body);
			const first = goal === 0;
			goal = wants.current.there ? text.offsetWidth + parseFloat(paddingLeft) + parseFloat(paddingRight) + body.offsetWidth - body.clientWidth : body.offsetHeight;
			if (first) wide.x = body.hasAttribute("data-arrives") ? body.offsetHeight : goal;
			const engine = getGlassEngine();
			if (!engine || still()) return jump();
			const bud = wants.current.two ? 1 : 0;
			if (wide.x === goal && out.x === bud) return void (first && write());
			write();
			release ??= engine.drive((dt) => {
				const t = Math.min(dt, 1 / 30);
				const to = wants.current.two ? 1 : 0;
				const a = stepSpring(wide, goal, SETTLE, t);
				const b = stepSpring(out, to, to ? SPRINGS.budOut : SPRINGS.budIn, t);
				write();
				if (!a && !b) land();
				return a || b;
			});
		};
		act.current = go;
		go();
		const size = new ResizeObserver(go);
		size.observe(text);
		return () => {
			size.disconnect();
			clearTimeout(fades);
			release?.();
			release = act.current = null;
		};
	}, [
		pill,
		inside,
		side
	]);
}
/** A parent that opens it this long after a press (ms) answers that press. */
var ANSWER = 1e3;
/** One of the two: the button, and what it opens into. */
function Slot({ activity, open, onOpenChange, onClosed, round = false, beside = false, arrives, pill, inside, size, surface, tempo, contentClassName = "" }) {
	const s = SIZES[size];
	const [byHand, setByHand] = (0, import_react.useState)(false);
	const [wasOpen, setWasOpen] = (0, import_react.useState)(open);
	if (open !== wasOpen) {
		setWasOpen(open);
		if (!open) setByHand(false);
	}
	(0, import_react.useEffect)(() => {
		if (!byHand || open) return;
		const over = setTimeout(() => setByHand(false), ANSWER);
		return () => clearTimeout(over);
	}, [byHand, open]);
	const [first] = (0, import_react.useState)(activity.id);
	const [changed, setChanged] = (0, import_react.useState)(false);
	if (!changed && activity.id !== first) setChanged(true);
	const { label, content } = useAsOpen(open, activity);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopover, {
		from: "bottom",
		surface,
		tempo,
		open,
		onOpenChange: (next) => {
			setByHand(next);
			onOpenChange(next);
		},
		onOpenChangeComplete: (isOpen) => !isOpen && onClosed(),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTrigger, {
			ref: pill,
			"data-arrives": arrives ? "" : void 0,
			onBlur: () => !open && setByHand(false),
			className: `max-w-full rounded-full tabular-nums *:min-w-0 data-open:ring-0! data-open:ring-offset-0! data-glass-morphing:border-transparent! data-glass-morphing:bg-transparent! data-glass-morphing:shadow-none! ${s.pill} ${round ? s.round : activity.trailing == null ? s.icon : s.words}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex min-w-0 justify-center overflow-x-clip",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: inside,
					className: `flex w-max shrink-0 ${beside ? "max-w-[min(20rem,100cqw-6rem)]" : "max-w-[min(20rem,100cqw-2.25rem)]"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-in": changed ? "" : void 0,
						className: `flex min-w-0 items-center ${s.face}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "sr-only fixed!",
							children: activity.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 224,
							columnNumber: 13
						}, this), round ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: "grid place-items-center",
							children: activity.minimal ?? activity.leading
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 226,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [activity.leading != null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: "grid shrink-0 place-items-center",
							children: activity.leading
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 232,
							columnNumber: 19
						}, this), activity.trailing != null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							dir: "auto",
							className: "min-w-0 truncate",
							children: activity.trailing
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 236,
							columnNumber: 47
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 15
						}, this)]
					}, activity.id, true, {
						fileName: _jsxFileName,
						lineNumber: 223,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 222,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 220,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 212,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverContent, {
			over: "edge",
			"aria-label": label,
			initialFocus: byHand ? "auto" : "none",
			className: `${ownWidth(contentClassName) ? "" : "w-80"} ${contentClassName}`,
			children: content
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 243,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 201,
		columnNumber: 5
	}, this);
}
/** The pill and its droplet, for as long as there is something to show. */
function Island({ shown, there, arrives, expanded, busy, onExpand, onClosed, onGone, size, ...glass }) {
	const pill = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const side = (0, import_react.useRef)(null);
	const [first, second] = shown;
	const one = useAsOpen(!!first, first);
	const two = useAsOpen(!!second, second);
	const [stays, setStays] = (0, import_react.useState)(!!second);
	if (second && !stays) setStays(true);
	const rested = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		rested.current = false;
	}, [there, second]);
	const leave = () => {
		if (!second) setStays(false);
		if (!there) onGone();
	};
	useMotion(pill, inside, side, there, !!second, () => {
		rested.current = true;
		if (!busy) leave();
	});
	(0, import_react.useEffect)(() => {
		if (!busy && rested.current) leave();
	}, [busy]);
	(0, import_react.useLayoutEffect)(() => {
		if (!second && side.current?.contains(document.activeElement)) pill.current?.focus({ preventScroll: true });
	}, [second]);
	const slot = (activity, here) => ({
		...glass,
		size,
		activity,
		open: !!here && expanded === here.id,
		onClosed,
		onOpenChange: (open) => here && onExpand(open ? here.id : null)
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		inert: !there,
		"data-arrives": arrives ? "" : void 0,
		className: `flex max-w-full justify-center transition-opacity duration-150 data-arrives:starting:opacity-0 ${there ? "pointer-events-auto" : "opacity-0"}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			inert: !!second && (!first || expanded === second.id),
			className: "min-w-0 transition-opacity duration-150 inert:opacity-0",
			children: one && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
				...slot(one, first),
				pill,
				inside,
				beside: !!second,
				arrives
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 295,
				columnNumber: 17
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 294,
			columnNumber: 7
		}, this), stays && two && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: side,
			inert: !second || !!first && expanded === first.id,
			className: `flex shrink-0 justify-end transition-opacity duration-150 data-fades:opacity-0 ${first && expanded === first.id ? "opacity-0" : ""}`,
			style: { width: ROOM[size] },
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "shrink-0",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
					...slot(two, second),
					round: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 301,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 300,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 299,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 292,
		columnNumber: 5
	}, this);
}
function GlassDynamicIsland({ activities, expanded: asked, defaultExpanded = null, onExpandedChange, size = "md", "aria-label": label = "Live activities", surface, tempo, className = "", contentClassName, ref, ...rest }) {
	const own = (0, import_react.useRef)(null);
	const hold = (0, import_react.useCallback)((el) => {
		own.current = el;
		if (typeof ref === "function") return ref(el);
		if (ref) ref.current = el;
	}, [ref]);
	const [expanded, setExpanded] = useValue(asked, defaultExpanded, onExpandedChange);
	const find = (id) => id == null ? void 0 : activities.find((one) => one.id === id);
	const ids = [...new Set(activities.map((one) => one.id))];
	const open = expanded !== null && ids.includes(expanded) ? expanded : void 0;
	const [busy, setBusy] = (0, import_react.useState)(open);
	if (open !== void 0 && busy !== open) setBusy(open);
	const close = () => open === void 0 && setBusy(void 0);
	(0, import_react.useEffect)(() => {
		if (open !== void 0 || busy === void 0) return;
		const over = setTimeout(() => setBusy(void 0), 1500);
		return () => clearTimeout(over);
	}, [open, busy]);
	const [places, setPlaces] = (0, import_react.useState)([]);
	const held = open ?? (busy !== void 0 && ids.includes(busy) ? busy : void 0);
	let [a, b] = ids;
	if (held !== void 0 && places[1] === held) [a, b] = [ids.find((id) => id !== held), held];
	else if (held !== void 0 && places[0] === held) [a, b] = [held, ids.find((id) => id !== held)];
	else if (held !== void 0 && held !== a) b = held;
	if (places[0] !== a || places[1] !== b) setPlaces([a, b]);
	const shown = [find(a), find(b)];
	const there = !!(shown[0] || shown[1]);
	const [stays, setStays] = (0, import_react.useState)(there);
	if (there && !stays) setStays(true);
	const was = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => {
		if (was.current !== void 0 && open === void 0 && expanded === was.current) setExpanded(null);
		was.current = open;
	}, [
		open,
		expanded,
		setExpanded
	]);
	const [news, setNews] = (0, import_react.useState)({
		words: "",
		n: 0
	});
	const heard = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const now = [a, b].filter((id) => id !== void 0);
		const fresh = heard.current ? now.filter((id) => !heard.current?.has(id)) : [];
		heard.current = /* @__PURE__ */ new Set([...activities.map((one) => one.id).filter((id) => heard.current?.has(id)), ...now]);
		const words = fresh.map((id) => activities.find((one) => one.id === id)?.label).join(", ");
		if (words) setNews(({ n }) => ({
			words,
			n: n + 1
		}));
	}, [
		activities,
		a,
		b
	]);
	const [begun, setBegun] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setBegun(true), []);
	(0, import_react.useLayoutEffect)(() => {
		if (!there && own.current?.contains(document.activeElement)) own.current.focus({ preventScroll: true });
	}, [there]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: hold,
		role: "group",
		"aria-label": label,
		"data-glass-skip": "",
		tabIndex: -1,
		className: `@container pointer-events-none flex justify-center outline-none ${fills(className)} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			role: "status",
			className: "sr-only fixed!",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: news.words }, news.n, false, {
				fileName: _jsxFileName,
				lineNumber: 386,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 385,
			columnNumber: 7
		}, this), stays && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Island, {
			shown,
			there,
			arrives: begun,
			expanded: open ?? null,
			busy: busy !== void 0,
			onClosed: close,
			onExpand: setExpanded,
			onGone: () => setStays(false),
			size,
			surface,
			tempo,
			contentClassName
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 388,
			columnNumber: 17
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 375,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassDynamicIsland as t };
