import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { n as idPart } from "./attrs-0kpTBztJ.js";
import { n as direct, r as live } from "./live-DZF8lU4H.js";
import { i as orientationOf } from "./collection-C1b1s1N_.js";
import { n as keyWhileBound, t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as checkName } from "./name-check-24rybc2I.js";
import { C as LINE, G as TONE, M as PLATE, Q as fills, c as FILLED, f as FRAMED } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController } from "./glass-tooltip-C-xyy9L5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { r as SpinnerOver, t as AT_WORK } from "./glass-spinner-CrhSBxxL.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/timeline/timeline.js
var noPositions = {};
var itemSelector = "[data-slot=\"timeline-item\"]";
var fromOptions = (options) => ({
	orientation: orientationOf(options.orientation, "vertical"),
	feed: !!options.feed,
	busy: !!options.busy
});
var statusAttrs = (status) => ({
	"data-complete": status === "complete" ? "" : void 0,
	"data-current": status === "current" ? "" : void 0,
	"data-upcoming": status === "upcoming" ? "" : void 0
});
var pageStep = (event) => event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ? void 0 : event.key === "PageDown" ? 1 : event.key === "PageUp" ? -1 : void 0;
var partId = (id, part, key) => `${id}-${part}-${idPart(key)}`;
function timelineApiBody(context) {
	const { store, options } = context;
	const roving = createRovingFocus(context, {
		slot: "item",
		key: "stop",
		orientation: () => store.get().orientation,
		loop: () => options().loop ?? true,
		preferred: (item) => item.props?.status === "current",
		onItemsChange: measure
	});
	function measure() {
		const items = roving.items();
		const keys = items.map((item) => item.key);
		context.element("root")?.style.setProperty("--timeline-count", String(keys.length));
		items.forEach((item, index) => item.el.style.setProperty("--timeline-index", String(index)));
		const { feed } = store.get();
		store.set({
			first: keys[0] ?? null,
			last: keys[keys.length - 1] ?? null,
			positions: feed ? Object.fromEntries(keys.map((key, index) => [key, index + 1])) : noPositions,
			size: feed ? keys.length : 0
		});
	}
	function keydown(event, el) {
		if (event.defaultPrevented) return;
		const step = store.get().feed ? pageStep(event) : void 0;
		if (step) {
			const items = roving.items();
			const next = items[items.findIndex((item) => item.el === el) + step];
			if (next) {
				event.preventDefault();
				next.el.focus();
			}
			return;
		}
		if (event.target === el && !event.shiftKey) roving.keydown(event, el);
	}
	return {
		focus: (value) => roving.focus(value),
		internal: {
			roving,
			measure,
			keydown
		}
	};
}
var timelineApi = timelineApiBody;
var itemState = (state, props) => ({
	status: props.status,
	orientation: state.orientation
});
var itemPartAttrs = (state, props) => ({
	...statusAttrs(props.status),
	"data-orientation": state.orientation
});
var insideItem = selects({
	stop: [],
	first: [],
	last: [],
	positions: [],
	size: [],
	titles: [],
	times: [],
	descriptions: [],
	bound: []
});
var itemProps = {
	value: {
		kind: "string",
		from: "item"
	},
	status: {
		kind: "string",
		from: "item.status"
	}
};
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/timeline.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "timeline",
	options: {
		orientation: "string",
		loop: "boolean",
		feed: "boolean",
		busy: "boolean",
		controller: "value"
	},
	state: (options) => ({
		...fromOptions(options),
		stop: null,
		first: null,
		last: null,
		positions: noPositions,
		size: 0,
		titles: [],
		times: [],
		descriptions: [],
		bound: false
	}),
	live: [
		"first",
		"last",
		"positions",
		"size",
		"times",
		"descriptions"
	],
	sync: fromOptions,
	api: timelineApi,
	slots: (slot) => ({
		root: slot({
			role: (state) => state.feed ? "feed" : "list",
			roles: ["list", "feed"],
			selects: selects({
				stop: [],
				first: [],
				last: [],
				positions: [],
				size: [],
				titles: [],
				times: [],
				descriptions: [],
				bound: []
			}),
			state: (state) => ({
				orientation: state.orientation,
				feed: state.feed,
				busy: state.busy
			}),
			attrs: (state) => ({
				"aria-busy": state.feed && state.busy ? "true" : void 0,
				"data-orientation": state.orientation,
				"data-busy": state.feed && state.busy ? "" : void 0
			}),
			bind(el, { api, id, store }) {
				if (store.get().feed) checkName(el, "Timeline", {
					component: "timeline",
					id
				});
				api.internal.measure();
				let feed = store.get().feed;
				const unflag = flagWhileBound(store, "bound");
				const unsubscribe = store.subscribe(() => {
					if (store.get().feed !== feed) {
						feed = store.get().feed;
						queueMicrotask(api.internal.measure);
					}
				});
				if (typeof MutationObserver === "undefined") return () => {
					unflag();
					unsubscribe();
				};
				const observer = new MutationObserver((records) => {
					if (records.some(({ addedNodes }) => [...addedNodes].some((node) => node instanceof Element && (node.matches(itemSelector) || !!node.querySelector(itemSelector))))) queueMicrotask(api.internal.measure);
				});
				observer.observe(el, {
					childList: true,
					subtree: true
				});
				return () => {
					observer.disconnect();
					unflag();
					unsubscribe();
					el.style.removeProperty("--timeline-count");
				};
			}
		}),
		item: slot({
			role: (state) => state.feed ? "article" : "listitem",
			roles: ["listitem", "article"],
			props: {
				value: "id",
				status: "string"
			},
			selects: selects({
				stop: ({ key }) => [key, null],
				first: ({ key }) => [key],
				last: ({ key }) => [key],
				positions: ({ key }) => [key],
				titles: ({ key }) => [key],
				times: ({ key }) => [key],
				descriptions: ({ key }) => [key]
			}),
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { id, key, props, api }) => ({
				tabindex: api.internal.roving.tabIndex(state, {
					key,
					props
				}),
				"aria-current": props.status === "current" ? "step" : void 0,
				"aria-labelledby": !state.bound || state.titles.includes(key) ? partId(id, "title", key) : void 0,
				...itemPartAttrs(state, props)
			}),
			direct: direct(["aria-labelledby"]),
			live: live((state, { id, key }) => {
				const position = state.positions[key];
				const described = [state.times.includes(key) && partId(id, "time", key), state.descriptions.includes(key) && partId(id, "description", key)].filter(Boolean);
				return {
					"aria-describedby": described.length ? described.join(" ") : void 0,
					"aria-posinset": position === void 0 ? void 0 : String(position),
					"aria-setsize": position === void 0 ? void 0 : String(state.size),
					"data-first": state.first === key ? "" : void 0,
					"data-last": state.last === key ? "" : void 0
				};
			}),
			on: { keydown: (event, { el, api }) => api.internal.keydown(event, el) },
			bind(el, part) {
				const leave = part.api.internal.roving.bind(el, part);
				return () => {
					leave();
					el.style.removeProperty("--timeline-index");
				};
			}
		}),
		marker: slot({
			props: itemProps,
			selects: insideItem,
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { props }) => ({
				"aria-hidden": "true",
				...itemPartAttrs(state, props)
			})
		}),
		connector: slot({
			props: itemProps,
			selects: insideItem,
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { props }) => ({
				"aria-hidden": "true",
				...itemPartAttrs(state, props)
			})
		}),
		time: slot({
			props: itemProps,
			selects: insideItem,
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { id, key, props }) => ({
				id: partId(id, "time", key),
				...itemPartAttrs(state, props)
			}),
			bind: (el, { key, store }) => keyWhileBound(store, "times", key)
		}),
		title: slot({
			props: itemProps,
			selects: insideItem,
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { id, key, props }) => ({
				id: partId(id, "title", key),
				...itemPartAttrs(state, props)
			}),
			bind: (el, { key, store }) => keyWhileBound(store, "titles", key)
		}),
		description: slot({
			props: itemProps,
			selects: insideItem,
			state: (state, { props }) => itemState(state, props),
			attrs: (state, { id, key, props }) => ({
				id: partId(id, "description", key),
				...itemPartAttrs(state, props)
			}),
			bind: (el, { key, store }) => keyWhileBound(store, "descriptions", key)
		})
	})
}), {
	root: "div",
	item: "div",
	marker: "div",
	connector: "div",
	time: "time",
	title: "div",
	description: "div"
});
var Timeline = parts.Root;
var TimelineItem = parts.Item;
var TimelineMarker = parts.Marker;
parts.Connector;
var TimelineTime = parts.Time;
var TimelineTitle = parts.Title;
var TimelineDescription = parts.Description;
//#endregion
//#region src/components/liquid-glass/glass-timeline.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-timeline.tsx";
/** Each size: the disc, the dot and a line of the text (px), and what they wear. */
var SIZE = {
	sm: {
		disc: 24,
		dot: 8,
		line: 18,
		words: "text-[13px] leading-[18px]",
		second: "text-xs leading-[18px]",
		icon: "text-[11px] [&>svg]:size-3.5"
	},
	md: {
		disc: 32,
		dot: 10,
		line: 20,
		words: "text-[15px] leading-5",
		second: "text-[13px] leading-5",
		icon: "text-xs [&>svg]:size-4"
	},
	lg: {
		disc: 40,
		dot: 12,
		line: 24,
		words: "text-[17px] leading-6",
		second: "text-sm leading-6",
		icon: "text-sm [&>svg]:size-5"
	}
};
var beat = (change) => {
	const timer = setInterval(change, 15e3);
	document.addEventListener("visibilitychange", change);
	return () => {
		clearInterval(timer);
		document.removeEventListener("visibilitychange", change);
	};
};
/** The minute it is, as it goes by. `null` on the server and while hydrating: its clock and its zone are not the visitor's. */
var useMinute = () => (0, import_react.useSyncExternalStore)(beat, () => Math.floor(Date.now() / 6e4), () => null);
var MINUTE = 6e4;
var DAY = 864e5;
/** What a clock on the wall says at a moment, as if it hung in Greenwich: with days and hours made like this there is no zone left to mind. */
var wallOf = (at) => at - new Date(at).getTimezoneOffset() * MINUTE;
var dayOf = (wall) => Math.floor(wall / DAY);
/** `here`: in the visitor's zone. (On the server a moment is told as Greenwich has it; a time written with no zone is the same everywhere.) */
function readTime(time, here) {
	if (time === void 0 || time === null) return null;
	const given = typeof time === "string" ? time.trim().replace(" ", "T") : time;
	const zoned = typeof given !== "string" || /T.*(Z|[+-]\d\d:?\d\d)$/i.test(given);
	const whole = typeof given === "string" && !/T/i.test(given);
	const read = +new Date(zoned || whole ? given : `${given}Z`);
	if (Number.isNaN(read)) return null;
	const wall = zoned && here ? wallOf(read) : read;
	return {
		at: zoned || whole || !here ? read : +new Date(given),
		wall,
		whole,
		iso: typeof given === "string" ? given : new Date(given).toISOString()
	};
}
/** A name of a day begins with a capital, but in Georgian, which has none. */
var capital = (words, locale) => /^\p{Script=Georgian}/u.test(words) ? words : words.replace(/^\p{L}/u, (first) => first.toLocaleUpperCase(locale));
function useWords(locale) {
	return (0, import_react.useMemo)(() => {
		const make = (options) => new Intl.DateTimeFormat(locale, {
			timeZone: "UTC",
			...options
		});
		const near = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
		const clock = make({ timeStyle: "short" });
		const exact = make({
			dateStyle: "full",
			timeStyle: "short"
		});
		const day = make({ dateStyle: "full" });
		const short = make({
			day: "numeric",
			month: "long"
		});
		const long = make({
			day: "numeric",
			month: "long",
			year: "numeric"
		});
		const week = make({
			weekday: "long",
			day: "numeric",
			month: "long"
		});
		const yearOf = (wall) => new Date(wall).getUTCFullYear();
		return {
			exact: ({ wall, whole }) => (whole ? day : exact).format(wall),
			clock: ({ wall, whole }) => whole ? null : clock.format(wall),
			/** As one says it: `now` is the visitor's, in minutes. */
			ago({ at, wall, whole }, now) {
				if (now === null) return long.format(wall);
				const today = wallOf(now * MINUTE);
				const days = dayOf(wall) - dayOf(today);
				const minutes = Math.floor(at / MINUTE) - now;
				if (!whole && Math.abs(minutes) < 60) return minutes ? near.format(minutes, "minute") : near.format(0, "second");
				if (!whole && (!days || Math.abs(minutes) < 720)) return near.format(Math.round(minutes / 60), "hour");
				if (Math.abs(days) < 7) return near.format(days, "day");
				return (yearOf(wall) === yearOf(today) ? short : long).format(wall);
			},
			/** The name of a day over its events. */
			day(wall, now) {
				if (now === null) return long.format(wall);
				const today = wallOf(now * MINUTE);
				const days = dayOf(wall) - dayOf(today);
				return capital(Math.abs(days) < 2 ? near.format(days, "day") : (yearOf(wall) === yearOf(today) ? week : long).format(wall), locale);
			}
		};
	}, [locale]);
}
var EVENT = "[data-glass-timeline-event]";
/** How long it takes to a dot that is this far (ms and px), and at most. */
var PACE = {
	least: 250,
	perPx: 1.5,
	most: 600
};
/** When a move on `EASE`'s curve has come this far, as a share of its time: a dot turns blue as the line gets there. */
function timeAt(share) {
	for (let t = 0; t < 1; t += .02) {
		const [a, b, c] = [
			3 * (1 - t) ** 2 * t,
			3 * (1 - t) * t * t,
			t ** 3
		];
		if (.8 * a + b + c >= share) return .2 * a + .2 * b + c;
	}
	return 1;
}
/** How far from the side of a row that scrolls the active event is kept (px): clear of the fade. */
var ASIDE = 32;
/**
* Draws `line` from the marker at the beginning to the one that is `active`, the first time that is in
* view; from there it goes along when another one is. It is as long as the list and only scaled. A list
* that changes its size has the line in its place at once. A row scrolls to its active event.
* The box the line stands in has a hole for every disc, which is half clear and would show it.
*/
function useDrawn(root, line, active, { across, reversed }) {
	const [seen, setSeen] = (0, import_react.useState)(false);
	const shown = (0, import_react.useRef)(false);
	/** How far it is drawn now (px). */
	const drawn = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		const bar = line.current;
		const markers = () => [...el?.querySelectorAll("[data-glass-timeline-marker]") ?? []];
		const goal = markers().find((marker) => marker.hasAttribute("data-current"));
		if (!el || !bar) return;
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!goal) {
			drawn.current = 0;
			for (const marker of markers()) marker.style.transitionDelay = "";
			bar.style.transitionDuration = "250ms";
			bar.style.scale = across ? "0 1" : "1 0";
			return;
		}
		const middle = (part) => {
			const box = part.getBoundingClientRect();
			return across ? box.left + box.width / 2 : box.top + box.height / 2;
		};
		const place = (moves) => {
			const all = markers();
			if (reversed) all.reverse();
			if (!all.length || !goal.isConnected) return;
			const start = middle(all[0]);
			const far = Math.abs(middle(goal) - start);
			const box = el.getBoundingClientRect();
			const holes = all.filter((marker) => marker.hasAttribute("data-disc")).map((marker) => {
				const disc = marker.firstElementChild.getBoundingClientRect();
				return across ? [disc.left - box.left, disc.right - box.left] : [disc.top - box.top, disc.bottom - box.top];
			}).sort(([a], [b]) => a - b);
			bar.parentElement.style.maskImage = holes.length ? `linear-gradient(to ${across ? "right" : "bottom"}, ${holes.map(([a, b]) => `#000 ${a}px, #0000 ${a}px, #0000 ${b}px, #000 ${b}px`).join(", ")})` : "";
			const whole = Math.max(1, across ? box.width : box.height);
			const from = drawn.current;
			const time = moves && !still ? Math.min(PACE.most, PACE.least + Math.abs(far - from) * PACE.perPx) : 0;
			drawn.current = far;
			for (const marker of all) {
				const at = Math.abs(middle(marker) - start);
				marker.style.transitionDelay = time && at > from ? `${Math.round(time * timeAt((at - from) / (far - from || 1)))}ms` : "";
			}
			const offset = across ? Math.min(Math.abs(start - box.left), Math.abs(box.right - start)) : reversed ? box.bottom - start : start - box.top;
			bar.style.transitionDuration = `${time}ms`;
			bar.style.top = bar.style.bottom = bar.style.insetInlineStart = "";
			bar.style[across ? "insetInlineStart" : reversed ? "bottom" : "top"] = `${offset}px`;
			bar.style.scale = across ? `${far / whole} 1` : `1 ${far / whole}`;
		};
		const row = across && el.parentElement;
		const event = goal.closest(EVENT)?.lastElementChild;
		if (row && event) {
			const [a, b] = [event.getBoundingClientRect(), row.getBoundingClientRect()];
			const over = a.right > b.right ? Math.min(a.right - b.right + ASIDE, a.left - b.left - ASIDE) : a.left < b.left ? a.left - b.left - ASIDE : 0;
			if (over) row.scrollBy({
				left: over,
				behavior: shown.current && !still ? "smooth" : "instant"
			});
		}
		if (shown.current) place(true);
		const view = new IntersectionObserver((entries) => {
			if (shown.current || !entries.some((entry) => entry.isIntersecting)) return;
			shown.current = true;
			setSeen(true);
			place(true);
		});
		view.observe(row ? el : goal);
		let { offsetWidth: width, offsetHeight: height } = el;
		const size = new ResizeObserver(() => {
			if (el.offsetWidth === width && el.offsetHeight === height) return;
			width = el.offsetWidth;
			height = el.offsetHeight;
			if (shown.current) place(false);
		});
		size.observe(el);
		return () => {
			view.disconnect();
			size.disconnect();
		};
	}, [
		root,
		line,
		active,
		across,
		reversed
	]);
	return seen;
}
/** When there is no more it goes, and hands the focus to the first event it brought. */
function More({ label, list, onLoadMore, className }) {
	const button = (0, import_react.useRef)(null);
	const had = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const el = button.current;
		const under = list.current;
		return () => {
			if (!el?.contains(document.activeElement)) return;
			queueMicrotask(() => {
				const events = under?.querySelectorAll(EVENT);
				if (!el.isConnected) (events?.[had.current] ?? events?.[0])?.focus();
			});
		};
	}, [list]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: button,
		className: `flex ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			className: AT_WORK,
			onClick: () => {
				had.current = list.current?.querySelectorAll(EVENT).length ?? 0;
				return onLoadMore();
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SpinnerOver, { children: label }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 308,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 300,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 299,
		columnNumber: 5
	}, this);
}
function GlassTimeline({ items, orientation = "vertical", reversed = false, alternate = false, groupByDay = false, size = "md", onLoadMore, loadMoreLabel = "Load more", locale: ownLocale, className = "", style, "aria-label": label, "aria-labelledby": labelledby, ...rest }) {
	const id = (0, import_react.useId)();
	const locale = usePageLocale(ownLocale);
	const now = useMinute();
	const words = useWords(locale);
	const across = orientation === "horizontal";
	const groups = groupByDay && !across;
	const sides = alternate && !across;
	const s = SIZE[size];
	const [tips] = (0, import_react.useState)(createTooltipController);
	const scroller = (0, import_react.useRef)(null);
	const list = (0, import_react.useRef)(null);
	const line = (0, import_react.useRef)(null);
	useSideFade(scroller, across);
	const active = items.findIndex((item) => item.active);
	const drawn = useDrawn(list, line, items[active]?.id, {
		across,
		reversed
	});
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	const discs = items.some((item) => item.icon);
	const room = discs ? s.disc : 12;
	const middle = Math.max(s.line, discs ? s.disc : 0) / 2;
	const place = {
		"--at": `${middle}px`,
		"--room": `${room}px`,
		"--down": `${middle - s.line / 2}px`
	};
	/** The hairline beside an event, or beside the name of a day: from the marker before it to the one after. */
	const hairline = (first, last, disc = false) => {
		const more = last && !!onLoadMore && !across;
		const ends = across ? last ? "w-[calc(var(--room)/2)]" : "end-0" : last && !more ? "h-(--at)" : "bottom-0";
		if (last && !more && (first || disc)) return null;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: `absolute -z-1 ${LINE} ${across ? "top-[calc(var(--at)-1px)] h-0.5" : `start-[calc(var(--room)/2-1px)] w-0.5 ${sides ? "@min-[640px]/timeline:start-[calc(50%-1px)]" : ""}`} ${across ? disc ? "start-(--room)" : first ? "start-[calc(var(--room)/2)]" : "start-0" : disc ? "top-[calc(var(--at)+var(--room)/2)]" : first ? "top-(--at)" : "top-0"} ${ends} ${more ? "[mask-image:linear-gradient(#000_30%,transparent)]" : ""}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 364,
			columnNumber: 12
		}, this);
	};
	const event = (item, i) => {
		const when = readTime(item.time, now !== null);
		const status = active < 0 ? void 0 : i === active ? "current" : i < active !== reversed ? "complete" : "upcoming";
		const far = status === "upcoming";
		const time = item.timeLabel || when && (groups ? words.clock(when) : words.ago(when, now));
		const turned = sides && i % 2 === 1;
		const blue = drawn && status === "complete";
		const lit = drawn && status === "current";
		const { solid } = TONE[item.tone ?? "neutral"];
		const said = `tabular-nums opacity-70 ${s.second}`;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineItem, {
			value: item.id,
			status,
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 383,
				columnNumber: 17
			}, this),
			"data-glass-timeline-event": "",
			className: `group/event relative outline-none transition-opacity duration-150 ${across ? "w-44 shrink-0 grow pe-6" : i === items.length - 1 && !onLoadMore ? "" : "pb-6"} ${ready ? "starting:opacity-0" : ""}`,
			children: [hairline(!i, i === items.length - 1, !!item.icon), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `gap-x-3 rounded-[14px] group-focus-visible/event:outline-2 group-focus-visible/event:outline-offset-4 group-focus-visible/event:outline-[#3291FF] ${across ? "flex flex-col gap-y-3" : `grid grid-cols-[var(--room)_minmax(0,1fr)] ${sides ? "@min-[640px]/timeline:grid-cols-[minmax(0,1fr)_var(--room)_minmax(0,1fr)] @min-[640px]/timeline:gap-x-5" : ""}`}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineMarker, {
					"data-glass-timeline-marker": "",
					"data-disc": item.icon ? "" : void 0,
					className: `grid h-[calc(2*var(--at))] w-(--room) shrink-0 place-items-center ${sides ? "@min-[640px]/timeline:col-start-2 @min-[640px]/timeline:row-start-1" : ""}`,
					children: item.icon ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `grid place-items-center rounded-full font-semibold transition-[background-color,color,box-shadow] duration-150 [transition-delay:inherit] has-[[data-glass-avatar]]:bg-transparent! ${s.icon} ${lit ? FRAMED : ""} ${lit && !item.tone ? "bg-[#0088ff] text-white has-[[data-glass-avatar]]:ring-2 has-[[data-glass-avatar]]:ring-[#0088ff] dark:bg-[#0091ff] dark:has-[[data-glass-avatar]]:ring-[#0091ff]" : item.tone ? solid : `${PLATE} has-[[data-glass-avatar]]:shadow-none! has-[[data-glass-avatar]]:ring-0! ${far ? "[&>svg]:opacity-60" : ""}`}`,
						style: {
							width: s.disc,
							height: s.disc
						},
						children: item.icon
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 397,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `rounded-full transition-[background-color,box-shadow,scale] duration-150 [transition-delay:inherit] ${blue || lit ? FILLED : "forced-colors:bg-[CanvasText]!"} ${lit ? `scale-125 ring-4 motion-reduce:transition-none ${item.tone ? "ring-current/15" : "ring-[#0088ff]/20 dark:ring-[#0091ff]/30"}` : ""} ${item.tone ? solid : blue || lit ? "bg-[#0088ff] dark:bg-[#0091ff]" : status ? "bg-neutral-500" : "bg-neutral-500 dark:bg-neutral-400 [[data-glass-tone=light]_&]:bg-neutral-500 [[data-glass-tone=dark]_&]:bg-neutral-400"}`,
						style: {
							width: s.dot,
							height: s.dot
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 404,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 391,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `min-w-0 wrap-anywhere ${s.words} ${across ? "" : "pt-(--down)"} ${sides ? `@min-[640px]/timeline:row-start-1 ${turned ? "@min-[640px]/timeline:col-start-1 @min-[640px]/timeline:text-end" : "@min-[640px]/timeline:col-start-3"}` : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `flex flex-wrap items-baseline gap-x-2.5 ${turned ? "@min-[640px]/timeline:flex-row-reverse" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineTitle, {
								className: `min-w-0 font-medium text-pretty ${far ? "opacity-70" : ""}`,
								children: item.title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 414,
								columnNumber: 15
							}, this),
							time && when && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
								controller: tips,
								payload: words.exact(when),
								render: ({ type: _, children: __, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineTime, {
									suppressHydrationWarning: true,
									"aria-label": typeof time === "string" ? time : void 0,
									...props,
									dateTime: when.iso,
									className: said,
									children: time
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 421,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 416,
								columnNumber: 17
							}, this),
							time && !when && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineTime, {
								render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 428,
									columnNumber: 39
								}, this),
								className: said,
								children: time
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 428,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 413,
						columnNumber: 13
					}, this), item.body && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimelineDescription, {
						className: `mt-1 text-pretty ${s.second}`,
						children: typeof item.body === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "opacity-70",
							children: item.body
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 435,
							columnNumber: 50
						}, this) : item.body
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 410,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 388,
				columnNumber: 9
			}, this)]
		}, item.id, true, {
			fileName: _jsxFileName,
			lineNumber: 379,
			columnNumber: 7
		}, this);
	};
	const days = [];
	if (groups) items.forEach((item, i) => {
		const when = readTime(item.time, now !== null);
		const day = when && dayOf(when.wall);
		const last = days[days.length - 1];
		if (last && (day === null || day === last.day)) last.events.push(item);
		else days.push({
			day,
			from: i,
			events: [item]
		});
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `not-prose @container/timeline flex min-w-0 flex-col ${fills(className)} ${className}`,
		style: {
			...place,
			...style
		},
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: scroller,
				className: across ? `-m-1.5 -mb-4 overflow-x-auto overscroll-x-contain scroll-px-8 p-1.5 pb-4 ${NO_BARS}` : "contents",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: list,
					className: `relative isolate ${across ? "w-max min-w-full" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: "pointer-events-none absolute inset-0",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							ref: line,
							className: `absolute bg-[#0088ff] ${FILLED} transition-[scale] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none dark:bg-[#0091ff] ${across ? "top-[calc(var(--at)-1px)] h-0.5 w-full scale-x-0 origin-left rtl:origin-right" : `h-full w-0.5 scale-y-0 start-[calc(var(--room)/2-1px)] ${reversed ? "origin-bottom" : "origin-top"} ${sides ? "@min-[640px]/timeline:start-[calc(50%-1px)]" : ""}`}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 461,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 460,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Timeline, {
						orientation,
						loop: false,
						"aria-label": label,
						"aria-labelledby": labelledby,
						render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", { reversed: reversed || void 0 }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 466,
							columnNumber: 116
						}, this),
						className: `relative ${across ? "flex" : ""}`,
						children: groups ? days.map(({ day, from, events }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [day !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative ps-[calc(var(--room)+0.75rem)]",
							children: [i > 0 && hairline(false, false), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								id: `${id}-day-${i}`,
								className: `pb-3 font-medium opacity-70 ${s.second} ${sides ? "@min-[640px]/timeline:ps-[calc(50%-var(--room)/2+0.5rem)]" : ""}`,
								children: words.day(day * DAY, now)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 473,
								columnNumber: 25
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 471,
							columnNumber: 23
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
							role: "list",
							reversed: reversed || void 0,
							"aria-labelledby": day === null ? void 0 : `${id}-day-${i}`,
							children: events.map((item, k) => event(item, from + k))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 478,
							columnNumber: 21
						}, this)] }, events[0].id, true, {
							fileName: _jsxFileName,
							lineNumber: 469,
							columnNumber: 19
						}, this)) : items.map(event)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 466,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 459,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 458,
				columnNumber: 7
			}, this),
			across && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { axis: "x" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 487,
				columnNumber: 18
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 488,
				columnNumber: 7
			}, this),
			onLoadMore && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(More, {
				label: loadMoreLabel,
				list,
				onLoadMore,
				className: across ? "mt-4" : `ps-[calc(var(--room)+0.75rem)] ${sides ? "@min-[640px]/timeline:justify-center @min-[640px]/timeline:ps-0" : ""}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 489,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 456,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTimeline as t };
