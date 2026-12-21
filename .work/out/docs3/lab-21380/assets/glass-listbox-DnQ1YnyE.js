import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { U as createController, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { T as keepsValueOnReset, c as dispatchChange, p as isDisabled, u as formInternals } from "./form-BsPiX7lj.js";
import { n as idPart } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange, u as sourceOf } from "./input-source-DasRPhVJ.js";
import { c as stepFor, i as orientationOf } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { n as isTypeaheadKey } from "./typeahead-Beddo79X.js";
import { A as highlightable, C as warnIfUnnamed, D as createListboxEngine, E as pagedElsewhere, F as revealInList, P as itemKey, S as valueInputPart, _ as positionAttrs, c as groupLabelPart, f as itemIndicatorPart, i as bindFormRoot, k as highlightFromCode, l as groupLabelledBy, m as noItems, s as formAttrs, t as holdFocus, u as hiddenInputPart, v as registerItem } from "./press-keeps-focus-CBA-sbIF.js";
import { n as FormInputs, r as createValueSelection, t as ListItems } from "./list-items-BOtB_vZ7.js";
import { n as itemIconPart, r as optionIcon, t as createItemIcons } from "./item-icon-C6Ec0KXT.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { R as ROW_CORNERS, St as placed, U as SPRING, d as FOCUS_INSIDE, f as FRAMED, g as Glyph, h as GROUP_LABEL, p as FROST_STUCK, w as LIST_ROWS } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as createClaim } from "./roving-focus-CLWauBOg.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/selection/listbox-range.js
function keysBetween(order, from, to) {
	const start = order.indexOf(from);
	const end = order.indexOf(to);
	if (start === -1 || end === -1) return [];
	return order.slice(Math.min(start, end), Math.max(start, end) + 1);
}
function rangeSelection(order, anchor, to, { additive, selectable }) {
	const range = keysBetween(order, anchor.key, to).filter(selectable);
	const base = additive ? anchor.base : [];
	const kept = new Set(base);
	return [...base, ...range.filter((key) => !kept.has(key))];
}
function toggledKeys(selected, key) {
	return selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key];
}
function allToggled(selected, selectable) {
	const current = new Set(selected);
	if (selectable.length && selectable.every((key) => current.has(key))) {
		const removed = new Set(selectable);
		return selected.filter((key) => !removed.has(key));
	}
	return [...selected, ...selectable.filter((key) => !current.has(key))];
}
function isSameKeys(a, b) {
	return a.length === b.length && a.every((key, index) => key === b[index]);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/selection/selection-model.js
function createKeySelection(config) {
	const { keys, set, order, selectable } = config;
	let anchor = null;
	return {
		toggle(key, why) {
			if (!selectable(key)) return;
			const next = toggledKeys(keys(), key);
			if (set(next, why)) anchor = {
				key,
				base: next
			};
		},
		replace(key, why) {
			if (!selectable(key)) return;
			if (!isSameKeys(keys(), [key]) && !set([key], why)) return;
			anchor = {
				key,
				base: [key]
			};
		},
		extend(to, { from, additive }, why) {
			const list = order();
			if (!anchor || !list.includes(anchor.key)) anchor = {
				key: from ?? to,
				base: keys()
			};
			const next = rangeSelection(list, anchor, to, {
				additive,
				selectable
			});
			if (!isSameKeys(next, keys())) set(next, why);
		},
		toggleAll(why) {
			const next = allToggled(keys(), order().filter(selectable));
			if (!isSameKeys(next, keys())) set(next, why);
		},
		anchor: () => anchor?.key ?? null,
		setAnchor(key) {
			anchor = key === null ? null : {
				key,
				base: [...keys()]
			};
		},
		resetAnchor() {
			anchor = null;
		}
	};
}
function sameMembers(a, b) {
	const members = new Set(b);
	return a.length === b.length && a.every((key) => members.has(key));
}
function createSelection(context, options) {
	const { store } = context;
	const keys = () => store.get()[options.key] ?? [];
	const multiple = () => options.multiple?.() ?? false;
	const selectable = (key) => options.selectable?.(key) ?? true;
	let requested = null;
	const model = createKeySelection({
		keys,
		order: options.order,
		selectable,
		set(next, why) {
			requested = next;
			const done = options.set(next, why);
			if (!done) requested = null;
			return done;
		}
	});
	let previous = keys();
	context.onDestroy(store.subscribe(() => {
		const current = keys();
		if (current === previous) return;
		const kept = sameMembers(current, previous);
		previous = current;
		if (kept) return;
		const own = requested !== null && sameMembers(requested, current);
		requested = null;
		if (!own || !current.length) model.resetAnchor();
	}));
	return {
		/** Whether an item is selected. */
		isSelected: (key) => keys().includes(key),
		/** Selects only this item, and starts the next range there. */
		choose: (key, why) => model.replace(key, why),
		/** Adds or removes one item, and starts the next range there. In single mode, selects it or clears it. */
		toggle(key, why) {
			if (multiple()) return model.toggle(key, why);
			if (!selectable(key)) return;
			if (isSameKeys(keys(), [key])) model.toggle(key, why);
			else model.replace(key, why);
		},
		/**
		* Selects the range from the anchor to `key`, keeping what was selected
		* when the anchor was set. Without an anchor, the range starts at `from`,
		* like the item focus was on. `additive: false` drops what was selected
		* before. In single mode, chooses `key`.
		*/
		extend(key, why) {
			if (!multiple()) return model.replace(key, why);
			model.extend(key, {
				from: why.from ?? null,
				additive: why.additive ?? true
			}, why);
		},
		/** Selects every selectable item in `order`, or none once they all are, like Ctrl+A. Only in multiple mode. */
		toggleAll(why) {
			if (multiple()) model.toggleAll(why);
		},
		/** The key ranges start from, or `null`. */
		anchor: model.anchor,
		/**
		* Starts the next range at `key` without changing the selection, like when
		* arrow keys move focus but don't select. The range keeps what's selected now. `null` clears it.
		*/
		setAnchor: model.setAnchor
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/listbox/listbox-root-parts.js
function rootState(state, api) {
	return {
		multiple: state.multiple,
		orientation: state.orientation,
		disabled: isDisabled(state),
		readOnly: state.readOnly,
		required: state.required,
		items: api.internal.listbox.visibleData()?.list ?? noItems
	};
}
function valueOfItem(key, props, api) {
	const { listbox } = api.internal;
	return listbox.dataItems() ? listbox.valueOf(key) ?? props.value : props.value;
}
function itemState(state, key, props, api) {
	return {
		highlighted: state.highlighted === key,
		selected: api.internal.selection.isSelected(key, valueOfItem(key, props, api)),
		disabled: !!props.disabled || isDisabled(state)
	};
}
function isStop(state, key, props, api) {
	if (state.stop !== null) return state.stop === key;
	const eligible = api.internal.selection.keys().length ? api.internal.selection.isSelected(key, valueOfItem(key, props, api)) : !props.disabled;
	return api.internal.claim(key, eligible);
}
var listboxSlots = (slot) => ({
	root: slot({
		role: "listbox",
		keys: (state) => [
			...state.orientation === "horizontal" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"],
			"Home",
			"End",
			"PageUp",
			"PageDown",
			"Enter",
			" ",
			"typeahead",
			...state.multiple ? ["mod+a"] : []
		],
		state: (state, { api }) => rootState(state, api),
		attrs: (state, { id }) => {
			const disabled = isDisabled(state);
			return {
				id: `${id}-listbox`,
				tabindex: state.virtualFocus && !disabled ? "0" : "-1",
				"aria-multiselectable": state.multiple ? "true" : void 0,
				"aria-orientation": state.orientation,
				"aria-disabled": disabled ? "true" : void 0,
				"aria-readonly": state.readOnly ? "true" : void 0,
				"aria-required": state.required ? "true" : void 0,
				"data-orientation": state.orientation,
				...formAttrs(state)
			};
		},
		live: live((state, { id }) => ({ "aria-activedescendant": state.virtualFocus && state.highlighted !== null ? `${id}-option-${idPart(state.highlighted)}` : void 0 })),
		on: {
			keydown: (event, { api, el }) => el && api.internal.onKeyDown(event, el),
			focusin(event, { api, el }) {
				if (event.target === el) api.internal.focusStop();
			},
			focusout(event, { api, el }) {
				if (!el?.contains(event.relatedTarget)) api.internal.blurred(event);
			}
		},
		bind(el, context) {
			const { id } = context;
			const unbind = bindFormRoot(el, context, { focusOnSelfClick: false });
			warnIfUnnamed(el, "The listbox has no accessible name. Add a Field label, an aria-label or aria-labelledby.", {
				component: "listbox",
				id
			});
			return unbind;
		}
	}),
	item: slot({
		role: "option",
		focus: (state) => state.virtualFocus ? "active-descendant" : "roving",
		props: {
			value: "key",
			label: "string",
			disabled: "boolean",
			index: "number",
			group: {
				kind: "string",
				from: "group.id"
			}
		},
		selects: selects({
			highlighted: ({ key }) => [key],
			stop: ({ key }) => [key, null]
		}),
		state: (state, { key, props, api }) => itemState(state, key, props, api),
		attrs: (state, { id, key, props, api }) => {
			const { selected, disabled } = itemState(state, key, props, api);
			return {
				id: `${id}-option-${idPart(key)}`,
				tabindex: state.virtualFocus ? "-1" : isDisabled(state) ? void 0 : isStop(state, key, props, api) ? "0" : "-1",
				"aria-selected": String(selected),
				"aria-disabled": disabled ? "true" : void 0,
				...positionAttrs(props.index, api.internal.listbox),
				"data-selected": selected ? "" : void 0,
				"data-disabled": disabled ? "" : void 0
			};
		},
		live: live((state, { key }) => ({ "data-highlighted": state.highlighted === key ? "" : void 0 })),
		on: {
			focusin: (event, { api, key }) => api.internal.focused(key),
			pointermove(event, { api, key, store }) {
				const { virtualFocus, highlighted } = store.get();
				if (virtualFocus && event.pointerType !== "touch" && highlighted !== null && highlighted !== key) api.internal.highlightVirtually(key, event);
			},
			pointerdown: (event, context) => context.store.get().virtualFocus && holdFocus(event, context),
			mousedown(event, context) {
				const { shiftKey } = event;
				const { multiple, virtualFocus } = context.store.get();
				if (virtualFocus) holdFocus(event, context);
				else if (shiftKey && multiple) event.preventDefault();
			}
		},
		press({ api, key, store }, event) {
			if (store.get().virtualFocus) {
				api.internal.focusStop();
				api.internal.highlightVirtually(key, event);
			}
			api.internal.press(key, event);
		},
		bind: (el, context) => registerItem(el, context)
	}),
	"item-indicator": slot(itemIndicatorPart()),
	"item-icon": slot(itemIconPart({
		component: "listbox",
		...optionIcon
	})),
	group: slot({
		role: "group",
		props: { id: "id" },
		attrs: (state, { id, key }) => ({ "aria-labelledby": groupLabelledBy(state, id, key) })
	}),
	"group-label": slot(groupLabelPart()),
	separator: slot({
		role: "none",
		attrs: () => ({ "aria-hidden": "true" })
	}),
	"form-input": slot(hiddenInputPart("form-input")),
	"value-input": slot(valueInputPart())
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/listbox/listbox-root-keyboard.js
var withModifier = (event) => event.ctrlKey || event.metaKey;
function createListboxKeyboard({ store, listbox, choose, toggle, replace, extend, toggleAll, anchorKey }) {
	function navigate(event, step, current) {
		const state = store.get();
		const extending = event.shiftKey && state.multiple;
		const next = extending ? listbox.stepKey(step, { loop: false }) : listbox.stepKey(step);
		if (next === void 0) return;
		event.preventDefault();
		if (next !== current) listbox.highlight(next, { event });
		const why = {
			reason: "list-navigation",
			event
		};
		if (extending) return extend(next, {
			from: current,
			additive: additive(event)
		}, why);
		if (state.activation !== "automatic" || withModifier(event)) return;
		if (state.multiple) replace(next, why);
		else choose(next, why);
	}
	const additive = (event) => store.get().activation === "manual" || withModifier(event);
	function activate(event, current) {
		if (current === null) return;
		event.preventDefault();
		const el = listbox.element(current);
		if (event.key === "Enter" && el?.matches("a[href]")) return el.click();
		const state = store.get();
		const why = {
			reason: "item-press",
			event
		};
		if (!state.multiple) return choose(current, why);
		if (event.shiftKey) return extend(current, {
			from: anchorKey(),
			additive: additive(event)
		}, why);
		if (state.activation === "manual" || withModifier(event)) return toggle(current, why);
		replace(current, why);
	}
	function typed(event, current) {
		const found = listbox.search(event.key, current);
		if (!found) return false;
		event.preventDefault();
		listbox.highlight(found.key, { event });
		const state = store.get();
		if (state.activation !== "automatic") return true;
		const why = {
			reason: "list-navigation",
			event
		};
		if (state.multiple) replace(found.key, why);
		else choose(found.key, why);
		return true;
	}
	function onKeyDown(event, root) {
		if (event.target.closest("[role=\"listbox\"]") !== root) return;
		const state = store.get();
		if (isDisabled(state) || event.altKey) return;
		const current = state.highlighted ?? state.stop;
		if (withModifier(event) && event.key.toLowerCase() === "a" && !event.shiftKey) {
			if (!state.multiple) return;
			event.preventDefault();
			return toggleAll({
				reason: "list-navigation",
				event
			});
		}
		const step = stepFor(event.key, state.orientation, isRTL(root));
		if (step !== void 0) return navigate(event, step, current);
		const page = event.key === "PageDown" ? 10 : event.key === "PageUp" ? -10 : 0;
		if (page && !pagedElsewhere.has(root)) return navigate(event, page, current);
		if (event.key === " " && listbox.typing()) {
			if (typed(event, current)) return;
			listbox.resetTyping();
		}
		if (event.key === " " || event.key === "Enter") return activate(event, current);
		if (isTypeaheadKey(event) && !withModifier(event)) typed(event, current);
	}
	function press(key, event) {
		const state = store.get();
		if (isDisabled(state)) return;
		const el = listbox.element(key);
		if (el && !state.virtualFocus && el.ownerDocument.activeElement !== el) el.focus({ preventScroll: true });
		const why = {
			reason: "item-press",
			event
		};
		if (!state.multiple) return choose(key, why);
		const pointer = event;
		const source = event ? sourceOf(event) : "touch";
		const modifiers = !!pointer && source !== "touch" && source !== "virtual";
		if (modifiers && pointer.shiftKey) return extend(key, {
			from: null,
			additive: additive(pointer)
		}, why);
		if (state.activation === "manual" || !modifiers || withModifier(pointer)) return toggle(key, why);
		replace(key, why);
	}
	return {
		onKeyDown,
		press
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/listbox/listbox-root-api.js
function initialListboxStore(options) {
	const empty = () => options.multiple ? [] : null;
	return {
		value: options.value !== void 0 ? options.value : options.defaultValue ?? empty(),
		initial: options.defaultValue ?? empty(),
		highlighted: null,
		stop: null,
		labels: 0,
		icons: 0,
		formDisabled: false,
		groupLabels: [],
		...syncListboxStore(options)
	};
}
function syncListboxStore(options) {
	return {
		multiple: !!options.multiple,
		activation: options.activation ?? (options.multiple ? "manual" : "automatic"),
		deselectable: !!options.deselectable,
		orientation: orientationOf(options.orientation, "vertical"),
		keepInView: options.keepInView ?? true,
		virtualFocus: !!options.virtualFocus,
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form,
		items: options.items,
		...options.defaultValue === void 0 ? {} : { initial: options.defaultValue },
		...options.value === void 0 ? {} : { value: options.value }
	};
}
var noFiltering = {
	data: (data) => data,
	matches: () => true
};
function listboxApiBody(context) {
	const { id, store, options, element } = context;
	const change = createChange(context);
	const toKey = (value) => itemKey(value, options().itemToValue);
	const rootElement = () => element("root");
	let focusInside = false;
	let remembered = null;
	let requested = null;
	let checkQueued = false;
	let revealed = false;
	const listbox = createListboxEngine({
		store,
		focus: () => store.get().virtualFocus ? "virtual" : "real",
		items: () => store.get().items,
		toKey,
		filter: () => void 0,
		query: () => "",
		loop: () => options().loop ?? true,
		skipDisabled: true,
		active: () => focusInside,
		container: rootElement,
		keepInView: () => store.get().keepInView,
		onHighlight: (key, index, event) => options().onHighlight?.(key === null ? null : listbox.valueOf(key) ?? null, {
			index,
			event
		}),
		onRegister: () => queueCheck()
	}, noFiltering);
	const selection = createValueSelection({
		store,
		options,
		listbox,
		toKey,
		onDestroy: context.onDestroy
	});
	const icons = createItemIcons(store);
	const order = () => listbox.entries().map((entry) => entry.key);
	const selectable = (key) => {
		const entry = listbox.find(key);
		return !!entry && !listbox.disabled(entry);
	};
	function stopKey() {
		const list = listbox.entries();
		if (remembered !== null && list.some((entry) => entry.key === remembered)) return remembered;
		const active = remembered === null ? null : rootElement()?.ownerDocument.activeElement;
		const held = active && list.find((entry) => element("item", entry.key) === active);
		if (held) {
			if (store.get().highlighted === remembered) store.set({ highlighted: held.key });
			return remembered = held.key;
		}
		const enabled = list.filter((entry) => !entry.disabled);
		return (enabled.find((entry) => selection.isSelected(entry.key, entry.value)) ?? enabled[0] ?? list[0])?.key ?? null;
	}
	function check() {
		checkQueued = false;
		const stop = stopKey();
		if (stop !== store.get().stop) store.set({ stop });
		if (!revealed) revealed = revealSelected(stop);
	}
	function revealSelected(key) {
		const el = key === null ? void 0 : listbox.element(key);
		const root = rootElement();
		if (!el?.isConnected || !root) return false;
		if (selection.keys().length && store.get().keepInView) revealInList(el, root);
		return true;
	}
	function queueCheck() {
		if (checkQueued) return;
		checkQueued = true;
		queueMicrotask(check);
	}
	const formElement = () => {
		const root = rootElement();
		return formInternals(root) ? root : element("form-input");
	};
	function setValue(value, { reason, event }) {
		const state = store.get();
		if (reason !== "reset" && (isDisabled(state) || state.readOnly)) return false;
		selection.stopRestoring();
		const done = change("value", value, {
			reason,
			event
		});
		if (done && reason !== "reset" && reason !== "restore") dispatchChange(formElement());
		return done;
	}
	function setKeys(keys, why) {
		const current = new Map(selection.keys().map((key, index) => [key, selection.values()[index]]));
		const value = keys.map((key) => current.has(key) ? current.get(key) : listbox.valueOf(key));
		requested = keys;
		const done = setValue(value, why);
		if (!done) requested = null;
		return done;
	}
	function choose(key, why) {
		const entry = listbox.find(key);
		if (!entry || listbox.disabled(entry)) return;
		if (selection.isSelected(key, entry.value)) {
			if (store.get().deselectable && why.reason === "item-press") setValue(null, why);
			return;
		}
		setValue(entry.value, why);
	}
	const keySelection = createKeySelection({
		keys: selection.keys,
		set: setKeys,
		order,
		selectable
	});
	const { toggle, replace, extend } = keySelection;
	function toggleAll(why) {
		if (store.get().multiple) keySelection.toggleAll(why);
	}
	function focused(key) {
		focusInside = true;
		remembered = key;
		store.set({
			highlighted: key,
			stop: key
		});
	}
	function focusStop() {
		focusInside = true;
		const { stop, virtualFocus, highlighted } = store.get();
		const key = stop ?? stopKey();
		if (virtualFocus) {
			const root = rootElement();
			if (root && root.ownerDocument.activeElement !== root) root.focus({ preventScroll: true });
			if (key !== null && highlighted === null) focused(key);
			return;
		}
		const el = key === null ? void 0 : listbox.element(key);
		if (el?.isConnected) el.focus({ preventScroll: true });
	}
	function highlightVirtually(key, event) {
		const entry = listbox.find(key);
		if (entry && !listbox.disabled(entry)) {
			focusInside = true;
			listbox.highlight(key, { event });
		}
	}
	store.subscribe(() => {
		const { virtualFocus, highlighted, stop } = store.get();
		if (!virtualFocus || highlighted === null || highlighted === remembered) return;
		remembered = highlighted;
		if (stop !== highlighted) store.set({ stop: highlighted });
	});
	function blurred(event) {
		const target = event.target;
		const settle = () => {
			if (!target.isConnected) return;
			if (rootElement()?.contains(target.ownerDocument?.activeElement ?? null)) return;
			focusInside = false;
			store.set({ highlighted: null });
		};
		queueMicrotask(() => queueMicrotask(settle));
	}
	const keyboard = createListboxKeyboard({
		store,
		listbox,
		choose,
		toggle,
		replace,
		extend,
		toggleAll,
		anchorKey: keySelection.anchor
	});
	let previousValue = store.get().value;
	store.subscribe(() => {
		const { value } = store.get();
		if (value === previousValue) return;
		previousValue = value;
		const keys = selection.keys();
		const own = requested !== null && isSameKeys(requested, keys);
		requested = null;
		if (!own || !keys.length) keySelection.resetAnchor();
		if (!own && !focusInside) remembered = null;
		queueCheck();
	});
	const api = {
		id,
		getValue: () => store.get().value,
		setValue: (value, { reason = "imperative", event } = {}) => setValue(value, {
			reason,
			event
		}),
		clear: ({ reason = "imperative", event } = {}) => setValue(selection.empty(), {
			reason,
			event
		}),
		selectAll({ reason = "imperative", event } = {}) {
			if (!store.get().multiple) return false;
			const missing = order().filter((key) => selectable(key) && !selection.isSelected(key));
			return missing.length > 0 && setKeys([...selection.keys(), ...missing], {
				reason,
				event
			});
		},
		getHighlighted() {
			const { highlighted } = store.get();
			return highlighted === null ? null : listbox.valueOf(highlighted) ?? null;
		},
		highlight(value) {
			const key = value === null ? null : toKey(value);
			const root = rootElement();
			if (root?.contains(root.ownerDocument.activeElement)) return highlightFromCode(listbox, key, store.get().highlighted);
			const entry = key === null ? void 0 : highlightable(listbox, key);
			if (!entry) return false;
			remembered = entry.key;
			store.set({ stop: entry.key });
			return true;
		},
		focus: focusStop,
		internal: {
			options,
			listbox,
			selection,
			icons,
			keyOf: toKey,
			claim: createClaim(),
			focused,
			focusStop,
			highlightVirtually,
			blurred,
			onKeyDown: keyboard.onKeyDown,
			press: keyboard.press,
			controlElement: rootElement,
			formElement,
			serialized: selection.keys,
			itemProps: (key) => context.props("item", key),
			adoptValue: (value) => store.set({ value }),
			reset() {
				if (keepsValueOnReset(options().value, options().defaultValue)) return;
				setValue(store.get().initial, { reason: "reset" });
			},
			restore(saved) {
				selection.restore(saved, (value) => change("value", value, { reason: "restore" }));
			},
			setFormDisabled(formDisabled) {
				store.set({ formDisabled });
			},
			autofill(text) {
				const lower = text.toLowerCase();
				const entry = listbox.entries().find((entry2) => entry2.key.toLowerCase() === lower || entry2.label.toLowerCase() === lower);
				if (entry && !store.get().multiple) setValue(entry.value, { reason: "item-press" });
			}
		}
	};
	if (store.get().items) check();
	return api;
}
var listboxApi = listboxApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/listbox/listbox-root.js
function createListboxController() {
	return createController();
}
var listbox = /* @__PURE__ */ definePrimitive({
	name: "listbox",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		multiple: "boolean",
		activation: "string",
		deselectable: "boolean",
		orientation: "string",
		loop: "boolean",
		virtualFocus: "boolean",
		keepInView: "boolean",
		items: "value",
		itemToValue: "value",
		isItemEqualToValue: "value",
		onHighlight: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		controller: "value"
	},
	state: initialListboxStore,
	live: ["highlighted"],
	sync: syncListboxStore,
	api: listboxApi,
	slots: (slot) => listboxSlots(slot),
	agent: {
		actions: [
			"setValue",
			"clear",
			"selectAll"
		],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/listbox.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(listbox, {
	item: "div",
	"item-indicator": "span",
	"item-icon": "span",
	group: "div",
	"group-label": "div",
	separator: "div"
});
function useListbox() {
	return useHandle(listbox);
}
function Listbox({ value, defaultValue, onValueChange, multiple, activation, deselectable, orientation, loop, virtualFocus, keepInView, items, itemToValue, isItemEqualToValue, onHighlight, disabled, readOnly, required, name, form, controller, debug, render, children, ...props }) {
	const field = useFieldControl(props);
	const listbox$1 = usePrimitive(listbox, {
		value,
		defaultValue,
		onValueChange,
		multiple,
		activation,
		deselectable,
		orientation,
		loop,
		virtualFocus,
		keepInView,
		items,
		itemToValue,
		isItemEqualToValue,
		onHighlight,
		readOnly,
		required,
		form,
		controller,
		debug,
		name: name ?? field?.name,
		disabled: disabled || field?.disabled
	});
	const content = (state) => typeof children === "function" ? children(state) : children ?? (items && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListboxItems, { items: state.items }));
	const root = {
		...props,
		children: content,
		render: controlRender(field, "div", render)
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [usePart(listbox$1, "root", {}, root), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormInputs, { handle: listbox$1 })] });
}
var ListboxItem = parts.Item;
parts.ItemIndicator;
parts.ItemIcon;
var ListboxGroup = parts.Group;
var ListboxGroupLabel = parts.GroupLabel;
var ListboxSeparator = parts.Separator;
function ListboxItems({ items }) {
	const listbox = useListbox();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItems, {
		items,
		parts: listParts,
		keyOf: listbox.api.internal.keyOf
	});
}
var listParts = {
	Item: ListboxItem,
	Group: ListboxGroup,
	GroupLabel: ListboxGroupLabel,
	Separator: ListboxSeparator
};
//#endregion
//#region src/components/liquid-glass/glass-listbox.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-listbox.tsx";
/** The room beside a group's name: its rows'. */
var NAME = {
	sm: "px-3!",
	md: "",
	lg: "px-4!"
};
/** A group's name while rows go by under it: a hairline at its foot, and a frost from edge to edge of the list, under its words. */
var STUCK_LINE = "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current/15 after:opacity-0 after:transition-opacity after:duration-150 data-stuck:after:opacity-100";
var STUCK_GROUND = `absolute -inset-4 opacity-0 transition-opacity duration-150 in-data-stuck:opacity-100 ${FROST_STUCK}`;
/**
* A chosen row paints itself where there are several, and those next to each other are one shape. One
* alone is painted by the highlight that slides (`data-slides` on the list), and before the script runs by itself.
*/
var CHOSEN = "data-[selected]:font-semibold data-[selected]:bg-current/10 in-data-slides:data-[selected]:bg-transparent data-[selected]:has-[+[data-selected]]:rounded-b-none [[data-selected]+&[data-selected]]:rounded-t-none forced-colors:data-[selected]:not-in-data-slides:outline-2 forced-colors:data-[selected]:not-in-data-slides:outline-solid forced-colors:data-[selected]:not-in-data-slides:-outline-offset-2 forced-colors:data-[selected]:not-in-data-slides:outline-[Highlight]";
/** The spring's own steps, and how far past its place the highlight may go (px): over a long way a share of the way would be rows. */
var STEPS = SPRING.slice(7, -1).split(",").map(Number);
var PAST = 4;
var PEAK = Math.max(...STEPS) - 1;
/** The kit's spring for a highlight that goes `far` (px), as a CSS timing function over 0.6 s: every list's and every row of cells'. */
var glide = (far) => {
	const most = Math.min(1, PAST / Math.max(Math.abs(far) * PEAK, .001));
	return `linear(${STEPS.map((s) => (s > 1 ? 1 + (s - 1) * most : s).toFixed(3)).join()})`;
};
/** A mark that every row has of its own (Sidebar, Tree View, Item) comes from where the last one's was. Chosen again while `last` is on its way, it hurries after the choice. Ask `still()` first. */
function slideMark(mark, from, last) {
	const far = from.getBoundingClientRect().top - mark.getBoundingClientRect().top;
	const late = last?.playState === "running";
	last?.cancel();
	return mark.animate([{ translate: `0 ${far}px` }, { translate: "0 0" }], late ? {
		duration: 150,
		easing: "cubic-bezier(0.23,1,0.32,1)"
	} : {
		duration: 600,
		easing: glide(far)
	});
}
/** The highlight under the one chosen row: it slides when another is chosen, and is simply there when the list itself changes. */
function useHighlight(list, highlight) {
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		const mark = highlight.current;
		if (!el || !mark) return;
		let on = null;
		let y = 0;
		let height = 0;
		const size = new ResizeObserver(() => {
			if (on && (on.offsetTop !== y || on.offsetHeight !== height)) place(false);
		});
		size.observe(el);
		const place = (slides) => {
			const chosen = el.querySelectorAll("[role=option][data-selected]");
			const row = chosen.length === 1 ? chosen[0] : null;
			el.toggleAttribute("data-slides", !!row);
			if (row) {
				const far = Math.abs(row.offsetTop - y);
				const goes = slides && !!on && on !== row && far > 0;
				const late = goes && mark.getAnimations().length > 0;
				if (goes || !slides || !on) mark.style.transition = !goes ? "none" : late ? "translate .15s cubic-bezier(0.23,1,0.32,1)" : `translate .6s ${glide(far)}`;
				y = row.offsetTop;
				height = row.offsetHeight;
				Object.assign(mark.style, {
					translate: `0 ${y}px`,
					height: `${height}px`
				});
			}
			if (row === on) return;
			if (on) size.unobserve(on);
			if (row) size.observe(row);
			on = row;
		};
		place(false);
		const watch = new MutationObserver((changes) => place(changes.every((change) => change.type === "attributes")));
		watch.observe(el, {
			subtree: true,
			childList: true,
			attributeFilter: ["data-selected"]
		});
		return () => {
			watch.disconnect();
			size.disconnect();
		};
	}, [list, highlight]);
}
/** Marks the names of the groups that stand at the top while their rows go by under them. */
function useStuck(list, groups) {
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (!el || !groups) return;
		const look = () => {
			for (const name of el.querySelectorAll("[data-listbox-name]")) name.toggleAttribute("data-stuck", name.parentElement.offsetTop < el.scrollTop);
		};
		look();
		el.addEventListener("scroll", look, { passive: true });
		return () => el.removeEventListener("scroll", look);
	}, [list, groups]);
}
/** The focused option is taken away: the one that comes into its place has the focus, or the one before it. (UI SDK would begin again at the first.) */
function useHandOn(list, options) {
	const shown = (0, import_react.useRef)(options);
	const had = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (!el) return;
		const come = ({ target }) => {
			const row = target.closest("[role=option]");
			had.current = row && {
				el: row,
				at: [...el.querySelectorAll("[role=option]")].indexOf(row)
			};
		};
		const go = () => queueMicrotask(() => {
			if (had.current?.el.isConnected && !el.contains(document.activeElement)) had.current = null;
		});
		el.addEventListener("focusin", come);
		el.addEventListener("focusout", go);
		return () => {
			el.removeEventListener("focusin", come);
			el.removeEventListener("focusout", go);
		};
	}, [list]);
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		const before = shown.current;
		shown.current = options;
		if (!el || !had.current) return;
		const rows = el.querySelectorAll("[role=option]");
		if (had.current.el.isConnected) {
			had.current.at = [...rows].indexOf(had.current.el);
			return;
		}
		const { at } = had.current;
		had.current = null;
		if (document.activeElement !== document.body) return;
		for (const { value } of [...before.slice(at), ...before.slice(0, at).reverse()]) {
			const now = options.findIndex((o) => o.value === value && !o.disabled);
			if (now >= 0) return rows[now]?.focus({ preventScroll: true });
		}
	}, [list, options]);
}
function GlassListbox({ options, multiple, activation = "automatic", size = "md", variant = "plain", marks = "fill", empty = "Nothing here", className = "", ...rest }) {
	const list = (0, import_react.useRef)(null);
	const highlight = (0, import_react.useRef)(null);
	useHighlight(list, highlight);
	useStuck(list, options.some((o) => o.group));
	useHandOn(list, options);
	const s = LIST_ROWS[size];
	const checks = marks === "check";
	const row = (o) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListboxItem, {
		value: o.value,
		label: o.label,
		disabled: o.disabled,
		"data-glass-item": "",
		className: `relative flex cursor-pointer in-aria-readonly:cursor-default! in-aria-readonly:not-data-[selected]:hover:bg-transparent! items-center font-medium whitespace-nowrap select-none transition-[background-color] duration-150 ${checks ? "not-data-[disabled]:hover:bg-current/10" : "not-data-[disabled]:not-data-[selected]:hover:bg-current/10"} data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 [&_svg]:shrink-0 ${ROW_CORNERS} ${s.row} ${o.description ? s.two : s.one} ${FOCUS_INSIDE} ${checks ? "group/option data-[selected]:font-semibold" : CHOSEN}`,
		children: [
			o.icon,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block truncate",
					children: o.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 242,
					columnNumber: 9
				}, this), o.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `block truncate font-normal opacity-70 ${s.second}`,
					children: o.description
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 243,
					columnNumber: 27
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 241,
				columnNumber: 7
			}, this),
			o.trailing !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `ms-auto flex shrink-0 items-center ps-2 font-normal tabular-nums opacity-70 ${s.second}`,
				children: o.trailing
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 245,
				columnNumber: 36
			}, this),
			checks && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "check",
				className: `${o.trailing === void 0 ? "ms-auto" : ""} opacity-0 transition-opacity duration-150 group-data-[selected]/option:opacity-100`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 246,
				columnNumber: 18
			}, this)
		]
	}, o.value, true, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 5
	}, this);
	const runs = [];
	for (const o of options) {
		const last = runs.at(-1);
		if (last && last.group === o.group) last.options.push(o);
		else runs.push({
			group: o.group,
			options: [o]
		});
	}
	const rows = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Listbox, {
		ref: list,
		multiple,
		activation,
		...rest,
		className: `relative min-h-0 overflow-y-auto rounded-[inherit] border border-transparent outline-none ${NO_BARS} ${options.length ? "flex-1 p-[5px]" : ""} ${runs.some((run) => run.group) ? "scroll-pt-8" : "scroll-pt-1.5"} scroll-pb-1.5`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: highlight,
			hidden: checks,
			"aria-hidden": true,
			className: `pointer-events-none absolute inset-x-[5px] top-0 hidden bg-current/10 motion-reduce:transition-none! in-data-slides:block ${FRAMED} ${ROW_CORNERS}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 266,
			columnNumber: 7
		}, this), runs.map((run) => run.group ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListboxGroup, {
			className: "not-first-of-type:mt-1",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListboxGroupLabel, {
				"data-listbox-name": "",
				className: `sticky -top-[5px] z-1 -mx-[5px] px-[5px] ${STUCK_LINE}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "pointer-events-none absolute inset-0 -z-1 overflow-clip",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: STUCK_GROUND }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 272,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 271,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `block ${GROUP_LABEL} opacity-70! ${NAME[size]}`,
					children: run.group
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 270,
				columnNumber: 13
			}, this), run.options.map(row)]
		}, `${run.group} ${run.options[0].value}`, true, {
			fileName: _jsxFileName,
			lineNumber: 269,
			columnNumber: 11
		}, this) : run.options.map(row))]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 258,
		columnNumber: 5
	}, this);
	const nothing = !options.length && (typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
		size: "sm",
		title: empty,
		className: "m-auto"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 284,
		columnNumber: 67
	}, this) : empty);
	const width = placed(className);
	if (variant === "glass") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...SURFACE_CARD,
		className: `flex min-w-0 flex-col ${width} ${/(^|\s)!?rounded-/.test(className) ? "" : "rounded-[20px]"} ${className}`,
		children: [
			rows,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 290,
				columnNumber: 9
			}, this),
			nothing
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 288,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: `flex min-w-0 flex-col ${width} ${className}`,
		children: [
			rows,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 298,
				columnNumber: 7
			}, this),
			nothing
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 296,
		columnNumber: 5
	}, this);
}
//#endregion
export { ListboxItem as a, Listbox as i, glide as n, createListboxController as o, slideMark as r, createSelection as s, GlassListbox as t };
