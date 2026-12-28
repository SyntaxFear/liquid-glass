import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { a as CommandInput, c as createCommandController, n as CommandEmpty, o as CommandItem, s as CommandList, t as Command } from "./command-K-ylY2dr.js";
import { At as upTo, mt as noContent, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, m as useGlassTempo, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Folder01Icon } from "./Folder01Icon-BEn3SpsW.js";
import { t as LayoutGridIcon } from "./LayoutGridIcon-OklTU5Jw.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/UsersIcon.js
var UsersIcon = [
	["path", {
		d: "M16.5 20V16.9852C16.5 16.364 16.2184 15.7658 15.6838 15.4494C14.1574 14.546 12.1714 14 10 14C7.82863 14 5.84261 14.546 4.31618 15.4494C3.78162 15.7658 3.5 16.364 3.5 16.9852V20",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["circle", {
		cx: "10",
		cy: "7.5",
		r: "3.5",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M20.5 20.001V16.9862C20.5 16.365 20.2184 15.7667 19.6838 15.4504C19.171 15.1468 18.6062 14.8837 18 14.668",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}],
	["path", {
		d: "M15 4.14453C16.4457 4.57481 17.5 5.91408 17.5 7.49959C17.5 9.0851 16.4457 10.4244 15 10.8547",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "3"
	}]
];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ZapIcon.js
var ZapIcon = [["path", {
	d: "M8.62814 12.6736H8.16918C6.68545 12.6736 5.94358 12.6736 5.62736 12.1844C5.31114 11.6953 5.61244 11.0138 6.21504 9.65083L8.02668 5.55323C8.57457 4.314 8.84852 3.69438 9.37997 3.34719C9.91142 3 10.5859 3 11.935 3H14.0244C15.6632 3 16.4826 3 16.7916 3.53535C17.1007 4.0707 16.6942 4.78588 15.8811 6.21623L14.8092 8.10188C14.405 8.81295 14.2029 9.16849 14.2057 9.45952C14.2094 9.83775 14.4105 10.1862 14.7354 10.377C14.9854 10.5239 15.3927 10.5239 16.2074 10.5239C17.2373 10.5239 17.7523 10.5239 18.0205 10.7022C18.3689 10.9338 18.5513 11.3482 18.4874 11.7632C18.4382 12.0826 18.0918 12.4656 17.399 13.2317L11.8639 19.3523C10.7767 20.5545 10.2331 21.1556 9.86807 20.9654C9.50303 20.7751 9.67833 19.9822 10.0289 18.3962L10.7157 15.2896C10.9826 14.082 11.1161 13.4782 10.7951 13.0759C10.4741 12.6736 9.85877 12.6736 8.62814 12.6736Z",
	stroke: "currentColor",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}]];
//#endregion
//#region src/components/liquid-glass/glass-search.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-search.tsx";
var HEIGHT = 48;
var DROPLETS = 4;
/**
* The field's own timing and measures, read on every render (the droplets' motion itself is the
* engine's: BUD and SPRINGS.bud* in engine.ts). These values are the look: do not tune them casually.
*/
/**
* The quick tempo (`tempo="quick"`, GlassTempo in engine.ts): Emil Kowalski's time for a list that
* opens. Critically damped, the field is within 2% of its results by 250 ms and shut by 200 (about
* 640 ms and 1.6 s by default); the text's room follows the droplets over 250 ms and 200.
*/
var SEARCH_QUICK = {
	opening: {
		mass: 1,
		stiffness: 545,
		damping: 47
	},
	closing: {
		mass: 1,
		stiffness: 841,
		damping: 58
	},
	rowMs: 250,
	rowBackMs: 200
};
var SEARCH = {
	/** The gap between droplets, and between the field and the first one (px). */
	gap: 8,
	/** The field keeps at least this much of itself (px) when its droplets are out: fewer come out of a narrow one. */
	bodyMin: 120,
	/**
	* The field growing into its results, and shutting over them: its height rides a spring with
	* some weight. More `mass` makes it slower to start and to stop (and, past what `damping`
	* holds, it swings past its place before it settles); more `stiffness` pulls it there harder;
	* more `damping` calms it. Shutting is the softer of the two, so an emptied field never snaps.
	*/
	opening: {
		mass: 7,
		stiffness: 586,
		damping: 132
	},
	closing: {
		mass: 4,
		stiffness: 307,
		damping: 132
	},
	/** Typed in while its droplets are out, the field takes them back in first: it opens this much later (ms). */
	meltMs: 91,
	/** The text's own room follows the field's end: over this long as the droplets come out (ms), and this long as they go back in. */
	rowMs: 500,
	rowBackMs: 248,
	/**
	* A droplet's icon rides with its droplet and comes in as it lands: it begins to show once the
	* droplet is `iconFrom` of the way out (0–1) and is all there at `iconTo`. On the way it fades
	* up, grows from its own centre (from `iconScale` × its size) and clears out of `iconBlur` px
	* of blur. Each droplet has its own way out, so the icons come in order.
	*/
	iconFrom: .7,
	iconTo: .99,
	iconScale: .4,
	iconBlur: 7,
	/** A placeholder too long for the field flows through it at this speed (px a second), its two copies this far apart (px). */
	flowSpeed: 44,
	flowGap: 40,
	/** With `arrive`: the field comes in over this long (ms), from this much larger (×). */
	arriveMs: 149,
	arriveScale: 1.1
};
var FLOW_FADE = "linear-gradient(to right,transparent,#000 14px,#000 calc(100% - 14px),transparent)";
var FLOW_MASK = {
	maskImage: FLOW_FADE,
	WebkitMaskImage: FLOW_FADE
};
var ARRIVE_CSS = `
@keyframes glass-search-in{from{opacity:0;scale:var(--glass-search-from,1.1);filter:blur(4px)}}
[data-glass-arrive]{animation:glass-search-in var(--glass-search-ms,149ms) cubic-bezier(.2,.9,.3,1.12)}
@keyframes glass-search-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-arrive]{animation:glass-search-fade .15s ease-out}}
`;
var OPTICS = {
	outlineColor: "#000000",
	outlineAlpha: .13,
	outlineWidth: .85,
	inner: .25,
	reflection: .25,
	caustic: .25,
	rim: .75,
	mirror: .25,
	saturation: 2,
	shadow: 1.74,
	shadowSoftness: 4.17,
	shadowOffset: 1.82,
	shadowFlush: true
};
var fallback = {
	clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
var svg = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true
};
var Lens = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	...svg,
	className: "size-[18px] shrink-0 opacity-60",
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
		cx: "11",
		cy: "11",
		r: "7"
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 219,
		columnNumber: 5
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "m20 20-3.5-3.5" }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 220,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName$1,
	lineNumber: 218,
	columnNumber: 3
}, void 0);
var fold = (text) => text.normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i").toLowerCase();
/** How well a result answers what was typed: 0 = not at all. The start of the label counts most, then the start of a word, then anywhere, then a keyword. */
function rank(item, typed) {
	if (!typed) return 1;
	const text = fold(item.label);
	if (text.startsWith(typed)) return 5;
	if (text.split(/[\s\-_./]+/).some((word) => word.startsWith(typed))) return 4;
	if (text.includes(typed)) return 3;
	if (item.keywords?.some((word) => fold(word).includes(typed))) return 2;
	return 0;
}
function GlassSearch({ layers, label, placeholder, onAction, onQueryChange, defaultLayer = null, onLayerChange, layersAfter = 2e3, arrive = false, empty = "No results", announcement, limit = 50, material = "clear", surface, tint: ownTint, blur: ownBlur, optics, tempo, className = "" }) {
	const { gap: GAP, bodyMin: BODY_MIN, meltMs: MELT_MS } = SEARCH;
	const time = useGlassTempo(tempo) === "quick" ? SEARCH_QUICK : SEARCH;
	const made = useGlassSurface(surface, ownTint === void 0 && ownBlur === void 0 && !optics ? DEFAULT_SURFACE : "liquid");
	const tint = ownTint ?? .74;
	const blur = ownBlur ?? 3.5;
	const glass = (0, import_react.useMemo)(() => ({
		...OPTICS,
		...optics,
		dark: {
			...OPTICS.dark,
			...optics?.dark
		}
	}), [optics]);
	const [colour, box] = (0, import_react.useMemo)(() => {
		const all = className.split(/\s+/);
		const paints = (name) => material === "tinted" && /(^|:)!?bg-/.test(name);
		return [all.filter(paints).join(" "), all.filter((name) => !paints(name)).join(" ")];
	}, [className, material]);
	const [controller] = (0, import_react.useState)(createCommandController);
	const [query, setQuery] = (0, import_react.useState)("");
	const revision = (0, import_react.useRef)(0);
	const [layer, setLayer] = (0, import_react.useState)(defaultLayer);
	const chosen = layers.find((l) => l.value === layer) ?? null;
	const active = query !== "" || chosen !== null;
	const pick = (next) => {
		revision.current++;
		setLayer(next);
		onLayerChange?.(next);
		controller.focus();
	};
	const type = (next) => {
		revision.current++;
		setQuery(next);
		onQueryChange?.(next);
	};
	const [remote, setRemote] = (0, import_react.useState)({});
	const [waiting, setWaiting] = (0, import_react.useState)(0);
	const layersRef = (0, import_react.useRef)(layers);
	layersRef.current = layers;
	(0, import_react.useEffect)(() => {
		if (!active) {
			setRemote({});
			return;
		}
		const asked = layersRef.current.filter((l) => l.search && (!layer || l.value === layer));
		if (!asked.length) return;
		const abort = new AbortController();
		let live = true;
		setWaiting(asked.length);
		for (const l of asked) Promise.resolve().then(() => l.search(query, abort.signal)).then((items) => live && setRemote((before) => ({
			...before,
			[l.value]: items
		})), () => {}).finally(() => live && setWaiting((n) => n - 1));
		return () => {
			live = false;
			abort.abort();
			setWaiting(0);
		};
	}, [
		query,
		layer,
		active
	]);
	const { rows, answered } = (0, import_react.useMemo)(() => {
		if (!active) return {
			rows: [],
			answered: /* @__PURE__ */ new Set()
		};
		const typed = fold(query.trim());
		const seen = /* @__PURE__ */ new Set();
		const found = [];
		for (const l of layers) {
			if (chosen && l !== chosen) continue;
			const own = (l.items ?? []).map((item) => ({
				item,
				score: rank(item, typed)
			}));
			const sent = (remote[l.value] ?? []).map((item) => ({
				item,
				score: Math.max(1, rank(item, typed))
			}));
			for (const { item, score } of [...own, ...sent]) {
				const key = `${l.value}:${item.value}`;
				if (score <= 0 || seen.has(key)) continue;
				seen.add(key);
				found.push({
					key,
					item,
					layer: l,
					score
				});
			}
		}
		return {
			rows: found.sort((a, b) => b.score - a.score).slice(0, Math.max(1, limit)),
			answered: new Set(found.map((row) => row.layer))
		};
	}, [
		active,
		query,
		layers,
		chosen,
		remote,
		limit
	]);
	const chips = (0, import_react.useMemo)(() => chosen ? [] : layers.filter((l) => answered.has(l)), [
		chosen,
		layers,
		answered
	]);
	const top = rows[0];
	const completion = top && query && query.length < 32 && top.item.label.length > query.length && fold(top.item.label.slice(0, query.length)) === fold(query) ? top.item.label.slice(query.length) : "";
	const loading = waiting > 0;
	const open = active && (rows.length > 0 || !loading);
	const [was, setWas] = (0, import_react.useState)(open);
	const [leaving, setLeaving] = (0, import_react.useState)(false);
	if (was !== open) {
		setWas(open);
		setLeaving(!open);
	}
	const last = (0, import_react.useRef)({
		rows,
		chips,
		root: !chosen
	});
	if (open) last.current = {
		rows,
		chips,
		root: !chosen
	};
	const shown = open ? {
		rows,
		chips,
		root: !chosen
	} : last.current;
	const body = (0, import_react.useRef)(null);
	const [bodyHeight, setBodyHeight] = (0, import_react.useState)(0);
	const [width, setWidth] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = body.current;
		const host = el?.closest("[data-glass-host]");
		if (!el || !host) return;
		const ro = new ResizeObserver(() => {
			setBodyHeight(el.offsetHeight);
			setWidth(host.offsetWidth);
		});
		ro.observe(el);
		ro.observe(host);
		return () => ro.disconnect();
	}, []);
	const [focused, setFocused] = (0, import_react.useState)(false);
	const [hovered, setHovered] = (0, import_react.useState)(false);
	const [rested, setRested] = (0, import_react.useState)(false);
	const fit = Math.min(DROPLETS, Math.floor((width - BODY_MIN) / (HEIGHT + GAP)));
	const droplets = layers.length > 1 && fit > 1 ? layers.slice(0, fit) : [];
	const waitable = (focused || hovered) && !active && droplets.length > 0;
	(0, import_react.useEffect)(() => {
		if (!waitable) {
			setRested(false);
			return;
		}
		const id = setTimeout(() => setRested(true), Math.max(0, layersAfter));
		return () => clearTimeout(id);
	}, [waitable, layersAfter]);
	const apart = waitable && rested;
	const room = droplets.length * (HEIGHT + GAP);
	const focus = `(var(--glass-drop-out, 1) - ${SEARCH.iconFrom}) / ${Math.max(.01, SEARCH.iconTo - SEARCH.iconFrom)}`;
	const [wasApart, setWasApart] = (0, import_react.useState)(apart);
	const [melting, setMelting] = (0, import_react.useState)(false);
	if (wasApart !== apart) {
		setWasApart(apart);
		setMelting(!apart);
	}
	(0, import_react.useEffect)(() => {
		if (!melting) return;
		const id = setTimeout(() => setMelting(false), MELT_MS);
		return () => clearTimeout(id);
	}, [melting, MELT_MS]);
	const host = (0, import_react.useRef)(null);
	const clip = (0, import_react.useRef)(null);
	const chipRow = (0, import_react.useRef)(null);
	useSideFade(chipRow, (open || leaving) && shown.chips.length > 1);
	const tall = (0, import_react.useRef)({
		x: HEIGHT,
		v: 0
	});
	const goal = HEIGHT + (open && !melting ? bodyHeight : 0);
	(0, import_react.useEffect)(() => {
		const el = host.current;
		const inside = clip.current;
		if (!el || !inside) return;
		const spring = tall.current;
		const land = () => {
			spring.x = goal;
			spring.v = 0;
			el.style.height = inside.style.height = `${goal}px`;
			el.dispatchEvent(new Event("glass-measure"));
			if (!open) setLeaving(false);
		};
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
		const growing = Math.abs(spring.v) > .5;
		if (open && !growing && spring.x > 48.5) return land();
		const advance = (dt) => {
			const { mass, stiffness, damping } = open ? time.opening : time.closing;
			const m = Math.max(.05, mass);
			const k = Math.max(1, stiffness);
			const moving = stepSpring(spring, goal, {
				omega: Math.sqrt(k / m),
				zeta: Math.max(.05, damping) / (2 * Math.sqrt(k * m))
			}, Math.min(dt, 1 / 30));
			inside.style.height = el.style.height;
			el.style.height = `${Math.max(HEIGHT * .85, spring.x).toFixed(2)}px`;
			el.dispatchEvent(new Event("glass-measure"));
			if (!moving) land();
			return moving;
		};
		let done = false;
		const engine = getGlassEngine();
		if (engine) {
			const release = engine.drive((dt) => !done && advance(dt));
			return () => {
				done = true;
				release();
			};
		}
		let raf = 0;
		let last = 0;
		const tick = (now) => {
			const dt = last ? (now - last) / 1e3 : 1 / 60;
			last = now;
			if (advance(dt)) raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [
		goal,
		open,
		time
	]);
	const room2 = (0, import_react.useRef)(null);
	const sizer = (0, import_react.useRef)(null);
	const [flow, setFlow] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const box = room2.current;
		const text = sizer.current;
		if (!box || !text) return;
		const measure = () => setFlow(text.offsetWidth > box.clientWidth + .5 ? text.offsetWidth : 0);
		const ro = new ResizeObserver(measure);
		ro.observe(box);
		ro.observe(text);
		return () => ro.disconnect();
	}, []);
	const onKeyDown = (e) => {
		if (isComposing(e)) return;
		const input = e.currentTarget;
		const atEnd = input.selectionStart === query.length && input.selectionEnd === query.length;
		if (completion && top && (e.key === "Tab" && !e.shiftKey || e.key === "ArrowRight" && atEnd)) {
			e.preventDefault();
			type(top.item.label);
		} else if (e.key === "Backspace" && !query && chosen) {
			e.preventDefault();
			pick(null);
		} else if (e.key === "Escape" && (query || chosen)) {
			e.preventDefault();
			if (query) type("");
			else pick(null);
		}
	};
	const onPointerDown = (e) => {
		if (e.target instanceof Element && e.target.closest("button, input, [role=\"option\"]")) return;
		e.preventDefault();
		controller.focus();
	};
	const line = (row, rootList) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "grid size-7 shrink-0 place-items-center [&_svg]:size-5",
			children: row.item.icon ?? row.layer.icon
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 529,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "block truncate text-[15px] leading-5 font-medium",
				children: row.item.label
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 533,
				columnNumber: 9
			}, this), row.item.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "block truncate text-xs leading-4 opacity-60",
				children: row.item.description
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 534,
				columnNumber: 34
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 532,
			columnNumber: 7
		}, this),
		rootList && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "shrink-0 pr-1 text-xs opacity-50",
			children: row.layer.label
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 536,
			columnNumber: 20
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 528,
		columnNumber: 5
	}, this);
	const rowClass = "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-1.5 outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-current/10 data-[pending]:opacity-60";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Command, {
		controller,
		query,
		onQueryChange: type,
		filter: false,
		status: loading ? "loading" : "idle",
		announcement,
		onAction: (value) => {
			const row = rows.find((r) => r.key === value);
			if (!row) return;
			const selected = ++revision.current;
			const result = onAction?.(row.item, row.layer);
			Promise.resolve(result).then(() => {
				if (selected === revision.current) type("");
			});
			return result;
		},
		onFocus: () => setFocused(true),
		onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false),
		onPointerEnter: (e) => e.pointerType === "mouse" && setHovered(true),
		onPointerLeave: () => setHovered(false),
		"data-glass-arrive": arrive ? "" : void 0,
		style: arrive ? {
			"--glass-search-from": SEARCH.arriveScale,
			"--glass-search-ms": `${SEARCH.arriveMs}ms`
		} : void 0,
		className: `relative h-12 ${ownHeight(className) ? "" : "min-h-12"} ${upTo(className, "w-80", "w-80")} ${noContent(className, "[--glass-own:20rem]")} ${open || leaving ? "z-20" : ""} ${box}`,
		children: [arrive && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
			href: "liquid-glass-search",
			precedence: "default",
			children: ARRIVE_CSS
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 571,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: host,
			"data-glass-host": "",
			"data-state": open ? "open" : "closed",
			onPointerDown,
			className: `group/glass absolute inset-x-0 top-0 h-12 cursor-text rounded-[24px] text-[16px] ${fallback[material]} ${colour}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
					material,
					surface: made,
					tint,
					blur,
					swell: false,
					droplet: apart ? "apart" : "merged",
					restHeight: HEIGHT,
					optics: glass
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 583,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: clip,
					className: "absolute inset-x-0 top-0 h-12 overflow-hidden rounded-[inherit]",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex h-12 items-center gap-2.5 pl-4 transition-[padding] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
						style: {
							paddingRight: apart ? room + 8 : 14,
							transitionDuration: `${apart ? time.rowMs : time.rowBackMs}ms`
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lens, {}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 586,
								columnNumber: 13
							}, this),
							chosen && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-label": chosen.label,
								"aria-pressed": "true",
								onClick: () => pick(null),
								className: "inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-current/10 pr-2.5 pl-2 text-[13px] font-medium outline-none select-none hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-3.5 [&_svg]:shrink-0",
								children: [chosen.icon, chosen.label]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 588,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								ref: room2,
								className: "relative h-full min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandInput, {
										"aria-label": label,
										render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { "aria-expanded": open }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 603,
											columnNumber: 25
										}, this),
										placeholder,
										onKeyDown,
										autoComplete: "off",
										autoCorrect: "off",
										spellCheck: false,
										enterKeyHint: "search",
										className: "relative h-full w-full bg-transparent font-medium outline-none placeholder:text-transparent autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 600,
										columnNumber: 15
									}, this),
									placeholder && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": true,
										className: "pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre text-current/50",
										style: flow && !query ? FLOW_MASK : void 0,
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											ref: sizer,
											className: "invisible absolute",
											children: placeholder
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 615,
											columnNumber: 19
										}, this), query ? null : flow ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											"data-glass-marquee": "",
											className: "flex w-max",
											style: { "--glass-marquee-duration": `${((flow + SEARCH.flowGap) / Math.max(1, SEARCH.flowSpeed)).toFixed(2)}s` },
											children: [0, 1].map((half) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												style: { paddingRight: SEARCH.flowGap },
												children: placeholder
											}, half, false, {
												fileName: _jsxFileName$1,
												lineNumber: 621,
												columnNumber: 25
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 619,
											columnNumber: 21
										}, this) : placeholder]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 614,
										columnNumber: 17
									}, this),
									completion && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": true,
										className: "pointer-events-none absolute inset-0 flex items-center overflow-hidden font-medium whitespace-pre",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "invisible",
												children: query
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 633,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "rounded-[5px] bg-current/15",
												children: completion
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 634,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "truncate font-normal opacity-50",
												children: [" — ", top.layer.label]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 635,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 632,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 599,
								columnNumber: 13
							}, this),
							open && top && !melting && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"aria-hidden": true,
								className: "grid size-6 shrink-0 place-items-center [&_svg]:size-5",
								children: top.item.icon ?? top.layer.icon
							}, top.key, false, {
								fileName: _jsxFileName$1,
								lineNumber: 641,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 585,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: body,
						children: [
							(open || leaving) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"aria-hidden": true,
								className: `mx-4 h-px bg-current/10 transition-opacity duration-200 ease-out ${open ? "opacity-100" : "opacity-0"}`
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 648,
								columnNumber: 35
							}, this),
							(open || leaving) && shown.chips.length > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								ref: chipRow,
								className: "flex gap-1.5 overflow-x-auto px-3 pt-2.5 [scrollbar-width:none]",
								children: shown.chips.map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"data-glass-pick": "",
									"aria-pressed": "false",
									tabIndex: open ? 0 : -1,
									onClick: () => pick(l.value),
									className: "inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-current/10 pr-2.5 pl-2 text-[13px] font-medium whitespace-nowrap outline-none select-none hover:bg-current/15 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-3.5 [&_svg]:shrink-0",
									children: [l.icon, l.label]
								}, l.value, true, {
									fileName: _jsxFileName$1,
									lineNumber: 652,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 650,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandList, {
								tabIndex: -1,
								className: `max-h-[min(20rem,60vh)] overflow-y-auto overscroll-contain outline-none ${NO_BARS} ${open && rows.length ? "p-1.5" : ""}`,
								children: open && rows.map((row) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandItem, {
									value: row.key,
									label: row.item.label,
									disabled: row.item.disabled,
									"data-glass-item": "",
									className: rowClass,
									children: line(row, shown.root)
								}, row.key, false, {
									fileName: _jsxFileName$1,
									lineNumber: 671,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 668,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 676,
								columnNumber: 13
							}, this),
							leaving && shown.rows.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"aria-hidden": true,
								className: "max-h-[min(20rem,60vh)] overflow-hidden p-1.5",
								children: shown.rows.map((row, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									"data-highlighted": i === 0 ? "" : void 0,
									className: rowClass,
									children: line(row, shown.root)
								}, row.key, false, {
									fileName: _jsxFileName$1,
									lineNumber: 681,
									columnNumber: 19
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 679,
								columnNumber: 15
							}, this),
							open && !loading && rows.length === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandEmpty, {
								className: "px-4 py-6 text-center text-sm opacity-60",
								children: empty
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 688,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 646,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 584,
					columnNumber: 9
				}, this),
				droplets.map((l, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"data-glass-drop": "",
					"aria-label": l.label,
					title: l.label,
					"aria-pressed": "false",
					"aria-hidden": !apart || void 0,
					tabIndex: apart ? 0 : -1,
					onClick: () => pick(l.value),
					style: {
						right: (droplets.length - 1 - i) * (HEIGHT + GAP),
						translate: "var(--glass-drop-x, 0px) 0",
						scale: "var(--glass-drop-size, 1)"
					},
					className: `absolute top-0 grid size-12 cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] [&_svg]:size-5 ${apart ? "" : "pointer-events-none [[data-glass-host]:not([data-glass-ready])_&]:opacity-0"}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						"data-glass-fallback": "",
						className: `absolute inset-0 -z-10 rounded-full ${colour || "border border-black/10 bg-white/70 backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70"}`
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 710,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: "grid place-items-center",
						style: {
							opacity: `clamp(0, ${focus}, 1)`,
							scale: `calc(${SEARCH.iconScale} + ${1 - SEARCH.iconScale} * clamp(0, ${focus}, 1))`,
							filter: `blur(calc((1 - clamp(0, ${focus}, 1)) * ${SEARCH.iconBlur}px))`
						},
						children: l.icon
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 711,
						columnNumber: 13
					}, this)]
				}, l.value, true, {
					fileName: _jsxFileName$1,
					lineNumber: 696,
					columnNumber: 11
				}, this))
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 575,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 543,
		columnNumber: 5
	}, this);
}
//#endregion
//#region src/docs/demos/glass-search-basic.tsx
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-search-basic.tsx";
var files = [
	"Friday khutbah notes.md",
	"Hajj checklist.pdf",
	"Nawawi forty hadith.pdf",
	"Ramadan plan.md",
	"Sirah reading list.md",
	"Zakat sheet.xlsx"
];
var layers = [
	{
		value: "apps",
		label: "Apps",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: LayoutGridIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 11
		}, void 0),
		items: [
			{
				value: "calendar",
				label: "Calendar",
				keywords: ["hijri"]
			},
			{
				value: "maps",
				label: "Maps"
			},
			{
				value: "notes",
				label: "Notes"
			},
			{
				value: "prayer-times",
				label: "Prayer times",
				keywords: ["salah", "adhan"]
			},
			{
				value: "qibla",
				label: "Qibla",
				keywords: ["compass", "kaaba"]
			},
			{
				value: "quran",
				label: "Quran",
				keywords: ["mushaf"]
			}
		]
	},
	{
		value: "files",
		label: "Files",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Folder01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 11
		}, void 0),
		search: (query, signal) => new Promise((resolve) => {
			const id = setTimeout(() => resolve(files.filter((name) => name.toLowerCase().includes(query.toLowerCase())).map((name) => ({
				value: name,
				label: name,
				description: "Documents"
			}))), 500);
			signal.addEventListener("abort", () => clearTimeout(id));
		})
	},
	{
		value: "people",
		label: "People",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UsersIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 11
		}, void 0),
		items: [
			{
				value: "bilal",
				label: "Bilal ibn Rabah",
				description: "The first muezzin"
			},
			{
				value: "muadh",
				label: "Muadh ibn Jabal",
				description: "Teacher of Yemen"
			},
			{
				value: "musab",
				label: "Musab ibn Umayr",
				description: "Envoy to Medina"
			},
			{
				value: "umar",
				label: "Umar ibn al-Khattab",
				description: "Al-Faruq"
			}
		]
	},
	{
		value: "actions",
		label: "Actions",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ZapIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 48,
			columnNumber: 11
		}, void 0),
		items: [
			{
				value: "new-note",
				label: "New note",
				keywords: ["create", "write"]
			},
			{
				value: "sadaqah",
				label: "Give sadaqah",
				keywords: ["charity", "donate"]
			},
			{
				value: "mute",
				label: "Mute for prayer",
				keywords: ["silence", "quiet"]
			},
			{
				value: "night",
				label: "Night mode",
				keywords: ["dark"]
			}
		]
	}
];
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [opened, setOpened] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 80,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 81,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 79,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 77,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSearch, {
			label: "Search",
			placeholder: opened ? `Opened ${opened}. Search again` : "Search",
			layers,
			limit: 3,
			className: "w-full max-w-md",
			onAction: (item) => setOpened(item.label)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 86,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 76,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
