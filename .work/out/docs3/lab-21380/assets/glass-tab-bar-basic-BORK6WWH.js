import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, S as rgbCss, T as stepSpring, _ as getGlassEngine, h as clamp } from "./engine-BkCMjP0V.js";
import { A as subscribe, O as onProps, V as deriveFromOptions, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as animateOut, t as animateIn } from "./presence-Cx7BgBB4.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { n as idPart } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { i as orientationOf, s as scrollToShow } from "./collection-C1b1s1N_.js";
import { t as bindTabStop } from "./tabbable-CcuqwzWl.js";
import { n as itemIconPart } from "./item-icon-C6Ec0KXT.js";
import { o as opensElsewhere, t as buttonElement } from "./button-w9aM5w-I.js";
import { At as upTo, _t as onlyMost, mt as noContent } from "./glass-parts-DyUxHPok.js";
import { r as hiddenAttrs, t as bindFindable } from "./panel-BwFKRBTo.js";
import { C as drawAround, S as useGlassSurface, b as faceOf, g as DEFAULT_SURFACE, n as GlassCanvas, p as stretchGlass, r as GlassLayer, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as FavouriteIcon } from "./FavouriteIcon-C2200ede.js";
import { t as LibraryIcon } from "./LibraryIcon-CVFjXAm6.js";
import { t as MusicNote03Icon } from "./MusicNote03Icon-CX-zI0R-.js";
import { t as UserIcon } from "./UserIcon-Dn8J4ky2.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { t as layoutBox } from "./layout-CXXX7JPy.js";
import { n as directionBetween, t as bindIndicator } from "./indicator-Cq11yGH_.js";
import { n as paintOptions } from "./glass-lens-B8vsDaVl.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/tabs/tabs.js
var indicatorVariables = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
];
function writeIndicator(el, rect) {
	for (const name of indicatorVariables) if (rect) el.style.setProperty(`--active-tab-${name}`, `${rect[name]}px`);
	else el.style.removeProperty(`--active-tab-${name}`);
}
function tabsApiBody(context) {
	const { id, store, options, element, props } = context;
	const change = createChange(context);
	const panels = /* @__PURE__ */ new Set();
	let changed = false;
	let checked = false;
	let awaited = options().defaultValue ?? null;
	let standIn = null;
	const tabsChanged = /* @__PURE__ */ new Set();
	const orientation = () => store.get().orientation;
	const controlled = () => options().value !== void 0;
	const enabled = (tab) => !tab.props?.disabled;
	const roving = createRovingFocus(context, {
		slot: "tab",
		key: "stop",
		orientation,
		loop: () => options().loop ?? true,
		remember: false,
		disabled: (tab) => !enabled(tab),
		preferred: (tab) => store.get().value === tab.key,
		claims: (state, tab) => state.value === null ? enabled(tab) : state.value === tab.key,
		onItemsChange: check
	});
	let navigation;
	const tabs2 = roving.items;
	function check() {
		const list = tabs2();
		if (list.length) {
			const initial = !checked;
			checked = true;
			const has = (key) => list.some((tab) => tab.key === key);
			let { value } = store.get();
			if (controlled()) awaited = null;
			if (awaited !== null && has(awaited)) {
				const from = value;
				value = awaited;
				awaited = standIn = null;
				if (from !== value) store.set({ value });
			}
			const streamed = awaited !== null && value === awaited && !!list[0].el.ownerDocument.getElementById(`${id}-tab-${idPart(awaited)}`);
			if (!controlled() && !has(value) && !streamed) {
				const first = list.find(enabled);
				if (first && initial) {
					standIn = awaited === null ? null : first.key;
					store.set({ value: first.key });
				} else if (first) change("value", first.key, { reason: "item-removed" });
			}
		}
		for (const listener of tabsChanged) listener();
	}
	function shows(state, key) {
		if (checked || state.value !== null || controlled()) return state.value === key;
		const tab = props("tab", key);
		return !!tab && roving.tabIndex(state, {
			key,
			props: tab
		}) === "0";
	}
	function reveal(value) {
		const list = element("list");
		const tab = value === null ? void 0 : element("tab", value);
		if (!list || !tab || tab.contains(document.activeElement)) return;
		if (list.scrollWidth <= list.clientWidth && list.scrollHeight <= list.clientHeight) return;
		const rect = layoutBox(tab, list);
		list.scrollLeft = scrollToShow(list.scrollLeft, list.clientWidth, rect.left, rect.width);
		list.scrollTop = scrollToShow(list.scrollTop, list.clientHeight, rect.top, rect.height);
	}
	function selecting(state, value) {
		const from = state.value;
		const rect = (key) => key === null ? void 0 : element("tab", key)?.getBoundingClientRect();
		return {
			direction: directionBetween(rect(from), rect(value), state.orientation),
			exiting: [...state.exiting.filter((key) => key !== value), ...from !== null && panels.has(from) && !state.exiting.includes(from) ? [from] : []]
		};
	}
	deriveFromOptions(context, [
		"direction",
		"exiting",
		"stop"
	], (synced, state) => {
		if (!("value" in synced) || synced.value === state.value) return;
		const value = synced.value ?? null;
		const stop = roving.stopFor((tab) => tab.key === value);
		return {
			...selecting(state, value),
			...stop !== void 0 && { stop }
		};
	});
	let previous = store.get().value;
	store.subscribe(() => {
		const state = store.get();
		if (state.value === previous) return;
		const from = previous;
		previous = state.value;
		if (state.value !== standIn) awaited = null;
		changed = true;
		store.set(selecting({
			...state,
			value: from
		}, state.value));
		roving.check();
		reveal(state.value);
	});
	function select(value, { reason = "imperative", event } = {}) {
		if (value !== null && props("tab", value)?.disabled) return false;
		return change("value", value, {
			reason,
			event
		});
	}
	return {
		getValue: () => store.get().value,
		setValue: select,
		select,
		focus: () => roving.focus(),
		internal: {
			id,
			options,
			orientation,
			shows,
			isChanged: () => changed,
			listElement: () => element("list"),
			tabElement: (value) => element("tab", value),
			onTabsChange(listener) {
				tabsChanged.add(listener);
				return () => tabsChanged.delete(listener);
			},
			roving,
			registerPanel(key) {
				panels.add(key);
				store.set({ panels: [...panels] });
				return () => {
					panels.delete(key);
					const { exiting } = store.get();
					store.set({
						panels: [...panels],
						exiting: exiting.filter((value) => value !== key)
					});
				};
			},
			setElement(key, el) {
				const element2 = buttonElement(el);
				const { elements } = store.get();
				if ((elements[key] ?? "button") !== element2) store.set({ elements: {
					...elements,
					[key]: element2
				} });
			},
			finishExit(key) {
				store.set({ exiting: store.get().exiting.filter((value) => value !== key) });
			},
			pressDetails: (event) => navigation ? {
				reason: "list-navigation",
				event: navigation
			} : {
				reason: "item-press",
				event
			},
			onKeyDown(event) {
				if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
				const current = tabs2().find((tab) => tab.el === event.target);
				if (!current) return;
				const el = current.el;
				if (event.key === "Enter" || event.key === " ") {
					if (el.tagName === "BUTTON" || event.key === "Enter" && el.matches("a[href]")) return;
					event.preventDefault();
					if (el.matches("a[href]")) el.click();
					else if (enabled(current)) select(current.key, {
						reason: "item-press",
						event
					});
					return;
				}
				const moved = roving.keydown(event, el);
				const next = moved && moved.key !== moved.from ? tabs2().find((tab) => tab.key === moved.key) : void 0;
				if (!next || options().activation === "manual" || !enabled(next)) return;
				if (next.el.matches("a[href]")) {
					navigation = event;
					try {
						next.el.click();
					} finally {
						navigation = void 0;
					}
				} else select(next.key, {
					reason: "list-navigation",
					event
				});
			}
		}
	};
}
var tabsApi = tabsApiBody;
var findable = (state, props) => props.hiddenUntilFound ?? state.hiddenUntilFound;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/tabs.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "tabs",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		orientation: "string",
		activation: "string",
		loop: "boolean",
		hiddenUntilFound: "boolean",
		controller: "value"
	},
	state: (options) => ({
		value: options.defaultValue ?? null,
		orientation: orientationOf(options.orientation, "horizontal"),
		hiddenUntilFound: options.hiddenUntilFound ?? false,
		direction: "none",
		exiting: [],
		stop: null,
		panels: [],
		elements: {}
	}),
	live: ["panels"],
	sync: (options) => ({
		orientation: orientationOf(options.orientation, "horizontal"),
		hiddenUntilFound: options.hiddenUntilFound ?? false,
		...options.value === void 0 ? {} : { value: options.value }
	}),
	api: tabsApi,
	slots: (slot) => ({
		root: slot({
			state: (state, { api }) => ({
				value: state.value,
				orientation: api.internal.orientation(),
				direction: state.direction
			}),
			attrs: (state, { api }) => ({
				"data-orientation": api.internal.orientation(),
				"data-activation-direction": state.direction
			})
		}),
		list: slot({
			role: "tablist",
			keys: (state) => [
				...state.orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
				"Home",
				"End",
				"Enter",
				" "
			],
			state: (state, { api }) => ({ orientation: api.internal.orientation() }),
			attrs: (state, { api }) => ({
				"aria-orientation": api.internal.orientation() === "vertical" ? "vertical" : void 0,
				"data-orientation": api.internal.orientation(),
				"data-activation-direction": state.direction
			}),
			on: { keydown: (event, { api }) => api.internal.onKeyDown(event) }
		}),
		tab: slot({
			role: "tab",
			focus: "roving",
			props: {
				value: "string",
				disabled: "boolean"
			},
			selects: selects({
				value: ({ key }) => [key, null],
				stop: ({ key }) => [key, null],
				exiting: [],
				panels: ({ key }) => [key],
				elements: ({ key }) => [key]
			}),
			state: (state, { key, props, api }) => ({
				selected: api.internal.shows(state, key),
				disabled: !!props.disabled
			}),
			attrs: (state, { id, key, props, api }) => {
				const selected = api.internal.shows(state, key);
				return {
					id: `${id}-tab-${idPart(key)}`,
					type: (state.elements[key] ?? "button") === "button" ? "button" : void 0,
					tabindex: api.internal.roving.tabIndex(state, {
						key,
						props
					}),
					"aria-selected": String(selected),
					"aria-disabled": props.disabled ? "true" : void 0,
					"data-selected": selected ? "" : void 0,
					"data-disabled": props.disabled ? "" : void 0,
					"data-orientation": api.internal.orientation(),
					"data-activation-direction": state.direction
				};
			},
			live: live((state, { id, key }) => ({ "aria-controls": state.panels.includes(key) ? `${id}-panel-${idPart(key)}` : void 0 })),
			press({ api, el, key, props }, event) {
				if (props.disabled) {
					event?.preventDefault();
					return;
				}
				if (opensElsewhere(event, el)) return;
				if (el && document.activeElement !== el) el.focus({ preventScroll: true });
				api.select(key, api.internal.pressDetails(event));
			},
			bind(el, part) {
				part.api.internal.setElement(part.key, el);
				return part.api.internal.roving.bind(el, part);
			}
		}),
		"tab-icon": slot(itemIconPart({
			component: "tabs",
			item: "[role=\"tab\"]",
			list: "[role=\"tablist\"]"
		})),
		indicator: slot({
			role: "presentation",
			state: (state, { api }) => ({
				orientation: api.internal.orientation(),
				direction: state.direction
			}),
			attrs: (state, { api }) => ({
				"data-orientation": api.internal.orientation(),
				"data-activation-direction": state.direction
			}),
			bind(el, { api, store }) {
				let value = store.get().value;
				return bindIndicator({
					list: () => api.internal.listElement() ?? el.parentElement,
					active: () => {
						const { value: value2 } = store.get();
						return value2 === null ? void 0 : api.internal.tabElement(value2);
					},
					itemSelector: "[role=\"tab\"]",
					subscribe(remeasure) {
						const unsubscribe = store.subscribe(() => {
							if (store.get().value === value) return;
							value = store.get().value;
							el.setAttribute("data-activation-direction", store.get().direction);
							remeasure();
						});
						const offTabsChange = api.internal.onTabsChange(remeasure);
						return () => {
							unsubscribe();
							offTabsChange();
						};
					},
					write: (box) => writeIndicator(el, box)
				});
			}
		}),
		panel: slot({
			role: "tabpanel",
			props: {
				value: "string",
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			selects: selects({
				value: ({ key }) => [key, null],
				stop: [],
				exiting: ({ key }) => [key],
				panels: [],
				elements: []
			}),
			present: (state, { key, props, api }) => !!props.keepMounted || findable(state, props) || api.internal.shows(state, key) || state.exiting.includes(key),
			state: (state, { key, api }) => ({ selected: api.internal.shows(state, key) }),
			attrs: (state, { id, key, props, api }) => ({
				id: `${id}-panel-${idPart(key)}`,
				"aria-labelledby": `${id}-tab-${idPart(key)}`,
				...hiddenAttrs(api.internal.shows(state, key) || state.exiting.includes(key), findable(state, props)),
				"data-selected": api.internal.shows(state, key) ? "" : void 0,
				"data-orientation": api.internal.orientation(),
				"data-activation-direction": state.direction
			}),
			bind(el, part) {
				const { api, key, store } = part;
				const cleanups = [api.internal.registerPanel(key)];
				const found = bindFindable(el, {
					shown: () => api.internal.shows(store.get(), key) || store.get().exiting.includes(key),
					findable: () => findable(store.get(), part.props),
					reveal: (event) => api.select(key, {
						reason: "find-in-page",
						event
					})
				});
				cleanups.push(found, subscribe(part, found.check), onProps(part, found.check));
				const tabStop = bindTabStop(el, () => true);
				cleanups.push(tabStop.stop);
				let stop;
				let selected = api.internal.shows(store.get(), key);
				if (selected && api.internal.isChanged()) stop = animateIn(el);
				cleanups.push(subscribe(part, () => {
					const { exiting } = store.get();
					if (api.internal.shows(store.get(), key) === selected) return;
					selected = !selected;
					stop?.();
					stop = void 0;
					el.toggleAttribute("data-selected", selected);
					if (selected) stop = animateIn(el);
					else if (exiting.includes(key)) stop = animateOut(el, () => {
						stop = void 0;
						api.internal.finishExit(key);
					});
				}));
				cleanups.push(() => stop?.());
				return () => cleanups.forEach((cleanup) => cleanup());
			}
		})
	}),
	agent: {
		actions: ["setValue"],
		closed: true,
		reveals: true
	}
}), {
	root: "div",
	list: "div",
	tab: "button",
	"tab-icon": "span",
	indicator: "span",
	panel: "div"
});
var Tabs = parts.Root;
var TabsList = parts.List;
var TabsTab = parts.Tab;
parts.TabIcon;
parts.Indicator;
var TabsPanel = parts.Panel;
//#endregion
//#region src/components/liquid-glass/glass-tab-bar-motion.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var TAB_BAR = {
	/** The selection landing on a tab, following a drag, and taking the width of its tab. */
	settle: {
		response: .4,
		damping: .85
	},
	follow: {
		response: .2,
		damping: .85
	},
	size: {
		response: .25,
		damping: 1
	},
	/** Lifted, the lens is this much wider and taller than the resting pill (px), and magnifies by this much. */
	lift: 16,
	magnify: .16,
	/** Rising, and going down again; the glass clears and fades with `rise` and `fade`. */
	rise: {
		response: .25,
		damping: 1
	},
	fade: {
		response: .4,
		damping: 1
	},
	/** Up for this long (seconds) at the least, however short the press. */
	hang: .22,
	/** Let go, the lens stays up until it is this near its tab (px). */
	near: 8,
	/** The furthest a pull takes the bar (px), whichever way. */
	pull: 32
};
/** The bar's swell and pull, by its size: longer bars swell less, taller ones are heavier. */
function weigh(w, h) {
	const long = Math.max(w, h);
	const small = long < 120;
	const t = small ? 0 : clamp((Math.min(w, h) - 44) / 116);
	const s = small ? 0 : clamp((long - 44) / 116);
	return {
		scale: long > 0 ? 1 + (16 - 12 * t) / long : 1,
		threshold: small ? 2e3 : 6e3 + 18e3 * t,
		hold: {
			response: .262 + .052 * s,
			damping: .625
		},
		release: {
			response: .4 - .04 * s,
			damping: .375 + .225 * s
		}
	};
}
var spring = (x = 0) => ({
	x,
	v: 0
});
/** `unit`: how many px one of the spring's own units is on screen. Within a hundredth of a px, and nearly still, it rests. */
var step = (s, target, { response, damping }, dt, unit = 1) => {
	const moving = stepSpring(s, target, {
		omega: 2 * Math.PI / response,
		zeta: damping
	}, dt);
	if (!moving || Math.abs(s.x - target) * unit >= .01 || Math.abs(s.v) * unit >= .2) return moving;
	s.x = target;
	s.v = 0;
	return false;
};
/** Past `low` and `high` a value goes on only a little further, and ever less. */
function soft(x, low, high) {
	const edge = clamp(x, low, high);
	const tail = (high - low) / 3;
	return tail > 0 ? edge + tail * Math.tanh(.55 * (x - edge) / tail) : edge;
}
/** The lens gives way to its own speed: speeding up it lengthens and thins, slowing down it gathers. */
function createFlex() {
	const width = spring(1);
	const height = spring(1);
	const drift = spring();
	let at = null;
	let speed = 0;
	let change = 0;
	let sampled = false;
	let since = 0;
	let to = {
		w: 1,
		h: 1,
		x: 0,
		by: {
			response: .444,
			damping: .56
		}
	};
	const reset = () => {
		at = null;
		sampled = false;
		speed = change = since = 0;
		width.x = height.x = 1;
		drift.x = width.v = height.v = drift.v = 0;
		to = {
			...to,
			w: 1,
			h: 1,
			x: 0
		};
	};
	return {
		width,
		height,
		drift,
		reset,
		/** `x`: the lens's centre on the page; `w`, `h`: the size it is on its way to. */
		step(dt, x, w, h) {
			since += dt;
			const drawn = x + drift.x * width.x;
			if (at === null || since > .05 + 1e-9) {
				sampled = false;
				at = drawn;
				speed = change = since = 0;
			} else if (since >= .4 / 120) {
				const next = at + .3 * (drawn - at);
				const weight = sampled ? .3 : 1;
				const now = speed + weight * ((next - at) / since - speed);
				change += weight * ((Math.abs(now) - Math.abs(speed)) / since - change);
				speed = now;
				at = next;
				sampled = true;
				since = 0;
			}
			const a = step(width, to.w, to.by, dt, w);
			const b = step(height, to.h, to.by, dt, h);
			const c = step(drift, to.x, to.by, dt);
			const t = clamp((Math.min(w, h) - 37) / 33);
			const room = 10 + 90 * t;
			const low = .9 - .15 * t;
			const high = 1.1 + .05 * t;
			const push = Math.abs(change) < .001 ? 0 : change / (2e3 + 500 * t);
			const widest = Math.min(high, 1 + room / w);
			const thinnest = Math.max(low, 1 - room / h);
			const sx = soft(1 + push * (widest - 1), Math.max(low, 1 - room / w), widest);
			const sy = soft(1 + push * (thinnest - 1), thinnest, Math.min(high, 1 + room / h));
			to = {
				w: sx,
				h: sy,
				x: (1 - sx) * w / 2 * (speed < -.001 ? -1 : 1),
				by: {
					response: .444 + .056 * t,
					damping: .56 + .34 * t
				}
			};
			return a || b || c || Math.abs(sx - width.x) > 1e-4 || Math.abs(sy - height.x) > 1e-4;
		}
	};
}
function createTabBarMotion(size, selected) {
	let at = size;
	let index = selected;
	const centre = (i) => at.slots[i]?.x ?? at.w / 2;
	const x = spring(centre(index));
	const w = spring(at.slots[index]?.w ?? at.h);
	let goal = x.x;
	let wide = w.x;
	let how = TAB_BAR.settle;
	const lift = spring();
	const clear = spring();
	let raised = false;
	let raisedFor = 0;
	let lowering = false;
	/** Let go away from its tab: the lens stays up until it is nearly there. */
	let arriving = false;
	const flex = createFlex();
	let bending = false;
	let weight = weigh(at.w, at.h);
	const grow = spring(1);
	const pullX = spring();
	const pullY = spring();
	const strain = spring();
	let to = {
		grow: 1,
		x: 0,
		y: 0,
		strain: 0
	};
	let hold = null;
	/** The tab at a point along the bar; the chosen one keeps what it shares with its neighbours. */
	const tabAt = (px) => {
		const inside = (s) => !!s && px >= s.x - s.w / 2 && px < s.x + s.w / 2;
		return inside(at.slots[index]) ? index : at.slots.findIndex(inside);
	};
	/** The tab nearest to a point, for a pointer that has left the bar. */
	const nearest = (px) => at.slots.reduce((best, s, i) => Math.abs(s.x - px) < Math.abs(centre(best) - px) ? i : best, 0);
	const travel = (i, target, by) => {
		goal = target;
		wide = at.slots[i]?.w ?? wide;
		how = by;
	};
	const pullTo = (p) => {
		if (!hold) return;
		const { from } = hold;
		const along = (now, start, length) => {
			const way = now - start;
			const inside = clamp(now, 0, length) - clamp(start, 0, length);
			return Math.sign(way) * Math.min(TAB_BAR.pull / Math.max(1, length), (Math.abs(way) - .75 * Math.abs(inside)) / weight.threshold);
		};
		const dx = along(p.x, from.x, at.w);
		const dy = along(p.y, from.y, at.h);
		to = {
			grow: weight.scale,
			x: dx * at.w,
			y: dy * at.h,
			strain: Math.abs(dx) - Math.abs(dy)
		};
	};
	return {
		get selected() {
			return index;
		},
		get held() {
			return !!hold;
		},
		/** The tab under the pointer that holds the bar, or the chosen one. */
		get over() {
			return hold ? hold.over : index;
		},
		/** New measurements: at rest, the selection is simply there. */
		layout(next) {
			at = next;
			weight = weigh(at.w, at.h);
			if (!hold) travel(index, centre(index), TAB_BAR.settle);
		},
		/** The bar is still: put everything where it rests. */
		rest(i) {
			index = i;
			travel(i, centre(i), TAB_BAR.settle);
			x.x = goal;
			w.x = wide;
			x.v = w.v = 0;
		},
		press(p) {
			const i = tabAt(p.x);
			if (i < 0 || at.slots[i].off) return false;
			arriving = lowering = false;
			hold = {
				index: i,
				from: p,
				over: i,
				dragged: false
			};
			pullTo(p);
			travel(i, centre(i), TAB_BAR.settle);
			raised = true;
			raisedFor = 0;
			return true;
		},
		move(p) {
			if (!hold) return;
			const way = p.x - hold.from.x;
			const next = tabAt(p.x);
			hold.over = next >= 0 ? next : nearest(p.x);
			pullTo(p);
			if (way === 0 && !hold.dragged) return;
			hold.dragged = true;
			const half = (at.slots[hold.over]?.w ?? wide) / 2;
			travel(hold.over, clamp(centre(hold.index) + way, half, Math.max(half, at.w - half)), TAB_BAR.follow);
		},
		/** Let go: the selection lands on the tab under the pointer, or (`choose` false) goes back. The tab it lands on. */
		release(choose) {
			if (!hold) return index;
			const { over } = hold;
			hold = null;
			to = {
				grow: 1,
				x: 0,
				y: 0,
				strain: 0
			};
			if (choose && at.slots[over] && !at.slots[over].off) index = over;
			travel(index, centre(index), TAB_BAR.settle);
			arriving = Math.abs(x.x - goal) >= TAB_BAR.near;
			lowering = !arriving;
			return index;
		},
		/** Chosen from outside (a key, a controlled value): the pill slides there, and stays a pill. */
		select(i) {
			if (hold || i === index) return;
			index = i;
			travel(i, centre(i), TAB_BAR.settle);
		},
		step(dt) {
			const a = step(x, goal, how, dt);
			const b = step(w, wide, TAB_BAR.size, dt);
			if (arriving && Math.abs(x.x - goal) < TAB_BAR.near) {
				arriving = false;
				lowering = true;
			}
			raisedFor += dt;
			if (lowering && raisedFor >= TAB_BAR.hang) raised = lowering = false;
			const c = step(lift, raised ? 1 : 0, TAB_BAR.rise, dt, TAB_BAR.lift);
			const d = step(clear, raised ? 1 : 0, raised ? TAB_BAR.rise : TAB_BAR.fade, dt, 2);
			const by = hold ? weight.hold : weight.release;
			const e = step(grow, to.grow, by, dt, at.w);
			const f = step(pullX, to.x, by, dt);
			const g = step(pullY, to.y, by, dt);
			const h = step(strain, to.strain, by, dt, at.w);
			const sx = Math.max(.01, grow.x + strain.x);
			const sy = Math.max(.01, grow.x - strain.x);
			if (raised || c || d || bending) bending = flex.step(dt, at.w / 2 + pullX.x * sx + (x.x - at.w / 2) * sx, wide + (raised ? TAB_BAR.lift : 0), at.h - 8 + (raised ? TAB_BAR.lift : 0));
			else flex.reset();
			return {
				bar: {
					x: pullX.x * sx,
					y: pullY.x * sy,
					sx,
					sy
				},
				lens: {
					x: x.x + flex.drift.x * flex.width.x,
					w: (w.x + TAB_BAR.lift * lift.x) * flex.width.x,
					grow: TAB_BAR.lift * lift.x,
					sy: flex.height.x
				},
				up: clamp(clear.x),
				size: lift.x,
				moving: a || b || c || d || e || f || g || h || bending || arriving || lowering || !!hold
			};
		}
	};
}
//#endregion
//#region src/components/liquid-glass/glass-tab-bar.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tab-bar.tsx";
/** The kit's own glass, as Button Group wears it. The lens takes the light of a press: lit from the bar, half the row would go white. */
var OPTICS = { pointerLight: false };
/** The lens is shaded as Tabs' lens is when it is open (GlassLens): this share of the shader's first lens. */
var SHADE = 108 / 120;
var ROW_IN = 8;
/** The bar's canvas keeps room for this much stretch. */
var STRETCH = .18;
/** The page is pictured this far round the lens's canvas (px): what a pulled bar comes over. */
var ROOM = 40;
/** The lens's canvas past the bar: at its sides, above it, and below it for its shadow (px). */
var PAD = {
	x: 32,
	top: 20,
	bottom: 44
};
/** From here on the lens covers what is under it, and the tabs read as unchosen around it. */
var COVERS = .25;
/** Runs the lens and the bar's stretch on the host (the tab list). */
function useTabBar(hostRef, pillRef, canvasRef, index, count, live, glass) {
	const selectRef = (0, import_react.useRef)(null);
	const liveRef = (0, import_react.useRef)(live);
	liveRef.current = live;
	(0, import_react.useEffect)(() => {
		const host = hostRef.current;
		const pill = pillRef.current;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		const engine = getGlassEngine();
		if (!host || !pill || !canvas || !ctx || !engine) return;
		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
		const tabs = () => [...host.querySelectorAll("[role=\"tab\"]")];
		const chosen = () => tabs().findIndex((el) => el.getAttribute("aria-selected") === "true");
		const measure = () => ({
			w: host.offsetWidth,
			h: host.offsetHeight,
			slots: tabs().map((el) => ({
				x: el.offsetLeft + el.offsetWidth / 2,
				w: el.offsetWidth + 8,
				off: el.matches(":disabled, [aria-disabled=\"true\"]")
			}))
		});
		let size = measure();
		const motion = createTabBarMotion(size, Math.max(0, chosen()));
		let now = null;
		let stopDriving = null;
		let lost = false;
		const page = {
			canvas: document.createElement("canvas"),
			stale: true
		};
		const labels = {
			canvas: document.createElement("canvas"),
			stale: true
		};
		let surface = [
			1,
			1,
			1
		];
		let pillColor = "";
		const dprNow = () => Math.min(window.devicePixelRatio || 1, 2);
		const fit = (c, w, h) => {
			const dpr = dprNow();
			c.width = Math.max(1, Math.round(w * dpr));
			c.height = Math.max(1, Math.round(h * dpr));
			const x = c.getContext("2d");
			x.setTransform(dpr, 0, 0, dpr, 0, 0);
			return x;
		};
		/** Where the bar rests in the window, its pull left out. */
		const restAt = () => {
			const r = host.getBoundingClientRect();
			return {
				left: r.left + r.width / 2 - (now?.bar.x ?? 0) - size.w / 2,
				top: r.top + r.height / 2 - (now?.bar.y ?? 0) - size.h / 2
			};
		};
		const takePage = () => {
			page.stale = false;
			const s = engine.resolveColor(surfaceColorOf(host.parentElement));
			surface = [
				s[0],
				s[1],
				s[2]
			];
			const x = PAD.x + ROOM;
			const y = PAD.bottom + ROOM;
			const at = restAt();
			const pc = fit(page.canvas, size.w + 2 * x, size.h + 2 * y);
			pc.fillStyle = rgbCss(surface);
			pc.fillRect(0, 0, size.w + 2 * x, size.h + 2 * y);
			drawDom(pc, document.body, {
				origin: {
					left: at.left - x,
					top: at.top - y
				},
				region: {
					left: at.left - x,
					top: at.top - y,
					right: at.left + size.w + x,
					bottom: at.top + size.h + y
				},
				skip: (el) => el === host || el.hasAttribute("data-glass-skip"),
				onStale: () => {
					page.stale = true;
					again();
				}
			});
		};
		const takeLabels = () => {
			labels.stale = false;
			const st = getComputedStyle(pill);
			const accent = st.color;
			pillColor = st.backgroundColor;
			const lc = fit(labels.canvas, size.w, size.h);
			const none = document.createElement("canvas").getContext("2d");
			const { translate, scale } = host.style;
			host.style.translate = host.style.scale = "";
			paintOptions(lc, none, host, accent, () => accent, () => {
				labels.stale = true;
				again();
			});
			host.style.translate = translate;
			host.style.scale = scale;
		};
		const again = () => {
			view.repaint = true;
			engine.wake();
		};
		const clearPill = () => {
			for (const name of [
				"left",
				"right",
				"top",
				"bottom",
				"width",
				"height",
				"opacity"
			]) pill.style.removeProperty(name);
		};
		const stop = () => {
			stopDriving?.();
			stopDriving = null;
			now = null;
			clearPill();
			host.style.translate = host.style.scale = "";
			delete host.dataset.glassMoving;
			canvas.style.opacity = "0";
			stretchGlass(host, 1, 1, STRETCH);
			view.dirty = true;
			engine.wake();
		};
		/** One frame of the motion, before any glass is measured or drawn. */
		const step = (dt) => {
			const f = motion.step(dt);
			if (!f.moving) {
				stop();
				return false;
			}
			now = f;
			const { bar, lens, up } = f;
			host.style.translate = `${bar.x.toFixed(3)}px ${bar.y.toFixed(3)}px`;
			host.style.scale = `${bar.sx.toFixed(5)} ${bar.sy.toFixed(5)}`;
			stretchGlass(host, bar.sx, bar.sy, STRETCH);
			const h = pillHeight(f);
			pill.style.left = `${(lens.x - lens.w / 2).toFixed(2)}px`;
			pill.style.right = "auto";
			pill.style.top = `${((size.h - h) / 2).toFixed(2)}px`;
			pill.style.bottom = "auto";
			pill.style.width = `${lens.w.toFixed(2)}px`;
			pill.style.height = `${h.toFixed(2)}px`;
			pill.style.opacity = (1 - up).toFixed(3);
			canvas.style.opacity = Math.min(1, up / COVERS).toFixed(3);
			if (up >= COVERS) host.dataset.glassMoving = "";
			else delete host.dataset.glassMoving;
			return true;
		};
		const pillHeight = (f) => (size.h - 8 + f.lens.grow) * f.lens.sy;
		const run = () => {
			stopDriving ??= engine.drive(step);
			engine.wake();
		};
		const view = {
			canvas,
			ctx,
			dirty: false,
			visible: false,
			step: (_, still) => {
				if (still && now) {
					motion.release(false);
					motion.rest(Math.max(0, chosen()));
					stop();
				}
				return !!now;
			},
			lens: () => {
				const f = now;
				if (!f || f.up < .002) return null;
				const { bar, lens, up } = f;
				const h = pillHeight(f);
				const unit = (size.h - 8) / 80;
				const width = size.w + 2 * PAD.x;
				const height = size.h + PAD.top + PAD.bottom;
				const at = restAt();
				return {
					left: -PAD.x,
					top: -PAD.top,
					width,
					height,
					unit,
					cx: PAD.x + lens.x,
					cy: PAD.top + size.h / 2,
					hx: lens.w / 2,
					hy: h / 2,
					radius: 999,
					bodyX: 0,
					face: glass === "frosted" ? faceOf(glass, lens.w, h, host.dataset.glassTone === "dark") : void 0,
					bevel: 62 * SHADE,
					shadow: .12,
					shadowSoftness: 34 * SHADE,
					shadowOffset: 22 * SHADE,
					cursorLight: true,
					pointerLight: true,
					strength: Math.max(up, 1e-4),
					color: surface,
					surface,
					edgeClear: 0,
					refraction: {
						paint: (back, front) => {
							if (page.stale || liveRef.current) takePage();
							if (labels.stale) takeLabels();
							back.translate(PAD.x, PAD.top);
							const { w, h: tall } = size;
							back.save();
							back.translate(w / 2, tall / 2);
							back.scale(1 / bar.sx, 1 / bar.sy);
							back.translate(-w / 2, -tall / 2);
							back.drawImage(page.canvas, -bar.x - PAD.x - ROOM, -bar.y - PAD.bottom - ROOM, w + 2 * (PAD.x + ROOM), tall + 2 * (PAD.bottom + ROOM));
							const glass = host.querySelector(":scope > glass-canvas > canvas");
							if (glass && glass !== canvas && glass.width > 1) back.drawImage(glass, parseFloat(glass.style.left), parseFloat(glass.style.top), parseFloat(glass.style.width), parseFloat(glass.style.height));
							back.restore();
							if (up < 1) {
								back.globalAlpha = 1 - up;
								back.fillStyle = pillColor;
								back.beginPath();
								back.roundRect(lens.x - lens.w / 2, (tall - h) / 2, lens.w, h, Math.min(lens.w, h) / 2);
								back.fill();
								back.globalAlpha = 1;
							}
							front.translate(PAD.x, PAD.top);
							front.drawImage(labels.canvas, 0, 0, w, tall);
						},
						refract: 0,
						magnify: 0,
						dispersion: 0,
						tab: {
							lift: Math.max(up, 1e-4),
							size: f.size,
							zoom: 1 + TAB_BAR.magnify * f.size,
							dark: host.dataset.glassTone === "dark"
						},
						blurCenter: 0,
						blurEdge: 0,
						frost: 0
					},
					reflection: {
						height: size.h,
						paint: (around, reach) => {
							drawAround(around, document.body, {
								left: at.left - PAD.x,
								top: at.top - PAD.top,
								width,
								height
							}, reach, {
								skip: (el) => el === canvas || el.hasAttribute("data-glass-skip"),
								onStale: again
							});
						}
					},
					screenX: at.left + bar.x + size.w / 2 + (lens.x - size.w / 2) * bar.sx,
					screenY: at.top + bar.y + size.h / 2
				};
			},
			lost: () => {
				lost = true;
				motion.release(false);
				stop();
			}
		};
		selectRef.current = (i) => {
			if (i < 0 || motion.held || i === motion.selected) return;
			if (lost || reduced.matches || !view.visible) {
				motion.rest(i);
				if (now) stop();
				return;
			}
			if (!now) {
				size = measure();
				motion.layout(size);
				motion.rest(motion.selected);
			}
			labels.stale = true;
			motion.select(i);
			run();
		};
		let finger = -1;
		let rest = {
			left: 0,
			top: 0
		};
		/** When a press of ours last chose: the click the browser makes of it is not a second choice. */
		let letGoAt = -Infinity;
		const local = (e) => ({
			x: e.clientX - rest.left,
			y: e.clientY - rest.top
		});
		const onMove = (e) => {
			if (e.pointerId !== finger) return;
			motion.move(local(e));
			run();
		};
		const letGo = () => {
			finger = -1;
			removeEventListener("pointermove", onMove);
			removeEventListener("pointerup", onUp);
			removeEventListener("pointercancel", onUp);
		};
		const onUp = (e) => {
			if (e.pointerId !== finger) return;
			letGo();
			const chose = e.type === "pointerup";
			const i = motion.release(chose);
			run();
			if (!chose) return;
			letGoAt = performance.now();
			const tab = tabs()[i];
			if (tab && i !== chosen()) {
				tab.click();
				requestAnimationFrame(() => selectRef.current?.(chosen()));
			}
		};
		const onDown = (e) => {
			host.dataset.glassPointed = "";
			if (e.button !== 0 || finger !== -1 || lost || reduced.matches || !view.visible) return;
			if (!now) {
				size = measure();
				motion.layout(size);
				motion.rest(Math.max(0, chosen()));
			}
			rest = restAt();
			page.stale = labels.stale = true;
			if (!motion.press(local(e))) return;
			finger = e.pointerId;
			addEventListener("pointermove", onMove);
			addEventListener("pointerup", onUp);
			addEventListener("pointercancel", onUp);
			run();
		};
		const onClick = (e) => {
			if (!e.isTrusted || e.detail === 0 || performance.now() - letGoAt > 500) return;
			e.preventDefault();
			e.stopPropagation();
		};
		const onKeyDown = () => {
			delete host.dataset.glassPointed;
		};
		const onDragStart = (e) => {
			if (finger !== -1) e.preventDefault();
		};
		const onScroll = () => {
			if (!now) return;
			page.stale = true;
			again();
		};
		host.addEventListener("pointerdown", onDown);
		addEventListener("keydown", onKeyDown, { capture: true });
		host.addEventListener("click", onClick, { capture: true });
		host.addEventListener("dragstart", onDragStart);
		addEventListener("scroll", onScroll, {
			passive: true,
			capture: true
		});
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
		});
		io.observe(host);
		const ro = new ResizeObserver(() => {
			if (host.offsetWidth === size.w && host.offsetHeight === size.h) return;
			size = measure();
			motion.layout(size);
			page.stale = labels.stale = true;
			if (!now) motion.rest(motion.selected);
		});
		ro.observe(host);
		engine.add(view);
		engine.prepare();
		stretchGlass(host, 1, 1, STRETCH);
		return () => {
			letGo();
			stop();
			engine.remove(view);
			io.disconnect();
			ro.disconnect();
			host.removeEventListener("pointerdown", onDown);
			removeEventListener("keydown", onKeyDown, { capture: true });
			host.removeEventListener("click", onClick, { capture: true });
			host.removeEventListener("dragstart", onDragStart);
			removeEventListener("scroll", onScroll, { capture: true });
			selectRef.current = null;
		};
	}, [
		hostRef,
		pillRef,
		canvasRef,
		count,
		glass
	]);
	(0, import_react.useEffect)(() => {
		selectRef.current?.(index);
	}, [index]);
}
/** The chosen tab's blue, by the page and, once the bar's glass is there, by the tone of that. (Not while the lens is on its way, when the tab has the bar's own words.) */
var ACCENT = "text-[color:var(--tab-bar-accent,#0055b3)] dark:text-[color:var(--tab-bar-accent,#7ac0ff)] [[data-glass-tone=light]:not([data-glass-moving])>&]:text-[color:var(--tab-bar-accent,#0055b3)] [[data-glass-tone=dark]:not([data-glass-moving])>&]:text-[color:var(--tab-bar-accent,#7ac0ff)]";
function Bar({ items, value, surface, tint, blur, optics, live = false, "aria-label": label }) {
	const host = (0, import_react.useRef)(null);
	const pill = (0, import_react.useRef)(null);
	const canvas = (0, import_react.useRef)(null);
	const glass = useGlassSurface(surface, tint === void 0 && blur === void 0 && !optics ? DEFAULT_SURFACE : "liquid");
	const index = items.findIndex((item) => item.value === value);
	useTabBar(host, pill, canvas, index, items.length, live, glass);
	const column = `(100% - 16px) / ${items.length}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TabsList, {
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		ref: host,
		"aria-label": label,
		"data-glass-host": "",
		"data-glass-skip": "",
		className: "relative isolate flex h-[62px] w-full touch-pan-y rounded-full bg-white/70 text-neutral-900 ring-1 ring-black/10 backdrop-blur-md ring-inset select-none [-webkit-tap-highlight-color:transparent] dark:bg-neutral-900/70 dark:text-white dark:ring-white/15 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
		style: { padding: `4px ${ROW_IN}px` },
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface: glass,
				floating: true,
				tint,
				blur,
				live,
				swell: false,
				slack: {
					x: 40,
					y: 40,
					fixedWidth: true
				},
				optics: optics ? {
					...OPTICS,
					...optics
				} : OPTICS
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 483,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: pill,
				"aria-hidden": true,
				"data-glass-highlight": "",
				className: `pointer-events-none absolute inset-y-1 w-[var(--tab-bar-pill)] rounded-full bg-black/[0.075] [[data-glass-tone=light]>&]:bg-black/[0.075] ${glass !== "liquid" ? "dark:bg-black/[0.34] [[data-glass-tone=dark]>&]:bg-black/[0.34]" : "dark:bg-white/[0.12] [[data-glass-tone=dark]>&]:bg-white/[0.12]"} ${ACCENT} ${index < 0 ? "hidden" : ""}`,
				style: {
					insetInlineStart: `calc(4px + ${Math.max(0, index)} * ${column})`,
					["--tab-bar-pill"]: `calc(${column} + 8px)`
				}
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 485,
				columnNumber: 7
			}, this),
			items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TabsTab, {
				value: item.value,
				disabled: item.disabled,
				className: `relative flex min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-px rounded-full px-0.5 pt-px text-[10px] leading-3 font-semibold tracking-[.01em] outline-none focus-visible:ring-2 [[data-glass-pointed]_&]:ring-0 focus-visible:ring-[#3291FF] focus-visible:ring-inset data-disabled:cursor-default data-disabled:opacity-40 ${item.value === value ? `${ACCENT} [[data-glass-moving]_&]:text-inherit` : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "grid size-[28px] shrink-0 place-items-center [&>*]:size-full",
					children: item.icon
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 502,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "max-w-full truncate",
					children: item.label
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 505,
					columnNumber: 11
				}, this)]
			}, item.value, true, {
				fileName: _jsxFileName$1,
				lineNumber: 493,
				columnNumber: 9
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, {
				ref: canvas,
				z: 30,
				style: { opacity: 0 }
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 508,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 472,
		columnNumber: 5
	}, this);
}
function GlassTabBar({ items, value, defaultValue, onValueChange, className = "", style, children, ...bar }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tabs, {
		value,
		defaultValue: value === void 0 ? defaultValue ?? items[0]?.value : void 0,
		onValueChange: (next) => {
			if (next !== null) onValueChange?.(next);
		},
		className: "contents",
		children: ({ value: chosen }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `${onlyMost(className) ? "w-[min(var(--glass-own),100%)]" : upTo(className, "w-(--glass-own)", "w-(--glass-own)")} ${noContent(className, "")} ${className}`,
			style: {
				"--glass-own": `${items.length * 86 + 16}px`,
				...style
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar, {
				items,
				value: chosen,
				...bar
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 528,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 527,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 524,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 515,
		columnNumber: 5
	}, this);
}
/** What a tab shows. It stays mounted while another is chosen (`keepMounted`), and keeps its state. */
function GlassTabBarPanel({ keepMounted = true, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TabsPanel, {
		keepMounted,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 538,
		columnNumber: 10
	}, this);
}
//#endregion
//#region src/docs/demos/glass-tab-bar-basic.tsx
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tab-bar-basic.tsx";
var items = [
	{
		value: "music",
		label: "Music",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MusicNote03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 43
		}, void 0)
	},
	{
		value: "library",
		label: "Library",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: LibraryIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 47
		}, void 0)
	},
	{
		value: "saved",
		label: "Saved",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FavouriteIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 43
		}, void 0)
	},
	{
		value: "profile",
		label: "Profile",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 47
		}, void 0)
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabBar, {
			items,
			"aria-label": "Music library",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabBarPanel, {
				value: item.value,
				tabIndex: -1,
				className: "sr-only",
				children: item.label
			}, item.value, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
