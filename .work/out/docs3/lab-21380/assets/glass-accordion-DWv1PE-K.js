import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { L as createDetails, U as createController, V as deriveFromOptions, n as createParts, nt as warn, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { C as watchFormDisabled, p as isDisabled } from "./form-BsPiX7lj.js";
import { n as idPart, r as openAttrs } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange, t as changeSource } from "./input-source-DasRPhVJ.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { Q as fills, bt as ownWidth, vt as openedOver } from "./glass-parts-DyUxHPok.js";
import { i as stateAndRenders, n as bindPanel, r as hiddenAttrs } from "./panel-BwFKRBTo.js";
import { i as triggerKeydown, n as createPendingReason, r as focusPressedTrigger, t as bindTriggerElement } from "./disclosure-BUlxBRgL.js";
import { d as lightGlass, m as useGlassTempo, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/accordion/accordion.js
function createAccordionController() {
	return createController();
}
function nextValue(value, key, open, multiple) {
	if (!open) return value.filter((item) => item !== key);
	if (value.includes(key)) return value;
	return multiple ? [...value, key] : [key];
}
function locked(state, key) {
	return !state.multiple && !state.collapsible && state.value.includes(key);
}
function accordionApiBody(context) {
	const { id, store, options, element, props } = context;
	const change = createChange(context);
	const panels = /* @__PURE__ */ new Set();
	const items = /* @__PURE__ */ new Set();
	const itemElements = /* @__PURE__ */ new Set();
	const opened = /* @__PURE__ */ new Map();
	const reason = createPendingReason("imperative");
	const isOpen = (key) => store.get().value.includes(key);
	const itemProps = (key) => props("item", key);
	const itemDisabled = (key) => isDisabled(store.get()) || !!itemProps(key)?.disabled;
	function setValue(value, { reason: why = "imperative", event } = {}) {
		const state = store.get();
		const next = state.multiple ? value : value.slice(0, 1);
		for (const key of /* @__PURE__ */ new Set([...state.value, ...next])) {
			const open = next.includes(key);
			if (open === state.value.includes(key)) continue;
			const onOpenChange = itemProps(key)?.onOpenChange;
			if (!onOpenChange) continue;
			const details = createDetails({
				reason: why,
				event
			}, changeSource(why, event));
			onOpenChange(open, details);
			if (details.canceled) return false;
		}
		reason.set(why);
		const changed = change("value", next, {
			reason: why,
			event
		});
		if (!changed) reason.take();
		return changed;
	}
	function setOpen(key, open, cause = {}) {
		const state = store.get();
		if (isOpen(key) === open) return false;
		if (!open && locked(state, key)) return false;
		return setValue(nextValue(state.value, key, open, state.multiple), cause);
	}
	function exitingAfter(from, value, exiting) {
		const closed = from.filter((key) => !value.includes(key) && panels.has(key) && !exiting.includes(key));
		return [...exiting.filter((key) => !value.includes(key)), ...closed];
	}
	deriveFromOptions(context, ["exiting"], (synced, state) => "value" in synced && synced.value !== state.value ? { exiting: exitingAfter(state.value, synced.value, state.exiting) } : void 0);
	let previous = store.get().value;
	store.subscribe(() => {
		const { value, exiting } = store.get();
		if (value === previous) return;
		const from = previous;
		const why = reason.take();
		for (const key of value) if (!from.includes(key)) opened.set(key, why);
		for (const key of from) if (!value.includes(key)) opened.delete(key);
		previous = value;
		store.set({ exiting: exitingAfter(from, value, exiting) });
	});
	function syncItems() {
		itemsChanged = false;
		const inPage = elements(context, "item").map((entry) => entry.key).filter((key) => items.has(key));
		store.set({ items: [...inPage, ...[...items].filter((key) => !inPage.includes(key))] });
	}
	let syncQueued = false;
	let itemsChanged = false;
	function queueSync(items2 = false) {
		itemsChanged ||= items2;
		if (syncQueued) return;
		syncQueued = true;
		queueMicrotask(() => {
			syncQueued = false;
			store.set({ panels: [...panels] });
			if (itemsChanged) syncItems();
		});
	}
	return {
		id,
		options,
		getValue: () => store.get().value,
		setValue,
		isOpen,
		open: (value, cause) => setOpen(value, true, cause),
		close: (value, cause) => setOpen(value, false, cause),
		toggle: (value, cause) => setOpen(value, !isOpen(value), cause),
		openAll(cause) {
			if (!store.get().multiple) {
				warn("openAll() needs an accordion with `multiple`.", {
					component: "accordion",
					id
				});
				return false;
			}
			if (itemsChanged) syncItems();
			const enabled = store.get().items.filter((key) => !itemDisabled(key));
			return setValue([.../* @__PURE__ */ new Set([...store.get().value, ...enabled])], cause);
		},
		closeAll(cause) {
			const state = store.get();
			return setValue(state.value.filter((key) => locked(state, key) || itemDisabled(key)), cause);
		},
		focus(value) {
			(value === void 0 ? elements(context, "trigger")[0]?.el : element("trigger", value))?.focus();
		},
		internal: {
			itemDisabled,
			syncItems,
			triggerElement: (value) => element("trigger", value),
			opening: (key) => {
				const why = opened.get(key);
				if (why === void 0) return "mount";
				return why === "find-in-page" ? "instant" : "animate";
			},
			settled(key, open) {
				opened.delete(key);
				itemProps(key)?.onOpenChangeComplete?.(open);
			},
			registerItem(key, el) {
				items.add(key);
				itemElements.add(el);
				queueSync(true);
				return () => {
					items.delete(key);
					itemElements.delete(el);
					queueSync(true);
				};
			},
			insideItem(node, root) {
				for (; node && node !== root; node = node.parentNode) if (itemElements.has(node)) return true;
				return false;
			},
			registerPanel(key) {
				panels.add(key);
				queueSync();
				return () => {
					panels.delete(key);
					queueSync();
					const { exiting } = store.get();
					if (exiting.includes(key)) store.set({ exiting: exiting.filter((value) => value !== key) });
				};
			},
			finishExit(key) {
				store.set({ exiting: store.get().exiting.filter((value) => value !== key) });
			}
		}
	};
}
var accordionApi = accordionApiBody;
var disabledOf = (state, key, api, own) => !!own || isDisabled(state) || api.internal.itemDisabled(key);
var keepsMounted = (state, props) => props.keepMounted ?? state.keepMounted;
var findable = (state, props) => props.hiddenUntilFound ?? state.hiddenUntilFound;
var itemState = (state, key, api, own) => ({
	open: state.value.includes(key),
	disabled: disabledOf(state, key, api, own),
	index: state.items.indexOf(key)
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/accordion.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "accordion",
	options: {
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		multiple: "boolean",
		collapsible: "boolean",
		disabled: "boolean",
		keepMounted: "boolean",
		hiddenUntilFound: "boolean",
		controller: "value"
	},
	state: (options) => ({
		value: options.defaultValue ?? [],
		multiple: false,
		collapsible: true,
		disabled: false,
		formDisabled: false,
		keepMounted: false,
		hiddenUntilFound: false,
		exiting: [],
		panels: [],
		items: []
	}),
	live: ["panels", "items"],
	sync: (options) => ({
		multiple: options.multiple ?? false,
		collapsible: options.collapsible ?? true,
		disabled: options.disabled ?? false,
		keepMounted: options.keepMounted ?? false,
		hiddenUntilFound: options.hiddenUntilFound ?? false,
		...options.value === void 0 ? {} : { value: options.value }
	}),
	api: accordionApi,
	slots: (slot) => ({
		root: slot({
			state: (state) => ({
				value: state.value,
				disabled: isDisabled(state),
				multiple: state.multiple
			}),
			attrs: (state) => ({ "data-disabled": isDisabled(state) ? "" : void 0 }),
			bind(el, { api, store }) {
				const unwatch = watchFormDisabled(el, store);
				if (typeof MutationObserver === "undefined") return unwatch;
				const observer = new MutationObserver((records) => {
					if (records.some((record) => !api.internal.insideItem(record.target, el))) api.internal.syncItems();
				});
				observer.observe(el, {
					childList: true,
					subtree: true
				});
				return () => {
					observer.disconnect();
					unwatch();
				};
			}
		}),
		item: slot({
			props: {
				value: "id",
				disabled: "boolean",
				onOpenChange: "callback",
				onOpenChangeComplete: "callback"
			},
			selects: selects({
				value: ({ key }) => [key],
				exiting: [],
				panels: []
			}),
			state: (state, { key, props, api }) => itemState(state, key, api, props.disabled),
			attrs: (state, { key, props, api }) => ({
				...openAttrs(state.value.includes(key)),
				"data-disabled": disabledOf(state, key, api, props.disabled) ? "" : void 0
			}),
			live: live((state, { key }) => {
				const index = state.items.indexOf(key);
				return { "data-index": index === -1 ? void 0 : String(index) };
			}),
			bind: (el, { api, key }) => api.internal.registerItem(key, el)
		}),
		header: slot({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: selects({
				value: ({ key }) => [key],
				exiting: [],
				panels: []
			}),
			state: (state, { key, api }) => itemState(state, key, api),
			attrs: (state, { key, api }) => ({
				...openAttrs(state.value.includes(key)),
				"data-disabled": disabledOf(state, key, api) ? "" : void 0
			})
		}),
		trigger: slot({
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				disabled: "boolean"
			},
			selects: selects({
				value: ({ key }) => [key],
				exiting: [],
				panels: ({ key }) => [key]
			}),
			state: (state, { key, props, api }) => itemState(state, key, api, props.disabled),
			attrs: (state, { id, key, props, api }) => {
				const open = state.value.includes(key);
				const disabled = disabledOf(state, key, api, props.disabled);
				return {
					id: `${id}-trigger-${idPart(key)}`,
					type: "button",
					"aria-expanded": String(open),
					"aria-disabled": disabled || locked(state, key) ? "true" : void 0,
					...openAttrs(open),
					"data-disabled": disabled ? "" : void 0
				};
			},
			live: live((state, { id, key }) => ({ "aria-controls": state.panels.includes(key) ? `${id}-panel-${idPart(key)}` : void 0 })),
			press({ api, el, key, props, store }, event) {
				if (disabledOf(store.get(), key, api, props.disabled)) {
					event?.preventDefault();
					return;
				}
				focusPressedTrigger(el);
				api.toggle(key, {
					reason: "trigger-press",
					event
				});
			},
			on: { keydown: (event, { el }) => triggerKeydown(event, el) },
			bind: (el) => bindTriggerElement(el)
		}),
		panel: slot({
			role: "region",
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			selects: selects({
				value: ({ key }) => [key],
				exiting: ({ key }) => [key],
				panels: []
			}),
			present: (state, { key, props }) => state.value.includes(key) || state.exiting.includes(key) || keepsMounted(state, props) || findable(state, props),
			state: (state, { key, api }) => itemState(state, key, api),
			attrs: (state, { id, key, props, api }) => {
				const open = state.value.includes(key);
				return {
					id: `${id}-panel-${idPart(key)}`,
					"aria-labelledby": `${id}-trigger-${idPart(key)}`,
					...hiddenAttrs(open || state.exiting.includes(key), findable(state, props)),
					...openAttrs(open),
					"data-disabled": disabledOf(state, key, api) ? "" : void 0
				};
			},
			bind(el, part) {
				const { api, key, store } = part;
				const unregister = api.internal.registerPanel(key);
				const unbind = bindPanel(el, {
					size(el2, height, width) {
						el2.style.setProperty("--accordion-panel-height", height);
						el2.style.setProperty("--accordion-panel-width", width);
					},
					isOpen: () => api.isOpen(key),
					isExiting: () => store.get().exiting.includes(key),
					isFindable: () => findable(store.get(), part.props),
					opening: () => api.internal.opening(key),
					reveal: (event) => api.open(key, {
						reason: "find-in-page",
						event
					}),
					trigger: () => api.internal.triggerElement(key),
					subscribe: stateAndRenders(store, part),
					settled: (open) => api.internal.settled(key, open),
					exited: () => api.internal.finishExit(key)
				});
				return () => {
					unbind();
					unregister();
				};
			}
		})
	}),
	agent: {
		actions: [
			"setValue",
			"open",
			"close",
			"toggle",
			"openAll",
			"closeAll"
		],
		closed: true,
		reveals: true
	}
}), {
	root: "div",
	item: "div",
	header: "h3",
	trigger: "button",
	panel: "div"
});
var Accordion = parts.Root;
var AccordionItem = parts.Item;
var AccordionHeader = parts.Header;
var AccordionTrigger = parts.Trigger;
var AccordionPanel = parts.Panel;
//#endregion
//#region src/components/liquid-glass/glass-accordion.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-accordion.tsx";
/**
* The pills' motion, taken from Chánh Đại's Apple Accordion (chanhdai.com/components/apple-accordion,
* MIT: the classes of its item, trigger and content). A pill becomes a card over 450 ms on
* cubic-bezier(0.645, 0.045, 0.355, 1), width and height together. Its label leaves in 150 ms,
* a tenth smaller, and comes back over 300 ms once the card has mostly shrunk (200 ms in). The
* content leaves in 150 ms and arrives over 400 ms, rising 16 px, 150 ms after the card began
* to grow. There the size is a CSS transition; here it is written on the engine's frame, since
* a pill's glass has to be drawn at the size the pill has on that same frame. (The label's and
* the content's times are in LABEL and CONTENT: Tailwind reads them from the source.)
*/
var MORPH = {
	seconds: .45,
	closeSeconds: .45,
	ease: [
		.645,
		.045,
		.355,
		1
	]
};
/**
* The quick tempo (`tempo="quick"`, GlassTempo in engine.ts): Emil Kowalski's budget for UI, under
* 300 ms and closing faster than opening. The card grows in 300 ms and shrinks in 250; the
* content arrives over 200 ms, 100 ms in, and leaves in 120; the label comes back over 150 ms
* once the card is 150 ms into shrinking (LABEL_QUICK, CONTENT_QUICK).
*/
var MORPH_QUICK = {
	seconds: .3,
	closeSeconds: .25
};
/**
* The tiles' motion, measured on Skiper UI's "Bouncy accordion" (skiper-ui.com/v1/skiper103) from a
* 16 ms recording of its DOM. The height is a spring of stiffness 300 and damping 20 on a mass
* of 1 (zeta 0.58): it goes 11% past its size about 240 ms in and has settled by 650 ms, and
* closing it sinks as far under nothing and comes back. Without the bounce the same spring is
* critically damped (2√300 ≈ 35). The space around the open tile and the corners run on the
* same spring.
*/
var STIFFNESS = 300;
var DAMPING = {
	bounce: 20,
	flat: 35
};
/**
* The quick tempo: quicker, and its bounce subtler, in Emil Kowalski's budget (under 300 ms, a
* bounce of 0.1–0.3). Stiffness 545 and damping 35 (zeta 0.75) go about 3% past the size and are
* within 2% of it by 250 ms; without the bounce, critically damped (2√545 ≈ 47), also 250 ms.
*/
var TILES_QUICK = {
	stiffness: 545,
	bounce: 35,
	flat: 47
};
/** How far the open tile steps away from its neighbours, and how round a tile's free corners are (px). Both are in TILE too. */
var GAP = 10;
var CORNER = 18;
/**
* The accordion's own glass: that of every surface that opens over the page (Dialog's pane and
* GlassPopup's surfaces have the same values). Card's saturation under a 60% tint (white, or
* black on a dark page), a 10.25 px frost that lets 11% of the sharp page through and is a
* little heavier at the rim, a bend that stays close to the edge, and a 0.3 px line: black at
* 8% on light glass, white at 79% on dark. No light of its own: a pill, a card and a tile are
* surfaces. (The up, down and close buttons are the kit's GlassButton, with its own glass.)
*/
var TINT = .6;
var BLUR = 10.25;
var OPTICS = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: .08,
	borderWidth: .3,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: false,
	shadow: 0
};
var DARK = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: .79
};
/**
* The tiles travel over a page that stays where it is. Each takes its picture of that page this
* many px taller than itself, above and below (a tile only goes up and down), and reads from it
* while it moves, instead of picturing the page again on every frame of the spring; a tile that
* goes further takes one more. The other tiles are left out of the picture: they lie beside it,
* not behind it, and they move too.
*/
var SLACK = { y: 256 };
var TILES = "[data-glass-accordion-item]";
/**
* A pill travels up and down as the tiles do, and grows sideways into its card as well: by up
* to the card's 400 px less its own width. Its picture has that much room beside it too. The
* other pills and the buttons are left out of it.
*/
var ROOM = {
	x: 320,
	y: 256
};
var PILLS = "[data-glass-accordion-item],[data-glass-accordion-control]";
/**
* A tile at rest, in CSS, so the first paint is right before any script runs. Alone at an end of
* the block its outer corners are round; open, all four are, it keeps 10 px to each side, and
* the tile above and the tile below round the corners that face it. Two closed tiles overlap by
* 1 px, so their lines do not double. (The spring writes the same values inline while it moves,
* and lets go once it rests.)
*/
var TILE = "px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px";
var FALLBACK = "border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
/** The answer clears as it comes: 0.3 s, from a 2 px blur and nothing to sharp, and back as it goes. */
var ANSWER = "transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none";
/**
* A pill at rest, in CSS: it is as large as what it shows. Closed that is its label, a pill 56 px
* tall; open it is its content, a card up to 400 px wide (and never wider than the accordion
* less 80 px), and the label lies over its corner, unseen. (The line is a ring, not a border: it
* takes no room, so the pill is exactly as large as its label.)
*/
var PILL = "group/item w-fit rounded-[28px]";
var FROST = "bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
var HEADING = "flex rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0";
/** A label with no room for one line takes as many as it needs, and the pill is as tall. The label gets out of the way at once (and out of the tab order as it has gone), and returns only after the card has mostly shrunk back, so it never spills over the card. */
/** Two things side by side in a label: each keeps its longest word whole, or the shorter one would be cut into letters. (A long word alone breaks.) */
var PARTS = "has-[>:not(svg)~:not(svg)]:wrap-break-word";
var beside = (children) => Array.isArray(children) && children.some((child) => typeof child === "string" && child.trim()) ? " has-[>:not(svg)]:wrap-break-word" : "";
var LABEL = "flex min-h-14 origin-left cursor-pointer select-none items-center gap-3 rounded-[inherit] py-2.5 ps-3.5 pe-8 text-start text-base font-medium text-pretty wrap-anywhere outline-none transition-[opacity,scale,visibility] delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right";
var LABEL_QUICK = "flex min-h-14 origin-left cursor-pointer select-none items-center gap-3 rounded-[inherit] py-2.5 ps-3.5 pe-8 text-start text-base font-medium text-pretty wrap-anywhere outline-none transition-[opacity,scale,visibility] delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right";
/** The card's content is sized by its own text, not by the pill it grows out of; with something in it that is as wide as its place (a Progress, a table) it is as wide as it may be, or that would be nothing. (It stays to be seen until the card has shrunk back: 450 ms, 250 when quick.) */
var CARD = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] has-[>*>.w-full]:w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none";
var CARD_QUICK = "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] has-[>*>.w-full]:w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none";
/** The content leaves fast, and arrives once the card has room for it. */
var CONTENT = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0";
var CONTENT_QUICK = "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0";
/** The span around an up, down or close button: it shows the button only while a card is open. */
var CONTROL = "inline-flex shrink-0 scale-90 opacity-0 transition-[opacity,scale] duration-150 ease-out data-[shown]:scale-100 data-[shown]:opacity-100 data-[shown]:duration-[250ms,150ms] motion-reduce:scale-100";
var GlassContext = (0, import_react.createContext)(null);
var StepsContext = (0, import_react.createContext)(null);
var px = (value) => `${value.toFixed(2)}px`;
/**
* Runs a motion a frame at a time until it rests (`advance` says whether it still moves), on
* the engine's own frame, before it draws: the glass is then drawn with the size its host has
* on that same frame. On a loop of its own the motion ran after the glass had drawn, and the
* glass showed the host of the frame before. Without the engine (no WebGL2: plain panels) it
* does run on frames of its own.
*/
function onFrames(advance) {
	let running = false;
	let release = null;
	let frame = 0;
	let last = 0;
	const tick = (now) => {
		const dt = Math.min(.064, Math.max(0, (now - last) / 1e3));
		last = now;
		running = advance(dt);
		frame = running ? requestAnimationFrame(tick) : 0;
	};
	return {
		run() {
			if (running) return;
			running = true;
			const engine = getGlassEngine();
			if (engine) release = engine.drive((dt) => running = advance(dt));
			else {
				last = performance.now();
				frame = requestAnimationFrame(tick);
			}
		},
		stop() {
			release?.();
			cancelAnimationFrame(frame);
		}
	};
}
/**
* The glass follows its host: its size, its corners, and where it now is on the page. Only a
* host that changed is told, one whose own motion moved it (`own`) or that another pushed
* along: glass told to measure draws again, and a host that lies still has nothing to draw.
* Called once every host is written, so the page is laid out once for all of them.
*/
function follow(hosts, own, placed) {
	for (const host of hosts) {
		const box = host.getBoundingClientRect();
		const at = `${box.left.toFixed(2)}|${box.top.toFixed(2)}|${box.width.toFixed(2)}|${box.height.toFixed(2)}`;
		if (!own.has(host) && at === placed.get(host)) continue;
		placed.set(host, at);
		host.dispatchEvent(new Event("glass-measure"));
	}
}
/** A CSS `cubic-bezier(x1, y1, x2, y2)`: how far along (0–1) it is at a share of its time (0–1). */
function bezier(x1, y1, x2, y2) {
	const at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
	const slope = (a, b, t) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t;
	return (x) => {
		if (x <= 0) return 0;
		if (x >= 1) return 1;
		let t = x;
		for (let i = 0; i < 8; i++) {
			const d = slope(x1, x2, t);
			if (Math.abs(d) < 1e-6) break;
			t = Math.min(1, Math.max(0, t - (at(x1, x2, t) - x) / d));
		}
		return at(y1, y2, t);
	};
}
var EASE = bezier(...MORPH.ease);
var tween = () => ({
	from: 0,
	to: 0,
	x: 0,
	t: 0,
	d: 0,
	k: 1
});
/**
* Heads a side for a new size, from where it is. Turned back before it arrived, the way back
* takes as much less time as the way it had come was short of the whole: what a CSS transition
* does when it is reversed, so a pill pressed again half way does not crawl back.
*/
function head(side, from, to, time) {
	const back = side.t < side.d && Math.abs(to - side.from) < .5;
	const come = side.d > 0 ? EASE(Math.min(1, side.t / side.d)) : 1;
	side.k = back ? Math.min(1, Math.max(0, come * side.k + (1 - side.k))) : 1;
	side.from = side.x = from;
	side.to = to;
	side.t = 0;
	side.d = (to >= from ? time.seconds : time.closeSeconds) * side.k;
}
/** `dt` seconds on. Returns whether the side still moves. */
function walk(side, dt) {
	side.t += dt;
	if (side.t >= side.d) {
		side.x = side.to;
		return false;
	}
	side.x = side.from + (side.to - side.from) * EASE(side.t / side.d);
	return true;
}
/**
* Drives the pills of one accordion: reads which are open from the DOM whenever that changes,
* heads each pill that changed for its new size, and writes width and height every frame until
* it is there. Focus follows the card. `report` is told the items, in order, when they change.
* Returns the cleanup.
*/
function bindPills(root, report, quick) {
	const pills = /* @__PURE__ */ new WeakMap();
	const placed = /* @__PURE__ */ new WeakMap();
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
	let reported = "";
	/** This accordion's own: not those of an accordion inside one of its cards. */
	const all = (selector) => [...root.querySelectorAll(selector)].filter((el) => el.closest("[data-glass-accordion]") === root);
	const part = (host, name) => host.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${name}]`);
	/** A pill on its way has its size written on it; at rest it gives its size back to CSS. Its label then finds its own width in the list again. */
	const write = (host, pill) => {
		host.style.width = pill.moving ? px(pill.width.x) : "";
		host.style.height = pill.moving ? px(pill.height.x) : "";
		const heading = part(host, "heading");
		if (heading && !pill.moving && !pill.open) heading.style.width = "";
	};
	/**
	* The size of a pill's label where the pill lies closed in the list, whatever the pill is now. It
	* keeps that width while the pill is a card or on its way: the words of a label of two lines
	* would run on into other lines as the pill grows round them.
	*/
	const labelled = (host, heading) => {
		const card = part(host, "panel");
		heading.style.width = host.style.width = host.style.height = "";
		heading.style.position = "relative";
		if (card) card.style.position = "absolute";
		const size = {
			width: heading.offsetWidth,
			height: heading.offsetHeight
		};
		heading.style.width = px(parseFloat(getComputedStyle(heading).width) + .02);
		heading.style.position = "";
		if (card) card.style.position = "";
		return size;
	};
	const frames = onFrames((dt) => {
		const hosts = all(PILLS);
		const own = /* @__PURE__ */ new Set();
		let moving = false;
		for (const host of hosts) {
			const pill = pills.get(host);
			if (!pill?.moving) continue;
			const wide = walk(pill.width, dt);
			const tall = walk(pill.height, dt);
			pill.moving = wide || tall;
			write(host, pill);
			own.add(host);
			moving ||= pill.moving;
		}
		follow(hosts, own, placed);
		return moving;
	});
	/** Heads every pill that opened or closed for its new size. `still`: go there at once. */
	const aim = (still) => {
		const hosts = all(TILES);
		const entries = hosts.map((host) => ({
			value: host.getAttribute("data-glass-accordion-item") ?? "",
			disabled: host.hasAttribute("data-disabled")
		})).filter((entry) => entry.value);
		const key = JSON.stringify(entries);
		if (key !== reported) {
			reported = key;
			report(entries);
		}
		const own = /* @__PURE__ */ new Set();
		let opened = null;
		let closed = null;
		let moving = false;
		for (const host of hosts) {
			const open = host.hasAttribute("data-open");
			const pill = pills.get(host);
			if (!pill) {
				pills.set(host, {
					open,
					width: tween(),
					height: tween(),
					moving: false
				});
				continue;
			}
			if (open === pill.open) continue;
			pill.open = open;
			if (open) opened = host;
			else closed = host;
			if (open) lightGlass(host);
			const heading = part(host, "heading");
			const card = part(host, "panel");
			const grows = !!(open ? card : heading) && !still && !reduced.matches;
			const shown = card && {
				width: card.offsetWidth,
				height: card.offsetHeight
			};
			const label = heading && labelled(host, heading);
			const leaves = open ? label : shown;
			const arrives = open ? shown : label;
			if (arrives && grows) {
				const from = pill.moving ? {
					width: pill.width.x,
					height: pill.height.x
				} : leaves ?? arrives;
				const time = quick() ? MORPH_QUICK : MORPH;
				head(pill.width, from.width, arrives.width, time);
				head(pill.height, from.height, arrives.height, time);
			}
			pill.moving = grows;
			write(host, pill);
			own.add(host);
			moving ||= pill.moving;
		}
		follow(all(PILLS), own, placed);
		if (moving) frames.run();
		const active = document.activeElement;
		if (!(active instanceof HTMLElement) || !root.contains(active)) return;
		const onLabel = !!active.closest("[data-glass-accordion-heading]");
		if (opened && onLabel) part(opened, "panel")?.focus({ preventScroll: true });
		else if (closed && !onLabel && !hosts.some((host) => host.hasAttribute("data-open"))) part(closed, "heading")?.querySelector("button")?.focus({ preventScroll: true });
	};
	aim(true);
	const marked = (node) => node instanceof HTMLElement && (node.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!node.querySelector(TILES));
	const observer = new MutationObserver((records) => {
		if (records.some((record) => record.type === "attributes" || [...record.addedNodes, ...record.removedNodes].some(marked))) aim(false);
	});
	observer.observe(root, {
		subtree: true,
		childList: true,
		attributes: true,
		attributeFilter: ["data-open", "data-disabled"]
	});
	return () => {
		observer.disconnect();
		frames.stop();
	};
}
var spring = (x) => ({
	x,
	v: 0,
	to: x
});
/** One step of a spring on a mass of 1, in slices of a quarter of a millisecond at most (coarser ones lose some of the bounce). Returns whether it still moves. */
function step(s, stiffness, damping, dt) {
	if (s.x === s.to && s.v === 0) return false;
	const slices = Math.max(1, Math.ceil(dt / 25e-5));
	const h = dt / slices;
	for (let i = 0; i < slices; i++) {
		s.v += (-stiffness * (s.x - s.to) - damping * s.v) * h;
		s.x += s.v * h;
	}
	if (Math.abs(s.x - s.to) < .05 && Math.abs(s.v) < .5) {
		s.x = s.to;
		s.v = 0;
		return false;
	}
	return true;
}
/**
* Drives the tiles of one accordion: reads which are open from the DOM whenever that changes,
* aims each tile's springs at its new rest, and writes height, space and corners every frame
* until they rest. Returns the cleanup.
*/
function bindTiles(root, feel) {
	const tiles = /* @__PURE__ */ new WeakMap();
	const placed = /* @__PURE__ */ new WeakMap();
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
	const hostsOf = () => [...root.children].filter((el) => el.hasAttribute("data-glass-accordion-item"));
	const panelOf = (host) => [...host.children].find((el) => el.hasAttribute("data-glass-accordion-panel"));
	/** Writes a tile as its springs have it. A tile at rest gives its space and corners back to CSS. */
	const write = (host, tile) => {
		const style = host.style;
		if (tile.marginTop.x !== tile.marginTop.to || tile.marginBottom.x !== tile.marginBottom.to || tile.top.x !== tile.top.to || tile.bottom.x !== tile.bottom.to) {
			const top = px(Math.max(0, tile.top.x));
			const bottom = px(Math.max(0, tile.bottom.x));
			style.marginTop = px(tile.marginTop.x);
			style.marginBottom = px(tile.marginBottom.x);
			style.borderTopLeftRadius = style.borderTopRightRadius = top;
			style.borderBottomLeftRadius = style.borderBottomRightRadius = bottom;
		} else style.marginTop = style.marginBottom = style.borderTopLeftRadius = style.borderTopRightRadius = style.borderBottomLeftRadius = style.borderBottomRightRadius = "";
		const panel = panelOf(host);
		if (panel) {
			panel.style.height = tile.settled ? "" : px(Math.max(0, tile.height.x));
			panel.style.marginBottom = tile.settled || tile.height.x >= 0 ? "" : px(tile.height.x);
		}
	};
	/** One frame of the springs, `dt` seconds on: every tile is stepped and written, and its glass told. Returns whether any still moves. */
	const frames = onFrames((dt) => {
		const { k, c } = feel();
		const hosts = hostsOf();
		const own = /* @__PURE__ */ new Set();
		let moving = false;
		for (const host of hosts) {
			const tile = tiles.get(host);
			if (!tile) continue;
			const springs = [
				tile.height,
				tile.marginTop,
				tile.marginBottom,
				tile.top,
				tile.bottom
			];
			const was = springs.map((s) => s.x);
			const height = step(tile.height, k, c, dt);
			const edges = [
				tile.marginTop,
				tile.marginBottom,
				tile.top,
				tile.bottom
			].map((s) => step(s, k, c, dt)).some(Boolean);
			const settles = !height && tile.height.to > 0 && !tile.settled;
			if (settles) tile.settled = true;
			write(host, tile);
			if (settles || springs.some((s, i) => s.x !== was[i])) own.add(host);
			moving ||= height || edges;
		}
		follow(hosts, own, placed);
		return moving;
	});
	/** Aims every tile at its rest for what is open now. `still`: go there at once. */
	const aim = (still) => {
		const hosts = hostsOf();
		const open = hosts.map((host) => host.hasAttribute("data-open"));
		const own = /* @__PURE__ */ new Set();
		let moving = false;
		hosts.forEach((host, i) => {
			const above = i > 0 && open[i - 1];
			const below = i < hosts.length - 1 && open[i + 1];
			const rest = {
				marginTop: open[i] ? GAP : i === 0 || above ? 0 : -1,
				marginBottom: open[i] ? GAP : 0,
				top: open[i] || i === 0 || above ? CORNER : 0,
				bottom: open[i] || i === hosts.length - 1 || below ? CORNER : 0
			};
			const panel = panelOf(host);
			let tile = tiles.get(host);
			if (!tile) {
				tile = {
					height: spring(0),
					settled: open[i],
					open: open[i],
					marginTop: spring(rest.marginTop),
					marginBottom: spring(rest.marginBottom),
					top: spring(rest.top),
					bottom: spring(rest.bottom)
				};
				tiles.set(host, tile);
				return;
			}
			if (open[i] && !tile.open && !still && !reduced.matches) lightGlass(host);
			tile.open = open[i];
			tile.marginTop.to = rest.marginTop;
			tile.marginBottom.to = rest.marginBottom;
			tile.top.to = rest.top;
			tile.bottom.to = rest.bottom;
			if (open[i]) {
				if (!tile.settled) tile.height.to = (panel?.firstElementChild)?.offsetHeight ?? 0;
			} else {
				if (tile.settled) {
					tile.height.x = panel?.offsetHeight ?? 0;
					tile.height.v = 0;
					tile.settled = false;
				}
				tile.height.to = 0;
			}
			const springs = [
				tile.height,
				tile.marginTop,
				tile.marginBottom,
				tile.top,
				tile.bottom
			];
			const jumps = still || reduced.matches;
			if (jumps) {
				for (const s of springs) {
					s.x = s.to;
					s.v = 0;
				}
				if (open[i]) tile.settled = true;
			}
			const turned = springs.some((s) => s.x !== s.to || s.v !== 0);
			write(host, tile);
			if (turned || jumps) own.add(host);
			moving ||= turned;
		});
		follow(hosts, own, placed);
		if (moving) frames.run();
	};
	aim(true);
	const observer = new MutationObserver((records) => {
		if (records.some((record) => record.type === "attributes" || [...record.addedNodes, ...record.removedNodes].some((node) => node instanceof HTMLElement && (node.hasAttribute("data-glass-accordion-item") || node.hasAttribute("data-glass-accordion-panel"))))) aim(false);
	});
	observer.observe(root, {
		subtree: true,
		childList: true,
		attributes: true,
		attributeFilter: ["data-open"]
	});
	return () => {
		observer.disconnect();
		frames.stop();
	};
}
function GlassAccordion({ children, className = "", variant = "pills", bounce = true, tint = TINT, blur = BLUR, optics, tempo, controller: given, onKeyDown, ...options }) {
	const root = (0, import_react.useRef)(null);
	const quick = useGlassTempo(tempo) === "quick";
	const feel = (0, import_react.useRef)({
		k: STIFFNESS,
		c: DAMPING.bounce
	});
	feel.current = quick ? {
		k: TILES_QUICK.stiffness,
		c: bounce ? TILES_QUICK.bounce : TILES_QUICK.flat
	} : {
		k: STIFFNESS,
		c: bounce ? DAMPING.bounce : DAMPING.flat
	};
	const quickNow = (0, import_react.useRef)(quick);
	quickNow.current = quick;
	const [entries, setEntries] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!root.current) return;
		return variant === "tiles" ? bindTiles(root.current, () => feel.current) : bindPills(root.current, setEntries, () => quickNow.current);
	}, [variant]);
	const own = (0, import_react.useMemo)(() => createAccordionController(), []);
	const controller = given ?? own;
	const glass = (0, import_react.useMemo)(() => ({
		variant,
		quick,
		tint,
		blur,
		optics: {
			...OPTICS,
			...optics,
			dark: {
				...DARK,
				tint,
				...optics?.borderColor ? { borderColor: optics.borderColor } : null,
				...optics?.borderAlpha !== void 0 ? { borderAlpha: optics.borderAlpha } : null,
				...optics?.dark
			}
		},
		look: {
			"--glass-accordion-tint": `${Math.min(1, Math.max(0, tint)) * 100}%`,
			"--glass-accordion-blur": `${Math.max(0, blur)}px`
		}
	}), [
		variant,
		quick,
		tint,
		blur,
		optics
	]);
	if (variant === "tiles") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContext.Provider, {
		value: glass,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Accordion, {
			ref: root,
			className: `flex ${ownWidth(className) ? "" : "w-full"} flex-col ${className}`,
			controller: given,
			onKeyDown,
			...options,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 681,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 680,
		columnNumber: 7
	}, this);
	/** The item `offset` away from the open one that can open, if there is one. */
	const next = (open, offset) => {
		let i = entries.findIndex((entry) => open.includes(entry.value));
		if (i === -1) return void 0;
		do
			i += offset;
		while (entries[i]?.disabled);
		return entries[i];
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContext.Provider, {
		value: glass,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Accordion, {
			ref: root,
			"data-glass-accordion": "",
			className: `@container relative isolate ${fills(className)} ${className}`,
			controller,
			onKeyDown: (event) => {
				onKeyDown?.(event);
				if (event.key !== "Escape" || event.defaultPrevented || !controller.getValue().length || openedOver(event.currentTarget, event.target)) return;
				if (controller.closeAll()) event.preventDefault();
			},
			...options,
			children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StepsContext.Provider, {
				value: {
					open: state.value.length > 0,
					next: (offset) => next(state.value, offset),
					step: (offset) => {
						const to = next(controller.getValue(), offset);
						if (to) controller.setValue([to.value]);
					},
					close: () => void controller.closeAll()
				},
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 711,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 697,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 696,
		columnNumber: 5
	}, this);
}
/** The pills, one under the other, each as wide as its own label. (The tiles need no list.) */
function GlassAccordionList({ children, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "list",
		className: `flex flex-col items-start gap-3 ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 728,
		columnNumber: 5
	}, this);
}
/** One item: a trigger and the content it opens. `value` names it in the accordion's `value`. */
function GlassAccordionItem({ children, className = "", style, value, ...rest }) {
	const glass = (0, import_react.useContext)(GlassContext);
	if (glass?.variant === "tiles") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionItem, {
		"data-glass-host": "",
		"data-glass-accordion-item": "",
		className: `${TILE} ${FALLBACK} ${className}`,
		style: {
			...glass?.look,
			...style
		},
		value,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material: "clear",
				tint: glass?.tint ?? TINT,
				blur: glass?.blur ?? BLUR,
				swell: false,
				slack: SLACK,
				except: TILES,
				optics: glass?.optics ?? OPTICS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 741,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 743,
				columnNumber: 9
			}, this),
			children
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 739,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionItem, {
		role: "listitem",
		"data-glass-host": "",
		"data-glass-accordion-item": value ?? "",
		className: `${PILL} ${FROST} ${className}`,
		style: {
			...glass?.look,
			...style
		},
		value,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material: "clear",
				tint: glass?.tint ?? TINT,
				blur: glass?.blur ?? BLUR,
				swell: false,
				slack: ROOM,
				except: PILLS,
				optics: glass?.optics ?? OPTICS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 750,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 752,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-accordion-clip": "",
				className: "relative size-full overflow-hidden rounded-[inherit]",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 754,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 748,
		columnNumber: 5
	}, this);
}
/**
* The label: a button in a heading (an `h3`) that opens its item. A pill's carries a plus, and
* goes while its card is open; a tile's carries an arrow that turns over, and closes the tile too.
*/
function GlassAccordionTrigger({ children, className = "", ...rest }) {
	const glass = (0, import_react.useContext)(GlassContext);
	if (glass?.variant === "tiles") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionHeader, {
		className: "flex",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionTrigger, {
			className: `group/trigger flex flex-1 cursor-pointer select-none wrap-anywhere ${PARTS}${beside(children)} -mx-2.5 items-start justify-between gap-4 rounded-[10px] px-2.5 py-2.5 text-start text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40 ${className}`,
			...rest,
			children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				"aria-hidden": true,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "m6 9 6 6 6-6" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 785,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 775,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 770,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 769,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionHeader, {
		"data-glass-accordion-heading": "",
		className: HEADING,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionTrigger, {
			className: `${glass?.quick ? LABEL_QUICK : LABEL} ${PARTS}${beside(children)} ${className}`,
			...rest,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				"aria-hidden": true,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none size-7 shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 794,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M8 12h8M12 8v8" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 795,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 793,
				columnNumber: 9
			}, this), children]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 792,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 791,
		columnNumber: 5
	}, this);
}
/**
* The content. It leaves the page while closed; `keepMounted` keeps it, hidden, and
* `hiddenUntilFound` lets find in page open it (both can be set on the accordion for all).
* A card takes focus as it opens.
*/
function GlassAccordionContent({ children, className = "", ...rest }) {
	const glass = (0, import_react.useContext)(GlassContext);
	if (glass?.variant === "tiles") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionPanel, {
		"data-glass-accordion-panel": "",
		className: `group/panel -mx-3 px-3 overflow-hidden transition-[visibility] ${glass.quick ? "duration-400" : "duration-700"} data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `pb-2.5 text-base leading-relaxed text-current/70 ${ANSWER} ${className}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 814,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 813,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccordionPanel, {
		"data-glass-accordion-panel": "",
		tabIndex: -1,
		className: glass?.quick ? CARD_QUICK : CARD,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `${glass?.quick ? CONTENT_QUICK : CONTENT} ${className}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 819,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 818,
		columnNumber: 5
	}, this);
}
/**
* An up, down or close button: the kit's own GlassButton, as a 36 px disc. It is there only
* while a card is open: the span around it fades and grows it in, and carries your classes.
*/
function Control({ children, className = "", shown, disabled, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-shown": shown ? "" : void 0,
		className: `${CONTROL} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			"data-glass-accordion-control": "",
			inert: !shown,
			disabled,
			focusableWhenDisabled: true,
			pull: false,
			className: "size-9! px-0! after:absolute after:-inset-1 [&_svg]:size-5!",
			...rest,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 831,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 830,
		columnNumber: 5
	}, this);
}
var icon = (path) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.5,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	className: "pointer-events-none",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: path }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 849,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 848,
	columnNumber: 3
}, void 0);
/** Opens the item above the open one, without closing the card. Dimmed when there is none. */
function GlassAccordionPrevious({ children, onClick, ...rest }) {
	const steps = (0, import_react.useContext)(StepsContext);
	const to = steps?.next(-1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
		"aria-label": "Previous",
		shown: !!steps?.open,
		disabled: !to,
		onClick: (event, details) => (steps?.step(-1), onClick?.(event, details)),
		...rest,
		children: children ?? icon("m18 15-6-6-6 6")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 858,
		columnNumber: 5
	}, this);
}
/** Opens the item below the open one, without closing the card. Dimmed when there is none. */
function GlassAccordionNext({ children, onClick, ...rest }) {
	const steps = (0, import_react.useContext)(StepsContext);
	const to = steps?.next(1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
		"aria-label": "Next",
		shown: !!steps?.open,
		disabled: !to,
		onClick: (event, details) => (steps?.step(1), onClick?.(event, details)),
		...rest,
		children: children ?? icon("m6 9 6 6 6-6")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 869,
		columnNumber: 5
	}, this);
}
/** Closes the open card, and focus returns to its pill. */
function GlassAccordionClose({ children, onClick, ...rest }) {
	const steps = (0, import_react.useContext)(StepsContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
		"aria-label": "Close",
		shown: !!steps?.open,
		onClick: (event, details) => {
			event.currentTarget.focus({ preventScroll: true });
			steps?.close();
			onClick?.(event, details);
		},
		...rest,
		children: children ?? icon("M18 6 6 18M6 6l12 12")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 879,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassAccordionList as a, GlassAccordionTrigger as c, GlassAccordionItem as i, GlassAccordionClose as n, GlassAccordionNext as o, GlassAccordionContent as r, GlassAccordionPrevious as s, GlassAccordion as t };
