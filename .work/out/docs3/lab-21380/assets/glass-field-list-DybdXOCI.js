import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { v as glassHostOf } from "./engine-BkCMjP0V.js";
import { I as afterBind, L as createDetails, U as createController, V as deriveFromOptions, f as usePart, l as useAround, m as require_jsx_runtime, n as createParts, p as usePrimitive, t as HandleScope, u as useHandle, x as watchers, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on, t as isComposing } from "./events-CO15QhpM.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { T as keepsValueOnReset, b as takeTypedText, c as dispatchChange, p as isDisabled, u as formInternals } from "./form-BsPiX7lj.js";
import { n as idPart, r as openAttrs, t as checkedAttrs } from "./attrs-0kpTBztJ.js";
import { n as direct, r as live } from "./live-DZF8lU4H.js";
import { f as trackModality, l as restoreFocus, n as createChange, s as modalityOf, t as changeSource } from "./input-source-DasRPhVJ.js";
import { n as log } from "./change-DaOVyaQy.js";
import { t as useAsyncOptions } from "./async-options-D4sPrNmS.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { l as isApple } from "./platform-CvsGJywT.js";
import { n as localeOf, t as bindPageLocale } from "./locale-yyy-qnH_.js";
import { a as textOf, i as normalize } from "./typeahead-Beddo79X.js";
import { C as warnIfUnnamed, O as flattenData, P as itemKey, S as valueInputPart, T as listStep, _ as positionAttrs, a as bindItem, c as groupLabelPart, d as isLocked, f as itemIndicatorPart, g as optionSeparatorPart, h as optionGroupPart, j as highlightedValue, k as highlightFromCode, m as noItems, n as pressKeepsFocus, o as emptyPart, p as listStepKeys, r as arrowPart, s as formAttrs, u as hiddenInputPart, w as listKeyDown, x as statusPart, y as rootPart } from "./press-keeps-focus-CBA-sbIF.js";
import { a as matchMode, c as noListing, d as createFilteredListbox, f as filterAttribute, i as itemTextPart, l as bindFieldName, n as createLoadMore, o as opensIntoList, r as describeList, s as keepListing, t as announceResults } from "./listbox-search-LKZvjlkI.js";
import { o as openerOf, r as deriveOpen } from "./popup-DhXuE45d.js";
import { a as listOf, i as formatLabels, n as FormInputs, r as createValueSelection, t as ListItems } from "./list-items-BOtB_vZ7.js";
import { t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { n as isPromise, t as announcePending } from "./action-B_LDj0Sq.js";
import { p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { n as comboboxPreset, u as bindSheetInput } from "./popup-presets-0_HLoJfR.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { _ as listPart, b as optionId, g as listId, h as listContentPart, l as SelectInput, m as inputState, n as NAMED, r as rowInSight, v as SELECT_ALL, x as selectAllKey, y as isSelectAll } from "./glass-select-D2RV3CN7.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { D as OPENED_ROOM, L as ROW, Pt as useGoesAlong, T as LIST_SURFACE, g as Glyph, h as GROUP_LABEL } from "./glass-parts-DyUxHPok.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext } from "./glass-popup-BHLW51OH.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { a as sheetHeader, c as usePopupContainer, i as renderPopup, n as SheetHeaderContext, o as sheetViewport, r as inSheetHeader, s as useOwnContainer } from "./popup-2_P_2ocO.js";
import { n as pointerModalAttribute } from "./modal-attribute-BNGAc5cC.js";
import { a as usePlacedContent, i as usePlaceContent, n as hasChild, r as learnLabels, t as Placed } from "./children-Dghn9sCb.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as matched } from "./glass-matched-CeLy0Zsz.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/combobox/combobox-chips.js
function chipsThatFit({ available, gap, widths, overflow, reserve }) {
	const fit = (count, used2, extra) => (count ? used2 + gap : 0) + extra + reserve <= available;
	const unknown = widths.indexOf(void 0);
	const measured = unknown === -1 ? widths.length : unknown;
	let used = 0;
	let fits = 0;
	for (let index = 0; index < measured; index++) {
		used += (index ? gap : 0) + widths[index];
		if (fits === index && fit(index + 1, used, overflow + gap)) fits = index + 1;
	}
	if (unknown === -1) return fit(widths.length, used, 0) ? widths.length : fits;
	return fits === measured ? measured + 1 : fits;
}
function bindChipsOverflow(container, { chips, overflow, input, report, subscribe }) {
	if (typeof ResizeObserver === "undefined") return () => {};
	const widths = /* @__PURE__ */ new WeakMap();
	const observed = /* @__PURE__ */ new Set();
	let available = 0;
	let frame = 0;
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(decide);
	};
	const observer = new ResizeObserver((entries) => {
		for (const entry of entries) {
			const box = entry.borderBoxSize?.[0];
			if (entry.target === container) {
				available = entry.contentBoxSize?.[0]?.inlineSize ?? entry.contentRect.width;
				continue;
			}
			const width = box?.inlineSize ?? entry.contentRect.width;
			if (width > 0) widths.set(entry.target, width);
		}
		schedule();
	});
	function observe() {
		const current = /* @__PURE__ */ new Set([
			container,
			overflow,
			...chips()
		]);
		for (const el of current) if (!observed.has(el)) observer.observe(el, { box: "border-box" });
		for (const el of observed) if (!current.has(el)) observer.unobserve(el);
		observed.clear();
		for (const el of current) observed.add(el);
	}
	function decide() {
		frame = 0;
		const list = chips();
		const style = getComputedStyle(container);
		const field = input();
		const visible = chipsThatFit({
			available,
			gap: parseFloat(style.columnGap) || 0,
			widths: list.map((el) => widths.get(el)),
			overflow: widths.get(overflow) ?? 0,
			reserve: field ? parseFloat(getComputedStyle(field).minWidth) || 0 : 0
		});
		report(visible >= list.length ? null : visible);
	}
	observe();
	let seen = chips();
	const unsubscribe = subscribe(() => {
		const next = chips();
		if (next.length === seen.length && next.every((el, index) => el === seen[index])) return;
		seen = next;
		observe();
		schedule();
	});
	return () => {
		unsubscribe();
		observer.disconnect();
		cancelAnimationFrame(frame);
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/combobox/combobox-keyboard.js
function createComboboxKeyboard({ store, listbox, selection, show, hide, choose, create, remove, itemLabelled, commitCustom, hasCreate, allowCustomValue, chips, inputElement, focusInput, highlightOnOpen }) {
	function onInputKeyDown(event) {
		const { open } = store.get();
		const input = event.target;
		if (event.altKey && event.key === "ArrowDown" && !open) {
			event.preventDefault();
			show({
				event,
				by: "keyboard"
			});
			return;
		}
		if (event.altKey && event.key === "ArrowUp") {
			event.preventDefault();
			hide({
				reason: "escape-key",
				event
			});
			return;
		}
		const step = listStep(event, { apple: isApple() });
		if (step !== void 0) return moveHighlight(event, step, open);
		switch (event.key) {
			case "Enter": {
				const { multiple, query } = store.get();
				const adds = multiple && allowCustomValue() && !!query.trim();
				if (open || adds && !isComposing(event)) onEnter(event);
				return;
			}
			case "Tab":
				if (open) hide({
					reason: "focus-out",
					event
				});
				return;
			case "Backspace":
				if (store.get().multiple && input.value === "" && input.selectionStart === 0 && selection.values().length) {
					event.preventDefault();
					remove(selection.values().at(-1), event);
				}
				return;
			case "ArrowLeft":
			case "ArrowRight": return focusLastChip(event, input);
		}
	}
	function moveHighlight(event, step, open) {
		if (open) {
			event.preventDefault();
			return listbox.move(step, event);
		}
		if (step !== 1 && step !== -1) return;
		event.preventDefault();
		highlightOnOpen(step === -1 ? "last" : "first");
		show({
			event,
			by: "keyboard"
		});
	}
	function onEnter(event) {
		const { highlighted, query, multiple, open } = store.get();
		event.preventDefault();
		if (open && highlighted !== null) {
			const el = listbox.element(highlighted);
			if (el?.matches("a[href]")) return el.click();
			return choose(highlighted, event);
		}
		const text = query.trim();
		const exact = text ? itemLabelled(text, listbox.entries()) : void 0;
		if (exact) return choose(exact.key, event);
		if (hasCreate()) return create(event);
		if (allowCustomValue() && commitCustom("input-change", event) && !multiple) hide({
			reason: "item-press",
			event
		});
	}
	function onListKeyDown(event) {
		if (!store.get().focusInList || event.target === inputElement()) return;
		listKeyDown(event, {
			listbox,
			highlighted: store.get().highlighted,
			choose,
			focusInput
		});
	}
	function focusLastChip(event, input) {
		if (!(event.key === "ArrowLeft" !== isRTL(input)) || input.selectionStart !== 0 || input.selectionEnd !== 0) return;
		const last = chips().at(-1);
		if (!last) return;
		event.preventDefault();
		last.focus();
	}
	function onChipKeyDown(event, el, value) {
		const list = chips();
		const index = list.indexOf(el);
		const input = inputElement();
		switch (event.key) {
			case "ArrowLeft":
			case "ArrowRight": {
				event.preventDefault();
				const previous = event.key === "ArrowLeft" !== isRTL(el);
				const next = list[index + (previous ? -1 : 1)];
				if (next) next.focus();
				else if (!previous) input?.focus();
				return;
			}
			case "Backspace":
			case "Delete": {
				event.preventDefault();
				const neighbour = list[index - 1] ?? list[index + 1];
				remove(value, event);
				(neighbour ?? input)?.focus();
				return;
			}
			case "Escape":
				event.preventDefault();
				input?.focus();
				return;
		}
	}
	function onTriggerKeyDown(event) {
		if (store.get().open || event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		highlightOnOpen(event.key === "ArrowUp" ? "last" : "first");
		show({
			event,
			by: "keyboard"
		});
	}
	return {
		onInputKeyDown,
		onListKeyDown,
		onChipKeyDown,
		onTriggerKeyDown
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/combobox/combobox-api.js
var CREATE = "\0create";
var controlSlots = [
	"input",
	"chips",
	"trigger",
	"clear",
	"label"
];
function initialQuery(options, value, rendered) {
	const first = listOf(value)[0];
	if (first === void 0 || options.multiple) return "";
	const toKey = (item) => itemKey(item, options.itemToValue);
	const key = toKey(first);
	return options.itemToLabel?.(first) ?? (options.items && flattenData(options.items, toKey).find((entry) => entry.key === key)?.label) ?? rendered?.(key) ?? (typeof first === "string" ? first : key);
}
function initialComboboxState(options) {
	const empty = () => options.multiple ? [] : null;
	const value = options.value !== void 0 ? options.value : options.defaultValue ?? empty();
	return {
		open: options.defaultOpen ?? false,
		mounted: options.open ?? options.defaultOpen ?? false,
		value,
		initial: options.defaultValue ?? empty(),
		highlighted: null,
		trigger: null,
		query: options.query ?? options.defaultQuery ?? initialQuery(options, value),
		dirty: false,
		status: options.status ?? "idle",
		listed: false,
		labeled: false,
		fieldName: null,
		inlineInput: false,
		multiple: !!options.multiple,
		maxSelected: options.maxSelected,
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form,
		formDisabled: false,
		items: options.items,
		pending: false,
		error: void 0,
		labels: 0,
		icons: 0,
		pageLocale: null,
		mounts: 0,
		settled: false,
		presentation: "popover",
		prepared: false,
		focusInList: false,
		groupLabels: [],
		visibleChips: null,
		listing: noListing,
		payload: void 0,
		titled: false,
		described: false,
		modal: false
	};
}
function syncComboboxState(options) {
	return {
		multiple: !!options.multiple,
		maxSelected: options.maxSelected,
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form,
		status: options.status ?? "idle",
		items: options.items,
		...options.defaultValue === void 0 ? {} : { initial: options.defaultValue },
		...options.open === void 0 ? {} : { open: options.open },
		...options.value === void 0 ? {} : { value: options.value },
		...options.query === void 0 ? {} : { query: options.query }
	};
}
function announceRemoved(label, announcement) {
	const message = (announcement ?? describeList)({
		type: "removed",
		label
	});
	if (message) announce(message);
}
function comboboxApiBody(context) {
	const { id, store, options, element } = context;
	announcePending(context, () => store.get().pending);
	deriveOpen(context, ["highlighted", "focusInList"], (open) => open ? void 0 : {
		highlighted: null,
		focusInList: false
	});
	deriveFromOptions(context, ["query"], (synced, state, next) => {
		if (state.dirty || next.multiple || next.query !== void 0 || committing) return;
		if ("value" in synced && synced.value !== state.value) {
			const label = initialQuery(next, synced.value, listbox.labelOf);
			if (label === state.query) return;
			shownQuery = {
				from: state.query,
				to: label
			};
			return { query: label };
		}
		if (synced.items === state.items) return;
		const first = listOf(state.value)[0];
		if (first === void 0 || state.query !== itemKey(first, next.itemToValue)) return;
		return { query: initialQuery(next, first) };
	});
	const change = createChange(context);
	let mountsQueued = false;
	let openedBy = "imperative";
	let committing = false;
	let pendingHighlight = null;
	let placed = null;
	let settling = false;
	let shownQuery = null;
	let session = 0;
	let clearedValue = null;
	const toKey = (value) => itemKey(value, options().itemToValue);
	const inputElement = () => element("input");
	const anchorElement = () => element("chips") ?? element("input");
	const contentElement = () => popup.element() ?? element("content");
	const editable = () => {
		const state = store.get();
		return !isDisabled(state) && !state.readOnly;
	};
	const maxReached = () => {
		const { multiple, maxSelected } = store.get();
		return multiple && maxSelected !== void 0 && selection.values().length >= maxSelected;
	};
	const filterQuery = () => {
		const { query, dirty, multiple } = store.get();
		return multiple || dirty ? query : "";
	};
	const loadMore = createLoadMore({
		count: () => listbox.count(),
		status: () => store.get().status,
		onLoadMore: () => options().onLoadMore
	});
	const listbox = createFilteredListbox({
		store,
		focus: () => store.get().focusInList ? "real" : "virtual",
		items: () => store.get().items,
		emptyItems: () => options().emptyItems,
		showEmpty: () => !store.get().query.trim(),
		toKey,
		filter: () => options().filter ?? "contains",
		rank: () => typeof options().filter === "function",
		query: filterQuery,
		loop: () => options().loop ?? true,
		skipDisabled: true,
		active: () => store.get().open,
		blocked: (entry) => !entry.pinned && maxReached() && !selection.isSelected(entry.key, entry.value),
		onHighlight: (key, index, event) => options().onHighlight?.(key === null || key.startsWith("\0") ? null : listbox.valueOf(key) ?? null, {
			index,
			event
		}),
		onLastReached: loadMore.reached,
		container: () => element("list") ?? contentElement(),
		scrollRoot: contentElement,
		onRegister() {
			if (mountsQueued) return;
			mountsQueued = true;
			afterBind(() => {
				mountsQueued = false;
				store.set({ mounts: store.get().mounts + 1 });
			});
		}
	});
	const selection = createValueSelection({
		store,
		options,
		listbox,
		toKey,
		onDestroy: context.onDestroy
	});
	keepListing(store, listbox, {
		entry: (key, value) => selection.isSelected(key, value) ? "s" : maxReached() ? "f" : "",
		inputs: () => [
			store.get().value,
			store.get().multiple,
			store.get().maxSelected
		]
	});
	const hooks = {};
	function ownsElement(target) {
		return controlSlots.some((slot) => elements(context, slot).some(({ el }) => el.contains(target)));
	}
	const kit = createPopup(context, {
		preset: comboboxPreset,
		rules: () => ({
			trigger: anchorElement,
			returnFocus: false,
			contains: (target) => ownsElement(target),
			onOpenChange(open, closed) {
				if (open) return;
				session++;
				pendingHighlight = placed = null;
				store.set({
					highlighted: null,
					focusInList: false
				});
				if (closed) revertQuery(closed.reason);
			},
			onShow() {
				const el = element("content");
				if (el) return trackModality(el, modalityOf(openedBy), () => [inputElement()]);
			},
			open({ event, by }, open) {
				if (!editable()) return;
				openedBy = by === "touch" && presentation.resolve() !== "sheet" ? "pointer" : by ?? "imperative";
				store.set({ focusInList: opensIntoList(event) && event?.target !== inputElement() });
				open(openedBy);
			},
			close(_, close) {
				const inList = store.get().focusInList && !!contentElement()?.contains(document.activeElement);
				close();
				const input = inputElement();
				if (inList && input && !store.get().open) restoreFocus(input);
			}
		})
	});
	const { control, popup } = kit.internal;
	const presentation = kit.internal.presentation;
	const { show, hide } = control;
	function setQuery(query, { reason = "imperative", event, dirty = false } = {}) {
		store.set({ dirty });
		return change("query", query, {
			reason,
			event
		});
	}
	function reportQuery({ from, to }) {
		const details = createDetails({ reason: "imperative" }, changeSource("imperative"));
		log(context, "query", to, details);
		options().onQueryChange?.(to, details);
		watchers.change?.(id, "query", to, details, from);
	}
	function commit(value, reason, event) {
		committing = true;
		try {
			return setValue(value, {
				reason,
				event
			});
		} finally {
			committing = false;
		}
	}
	function selectedLabel() {
		const value = selection.values()[0];
		return value === void 0 ? "" : selection.labelOf(value);
	}
	function commitCustom(reason, event) {
		const query = store.get().query.trim();
		if (!query) return false;
		listbox.remember(toKey(query), query, query);
		if (store.get().multiple) {
			if (!selection.isSelected(toKey(query), query) && !maxReached()) setValue([...selection.values(), query], {
				reason: "input-change",
				event
			});
			if (!options().keepQuery) setQuery("", {
				reason,
				event
			});
			return true;
		}
		if (commit(query, "input-change", event)) store.set({ dirty: false });
		else setQuery(selectedLabel(), {
			reason,
			event
		});
		return true;
	}
	function revertQuery(reason) {
		const cleared = clearedValue;
		clearedValue = null;
		const { dirty, multiple } = store.get();
		if (!multiple && dirty && options().allowCustomValue && commitCustom(reason)) return;
		if (multiple) {
			if (!options().keepQuery && store.get().query) setQuery("", { reason });
			return;
		}
		if (!dirty) return;
		if (cleared && reason === "escape-key" && !selection.values().length) commit(cleared.value, "escape-key");
		setQuery(selectedLabel(), { reason });
	}
	const formElement = () => {
		const root = element("root");
		if (formInternals(root)) return root;
		return element("form-input");
	};
	function setValue(value, { reason = "imperative", event } = {}) {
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
	function autoTarget() {
		const mode = options().autoHighlight;
		const list = listbox.entries().filter((entry) => !isSelectAll(entry.key) && !entry.disabled);
		const items = list.filter((entry) => !entry.pinned);
		if (filterQuery()) return mode ? (items[0] ?? list[0])?.key ?? null : void 0;
		if (mode !== "always" && mode !== "selected") return;
		const selected = items.find((entry) => selection.isSelected(entry.key, entry.value));
		if (mode === "selected") return selected?.key;
		return (selected ?? items[0])?.key ?? null;
	}
	function settleHighlight(fresh = true) {
		const current = store.get().highlighted;
		const kept = current !== null && listbox.entries().some((entry) => entry.key === current);
		const target = autoTarget();
		const follows = target !== void 0 && (fresh || !kept || current === placed);
		const next = follows ? target : kept ? current : null;
		settling = true;
		try {
			if (next !== current) listbox.highlight(next);
		} finally {
			settling = false;
		}
		if (follows) placed = target;
	}
	function choose(key, event) {
		if (key === "\0create") return create(event);
		if (isSelectAll(key)) {
			if (editable()) hooks.choose?.(key, event);
			return;
		}
		const entry = listbox.find(key);
		const state = store.get();
		if (!entry || listbox.disabled(entry) || !editable()) return;
		listbox.remember(key, entry.label, entry.value);
		if (state.multiple) {
			if (!setValue(selection.toggled(key, entry.value), {
				reason: "item-press",
				event
			})) return;
			if (!options().keepQuery && state.query) setQuery("", {
				reason: "item-press",
				event
			});
			else store.set({ dirty: false });
			return;
		}
		setQuery(commit(entry.value, "item-press", event) ? entry.label : selectedLabel(), {
			reason: "item-press",
			event
		});
		hide({
			reason: "item-press",
			event
		});
	}
	function remove(value, event) {
		if (!editable()) return;
		if (setValue(selection.without(toKey(value)), {
			reason: "remove-press",
			event
		})) announceRemoved(selection.labelOf(value), options().announcement);
	}
	function itemLabelled(query, candidates) {
		const needle = normalize(query);
		return candidates.find((entry) => !entry.pinned && normalize(entry.label) === needle);
	}
	function createProps() {
		return elements(context, "create")[0]?.props ?? context.props("create") ?? {};
	}
	function createShown(state, props) {
		const query = state.query.trim();
		if (isDisabled(state) || state.readOnly) return false;
		if (query.length < Math.max(1, props.minLength ?? 1)) return false;
		if (!state.multiple && !state.dirty) return false;
		return !itemLabelled(query, listbox.dataItems() ?? listbox.entries());
	}
	function create(event) {
		const state = store.get();
		if (state.pending) return;
		const props = createProps();
		if (!createShown(state, props)) return;
		const started = session;
		const result = props.onCreate?.(state.query.trim());
		const done = () => {
			if (!store.get().multiple) {
				if (started === session) hide({
					reason: "item-press",
					event
				});
			} else if (!options().keepQuery && store.get().query === state.query) setQuery("", {
				reason: "item-press",
				event
			});
		};
		if (!isPromise(result)) {
			store.set({ error: void 0 });
			return done();
		}
		store.set({
			pending: true,
			error: void 0
		});
		result.then(() => {
			store.set({ pending: false });
			done();
		}, (error) => store.set({
			pending: false,
			error
		}));
	}
	function typed(text, event, focused = true) {
		const state = store.get();
		if (!editable()) return;
		const input = inputElement();
		if (!setQuery(text, {
			reason: "input-change",
			event,
			dirty: true
		}) && input && input.value !== store.get().query) input.value = store.get().query;
		const selected = selection.values()[0];
		if (!state.multiple && text === "" && selected !== void 0 && setValue(null, {
			reason: "input-change",
			event
		})) clearedValue = { value: selected };
		if (!focused) revertQuery("focus-out");
		else if (!store.get().open) {
			if (options().autoHighlight && text) pendingHighlight = "first";
			show({
				event,
				by: "keyboard",
				reason: "input-change"
			});
		}
		settleHighlight();
	}
	const keyboard = createComboboxKeyboard({
		store,
		listbox,
		selection,
		show,
		hide,
		choose,
		create,
		remove,
		itemLabelled,
		commitCustom,
		hasCreate: () => elements(context, "create").length > 0,
		focusInput: () => {
			store.set({ focusInList: false });
			inputElement()?.focus({ preventScroll: true });
		},
		allowCustomValue: () => !!options().allowCustomValue,
		chips: () => elements(context, "chip").flatMap(({ el }) => el.hidden ? [] : [el]),
		inputElement,
		highlightOnOpen: (target) => pendingHighlight = target
	});
	announceResults({
		store,
		query: filterQuery,
		count: () => listbox.count(),
		loading: () => store.get().status === "loading",
		shown: () => store.get().open,
		silent: () => elements(context, "status").length > 0,
		announcement: () => options().announcement
	});
	const api = {
		id,
		...kit,
		getValue: () => store.get().value,
		setValue: (value, { reason, event } = {}) => setValue(value, {
			reason,
			event
		}),
		clear: ({ reason = "imperative", event } = {}) => {
			if (!editable()) return false;
			const selected = listOf(store.get().value).length > 0;
			if (selected && !setValue(selection.empty(), {
				reason,
				event
			})) return false;
			clearedValue = null;
			const emptied = setQuery("", {
				reason: reason === "clear-press" ? "clear-press" : "imperative",
				event
			});
			return selected || emptied;
		},
		getQuery: () => store.get().query,
		setQuery: (query, { reason = "imperative", event } = {}) => {
			const changed = setQuery(query, {
				reason,
				event,
				dirty: true
			});
			settleHighlight();
			return changed;
		},
		getHighlighted: () => highlightedValue(listbox, store.get().highlighted),
		highlight: (value) => store.get().open && highlightFromCode(listbox, value === null ? null : toKey(value), store.get().highlighted),
		focus: () => inputElement()?.focus(),
		internal: {
			options,
			allowCustomValue: () => !!options().allowCustomValue,
			listbox,
			selection,
			hooks,
			store,
			get icons() {
				return hooks.icons;
			},
			changeValue: setValue,
			presentation,
			contentElement,
			hasValueIcon: () => context.props("value-icon") !== void 0,
			prepare: () => store.get().prepared || store.set({ prepared: true }),
			popup,
			show,
			hide,
			choose,
			remove,
			create,
			createShown: (state) => createShown(state, createProps()),
			maxReached,
			typed,
			onInput: (event) => typed(event.target.value, event),
			onInputKeyDown: keyboard.onInputKeyDown,
			onListKeyDown: keyboard.onListKeyDown,
			onChipKeyDown: keyboard.onChipKeyDown,
			onTriggerKeyDown: keyboard.onTriggerKeyDown,
			loadMore,
			limit: () => store.get().multiple ? store.get().maxSelected : void 0,
			matchQuery: filterQuery,
			matchMode: () => matchMode(options().filter ?? "contains"),
			hover(key, event) {
				if (event.pointerType === "touch" || !store.get().open || listbox.isItemDisabled(key)) return;
				if (store.get().highlighted !== key) listbox.highlight(key, { event });
			},
			chipsElement: () => element("chips"),
			chipElements: () => elements(context, "chip").map(({ el }) => el),
			setVisibleChips: (visibleChips) => store.get().visibleChips !== visibleChips && store.set({ visibleChips }),
			ownsElement,
			inputElement,
			controlElement: inputElement,
			anchorElement,
			arrowElement: () => element("arrow"),
			filterQuery,
			keyOf: toKey,
			isSelected: selection.isSelected,
			labelOf: selection.labelOf,
			labels: selection.labels,
			queueLabels: selection.queueLabels,
			learnLabels(find) {
				if (selection.learn(find)) showArrivedLabel();
			},
			serialized: selection.keys,
			initialFocus() {
				const target = pendingHighlight;
				pendingHighlight = null;
				if (!store.get().focusInList) {
					const mode = options().autoHighlight;
					if (mode === "always" || mode === "selected" && autoTarget() !== void 0) settleHighlight(false);
					else if (target === "first" && options().autoHighlight && filterQuery()) settleHighlight();
					else if (target) listbox.move(target);
					return store.get().presentation === "sheet" ? inputElement() : void 0;
				}
				const list = listbox.entries().filter((entry) => !entry.pinned && !entry.disabled);
				const item = list.find((entry) => selection.isSelected(entry.key, entry.value)) ?? list[0];
				if (!item) return contentElement();
				listbox.highlight(item.key, { focus: false });
				return listbox.element(item.key) ?? contentElement();
			},
			isEmpty: (state) => (!!state.items || state.settled) && listbox.count() === 0,
			itemCount: () => listbox.count(),
			itemProps: (key) => context.props("item", key),
			contentProps: (key) => kit.internal.contentProps(key),
			activeDescendant(state) {
				const { highlighted: highlighted2 } = state;
				if (!state.open || state.focusInList || highlighted2 === null) return;
				if (!listbox.element(highlighted2)?.isConnected) return;
				return optionId(id, highlighted2);
			},
			adoptValue: (value) => store.set({ value }),
			reset() {
				if (keepsValueOnReset(options().value, options().defaultValue)) return;
				const initial = store.get().initial;
				setValue(initial, { reason: "reset" });
				const first = listOf(initial)[0];
				setQuery(store.get().multiple || first === void 0 ? "" : selection.labelOf(first), { reason: "reset" });
			},
			setFormDisabled(formDisabled) {
				store.set({ formDisabled });
			},
			restore(saved) {
				selection.restore(saved, (value) => change("value", value, { reason: "restore" }));
			}
		}
	};
	function showArrivedLabel() {
		const { value, multiple, dirty, query } = store.get();
		const first = listOf(value)[0];
		if (multiple || dirty || first === void 0 || options().query !== void 0) return;
		const label = selection.labelOf(first);
		if (query === toKey(first) && label !== query) store.set({ query: label });
	}
	let highlighted = store.get().highlighted;
	store.subscribe(() => {
		if (store.get().highlighted === highlighted) return;
		highlighted = store.get().highlighted;
		if (!settling) placed = null;
	});
	let autoMode = options().autoHighlight;
	context.onOptions((next) => {
		if (next.autoHighlight === autoMode) return;
		autoMode = next.autoHighlight;
		queueMicrotask(() => {
			if (store.get().open) settleHighlight(false);
		});
	});
	let listed = {
		items: store.get().items,
		mounts: store.get().mounts,
		query: store.get().query
	};
	store.subscribe(() => {
		const { items, mounts, query } = store.get();
		if (items === listed.items && mounts === listed.mounts && query === listed.query) return;
		listed = {
			items,
			mounts,
			query
		};
		queueMicrotask(() => {
			if (store.get().open) settleHighlight(false);
		});
	});
	let previousValue = store.get().value;
	let previousLabels = store.get().labels;
	store.subscribe(() => {
		const { value, multiple, dirty, labels } = store.get();
		if (labels !== previousLabels) {
			previousLabels = labels;
			showArrivedLabel();
		}
		if (value === previousValue) return;
		previousValue = value;
		if (selection.needsItems(false) && !store.get().items && !options().itemToLabel && !store.get().prepared) store.set({ prepared: true });
		const shown = shownQuery;
		shownQuery = null;
		if (shown && store.get().query === shown.to) return reportQuery(shown);
		if (multiple || dirty || committing) return;
		const first = listOf(value)[0];
		const label = first === void 0 ? "" : selection.labelOf(first);
		if (store.get().query === label) return;
		if (selection.isFilling() && options().query === void 0) store.set({
			query: label,
			dirty: false
		});
		else setQuery(label, { reason: "imperative" });
	});
	return api;
}
var comboboxApi = comboboxApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-select-all.js
var groupOf = (key) => key === "\0select-all" ? void 0 : key.slice(SELECT_ALL.length + 1);
function coverage({ listbox, selection, limit }, key) {
	const keys = listbox.selectable(groupOf(key));
	let selected = 0;
	for (const item of keys) if (selection.isSelected(item)) selected++;
	const max = limit?.();
	const fits = max === void 0 || selection.keys().length + keys.length - selected <= max;
	return {
		keys,
		selected,
		fits
	};
}
function selectAllState(api, key, highlighted) {
	const { keys, selected, fits } = coverage(api.internal, key);
	const checked = keys.length > 0 && selected === keys.length;
	return {
		checked,
		indeterminate: selected > 0 && !checked,
		highlighted: highlighted === key,
		disabled: !keys.length || !checked && !fits
	};
}
function toggledAll(api, key) {
	const { listbox, selection } = api.internal;
	const { keys, selected, fits } = coverage(api.internal, key);
	if (!keys.length) return;
	if (selected === keys.length) {
		const removed = new Set(keys);
		return selection.values().filter((value) => !removed.has(selection.keysOf([value])[0]));
	}
	if (!fits) return;
	const added = keys.filter((item) => !selection.isSelected(item));
	for (const item of added) {
		const entry = listbox.find(item);
		if (entry) listbox.remember(item, entry.label, entry.value);
	}
	return [...selection.values(), ...added.map((item) => listbox.valueOf(item))];
}
function selectAllFeature({ focus }) {
	return {
		slots: { "select-all": selectAllPart({ focus }) },
		extend(api) {
			api.internal.hooks.choose = (key, event) => {
				const value = toggledAll(api, key);
				if (value) api.internal.changeValue(value, {
					reason: "item-press",
					event
				});
			};
		}
	};
}
function selectAllPart({ focus }) {
	return {
		present: (state) => state.multiple,
		state: (state, { api, key }) => selectAllState(api, key, state.highlighted),
		role: "option",
		focus,
		attrs: (state, { id, api, key }) => {
			const { checked, indeterminate, disabled } = selectAllState(api, key, state.highlighted);
			return {
				id: optionId(id, key),
				tabindex: focus === "roving" || state.focusInList ? "-1" : void 0,
				"aria-selected": String(checked),
				"aria-checked": checked ? "true" : indeterminate ? "mixed" : "false",
				"aria-disabled": disabled ? "true" : void 0,
				"data-disabled": disabled ? "" : void 0,
				...checkedAttrs(indeterminate ? "indeterminate" : checked)
			};
		},
		live: live((state, { key }) => ({ "data-highlighted": state.highlighted === key ? "" : void 0 })),
		on: {
			...pressKeepsFocus,
			pointermove: (event, { api, key }) => api.internal.hover(key, event)
		},
		press: ({ api, key }, event) => api.internal.choose(key, event),
		bind: (el, { api, key }) => api.internal.listbox.register(key, el, () => ({
			value: key,
			label: textOf(el),
			pinned: true
		}))
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/combobox/combobox-parts.js
function itemState(state, key, props, api) {
	const selected = api.internal.selection.isSelected(key, props.value);
	const maxReached = !selected && api.internal.maxReached();
	return {
		highlighted: state.highlighted === key,
		selected,
		disabled: !!props.disabled || maxReached,
		maxReached
	};
}
var unreadByItems = {
	open: [],
	mounted: [],
	value: [],
	initial: [],
	trigger: [],
	query: [],
	dirty: [],
	status: [],
	listed: [],
	labeled: [],
	inlineInput: [],
	multiple: [],
	maxSelected: [],
	disabled: [],
	readOnly: [],
	required: [],
	name: [],
	form: [],
	formDisabled: [],
	items: [],
	pending: [],
	error: [],
	labels: [],
	icons: [],
	pageLocale: [],
	mounts: [],
	settled: [],
	presentation: [],
	prepared: [],
	groupLabels: [],
	fieldName: [],
	visibleChips: [],
	payload: [],
	titled: [],
	described: [],
	modal: []
};
function contentState(state, { api }) {
	return {
		open: state.open,
		presentation: state.presentation,
		multiple: state.multiple,
		status: state.status,
		items: api.internal.listbox.visibleData()?.list ?? noItems
	};
}
function collapsed(state, api, value) {
	if (state.visibleChips === null) return false;
	return api.internal.selection.keys().indexOf(api.internal.keyOf(value)) >= state.visibleChips;
}
var overflowMemo = /* @__PURE__ */ new WeakMap();
var labelClicked = /* @__PURE__ */ new WeakSet();
function overflowState(state, api) {
	const all = api.internal.selection.labels();
	const labels = state.visibleChips === null ? [] : all.slice(state.visibleChips);
	const last = overflowMemo.get(api);
	if (last?.labels.length === labels.length && last.labels.every((label, index) => label === labels[index])) return last;
	const next = {
		count: labels.length,
		labels
	};
	overflowMemo.set(api, next);
	return next;
}
var comboboxSlots = (slot) => ({
	root: slot(rootPart({ focusOnSelfClick: false })),
	label: slot({
		attrs: (state, { id }) => ({
			id: `${id}-label`,
			for: `${id}-input`,
			...formAttrs(state)
		}),
		press({ api, el }) {
			if (el instanceof HTMLLabelElement && el.control) return;
			api.focus();
		},
		bind: (el, { store }) => flagWhileBound(store, "labeled")
	}),
	input: slot({
		role: "combobox",
		focus: "native",
		keys: (state) => [
			...listStepKeys,
			"Enter",
			"Tab",
			...state.multiple ? [
				"Backspace",
				"ArrowLeft",
				"ArrowRight"
			] : []
		],
		state: inputState,
		attrs: (state, { id }) => ({
			id: `${id}-input`,
			type: "text",
			value: state.query,
			autocomplete: "off",
			autocapitalize: "none",
			spellcheck: "false",
			"aria-autocomplete": "list",
			"aria-expanded": String(state.open),
			"aria-controls": state.mounted ? listId(state, id) : void 0,
			"aria-labelledby": state.labeled ? `${id}-label` : void 0,
			"aria-required": state.required ? "true" : void 0,
			readonly: state.readOnly ? "" : void 0,
			disabled: isDisabled(state) ? "" : void 0,
			...openAttrs(state.open),
			...formAttrs(state)
		}),
		live: live((state, { api }) => ({ "aria-activedescendant": api.internal.activeDescendant(state) })),
		on: {
			input: (event, { api }) => api.internal.onInput(event),
			keydown: (event, { api }) => api.internal.onInputKeyDown(event),
			focusout(event, { api, store }) {
				const next = event.relatedTarget;
				if (!store.get().open) return;
				if (!next && store.get().presentation === "sheet") return;
				if (next && (api.internal.ownsElement(next) || api.internal.popup.element()?.contains(next))) return;
				if (!next && !document.hasFocus()) return;
				api.internal.hide({
					reason: "focus-out",
					event
				});
			}
		},
		press({ api, el, store }, event) {
			if (store.get().open || el && labelClicked.has(el)) return;
			api.internal.show({
				event,
				by: openerOf(event),
				reason: "trigger-press"
			});
		},
		bind(el, { api, id, store }) {
			bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
			bindFieldName(el, store, id);
			const { items, itemToLabel } = api.internal.options();
			if (!items && !itemToLabel) queueMicrotask(() => api.internal.selection.needsItems(api.internal.hasValueIcon()) && api.internal.prepare());
			const input = el;
			let shown;
			const write = () => {
				const { query } = store.get();
				if (query === shown) return;
				shown = query;
				if (input.value !== query) input.value = query;
			};
			takeTypedText(input, () => [store.get().query], () => api.internal.typed(input.value, void 0, input.matches(":focus")));
			write();
			warnIfUnnamed(el, "The input has no accessible name. Add a ComboboxLabel, a Field label or an aria-label.", {
				component: "combobox",
				id
			});
			const off = store.subscribe(write);
			const offInline = el.closest("[data-slot=\"combobox-content\"]") ? () => {} : flagWhileBound(store, "inlineInput");
			const offSheet = bindSheetInput(el, {
				store,
				presentation: api.internal.presentation,
				open: (event) => api.internal.show({
					event,
					by: "touch",
					reason: "trigger-press"
				})
			});
			const offLabel = on(el.ownerDocument, "click", (event) => {
				const target = event.composedPath()[0];
				if (target !== el && target.closest?.("label")?.control === el) {
					labelClicked.add(el);
					setTimeout(() => labelClicked.delete(el));
				}
			}, { capture: true });
			return () => {
				off();
				offInline();
				offSheet();
				offLabel();
			};
		}
	}),
	trigger: slot({
		state: inputState,
		attrs: (state, { id }) => ({
			type: "button",
			tabindex: state.inlineInput ? "-1" : void 0,
			"aria-expanded": String(state.open),
			"aria-controls": state.mounted ? listId(state, id) : void 0,
			disabled: isDisabled(state) ? "" : void 0,
			...openAttrs(state.open),
			...formAttrs(state)
		}),
		on: {
			...pressKeepsFocus,
			keydown: (event, { api }) => api.internal.onTriggerKeyDown(event)
		},
		bind(el, { store }) {
			bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
		},
		press({ api, store }, event) {
			api.internal.inputElement()?.focus({ preventScroll: true });
			if (store.get().open) return api.internal.hide({
				reason: "trigger-press",
				event
			});
			const by = openerOf(event);
			api.internal.show({
				event,
				by,
				reason: "trigger-press"
			});
		}
	}),
	content: slot({
		...listContentPart(),
		state: contentState
	}),
	viewport: slot({ present: (state) => state.presentation === "sheet" }),
	header: slot({ present: (state) => state.presentation === "sheet" && state.open }),
	list: slot({
		...listPart(),
		state: contentState
	}),
	item: slot({
		role: "option",
		focus: "active-descendant",
		props: {
			label: "string",
			keywords: "list",
			disabled: "boolean",
			index: "number",
			value: "key",
			group: {
				kind: "string",
				from: "group.id"
			}
		},
		selects: selects({
			highlighted: ({ key }) => [key],
			listing: ({ key }) => [key],
			...unreadByItems
		}),
		state: (state, { key, props, api }) => itemState(state, key, props, api),
		attrs: (state, { id, key, props, api }) => {
			const { selected, disabled } = itemState(state, key, props, api);
			const shown = api.internal.listbox.matches(key, props);
			return {
				id: `${id}-option-${idPart(key)}`,
				tabindex: state.focusInList ? "-1" : void 0,
				"aria-selected": String(selected),
				"aria-disabled": disabled ? "true" : void 0,
				...positionAttrs(props.index, api.internal.listbox),
				hidden: shown ? void 0 : "",
				"data-selected": selected ? "" : void 0,
				"data-disabled": disabled ? "" : void 0
			};
		},
		direct: direct(["hidden"]),
		live: live((state, { key }) => ({ "data-highlighted": state.highlighted === key ? "" : void 0 })),
		on: {
			...pressKeepsFocus,
			pointermove: (event, { api, key }) => api.internal.hover(key, event)
		},
		press: ({ api, key }, event) => api.internal.choose(key, event),
		bind(el, context) {
			return bindItem(el, context);
		}
	}),
	"item-text": slot(itemTextPart()),
	"item-indicator": slot(itemIndicatorPart()),
	group: slot(optionGroupPart()),
	"group-label": slot(groupLabelPart()),
	separator: slot(optionSeparatorPart()),
	empty: slot(emptyPart()),
	status: slot(statusPart()),
	clear: slot({
		props: { keepMounted: "boolean" },
		present: (state, { props }) => !!props.keepMounted || (listOf(state.value).length > 0 || state.query !== "") && !isLocked(state),
		state: (state) => ({ disabled: isLocked(state) }),
		attrs: (state) => ({
			type: "button",
			disabled: isDisabled(state) ? "" : void 0,
			"data-disabled": isLocked(state) ? "" : void 0
		}),
		on: pressKeepsFocus,
		press({ api }) {
			api.clear({ reason: "clear-press" });
			api.internal.inputElement()?.focus({ preventScroll: true });
		}
	}),
	value: slot({
		props: {
			maxLabels: "number",
			getMoreLabel: "value"
		},
		state: (state, { api, props }) => {
			const labels = api.internal.selection.labels();
			return {
				value: state.value,
				labels,
				label: formatLabels(labels, props, localeOf(state))
			};
		}
	}),
	arrow: slot(arrowPart()),
	"form-input": slot(hiddenInputPart("form-input")),
	"value-input": slot(valueInputPart())
});
var comboboxSlot = (definition) => definition;
var comboboxSelectAll = /* @__PURE__ */ selectAllFeature({ focus: "active-descendant" });
var comboboxCreate = /* @__PURE__ */ (() => ({ slots: { create: comboboxSlot({
	props: {
		onCreate: "action",
		minLength: "number",
		text: "boolean"
	},
	present: (state, { api }) => api.internal.createShown(state),
	role: "option",
	focus: "active-descendant",
	state: (state) => ({
		query: state.query.trim(),
		highlighted: state.highlighted === CREATE,
		pending: state.pending,
		error: state.error
	}),
	attrs: (state, { id }) => ({
		id: `${id}-create`,
		"aria-selected": "false",
		"aria-disabled": state.pending ? "true" : void 0,
		"aria-busy": state.pending ? "true" : void 0,
		"data-pending": state.pending ? "" : void 0
	}),
	live: live((state) => ({ "data-highlighted": state.highlighted === "\0create" ? "" : void 0 })),
	on: {
		...pressKeepsFocus,
		pointermove(event, { api, store }) {
			if (event.pointerType === "touch" || store.get().highlighted === "\0create") return;
			api.internal.listbox.highlight(CREATE, { event });
		}
	},
	press: ({ api }, event) => api.internal.create(event),
	bind(el, { api, store, props }) {
		const unregister = api.internal.listbox.register(CREATE, el, () => ({
			value: CREATE,
			label: el.textContent ?? "",
			pinned: true
		}));
		if (!props.text) return unregister;
		const write = () => {
			const text = `Create \u201C${store.get().query.trim()}\u201D`;
			if (el.textContent !== text) el.textContent = text;
		};
		write();
		const unsubscribe = store.subscribe(write);
		return () => {
			unsubscribe();
			unregister();
		};
	}
}) } }))();
var comboboxChips = /* @__PURE__ */ (() => ({ slots: {
	chips: comboboxSlot({
		role: "toolbar",
		keys: { none: "Each chip handles the arrows that move between chips." },
		attrs: (state, { id }) => ({
			"aria-orientation": "horizontal",
			"aria-labelledby": state.labeled ? `${id}-label` : void 0,
			...formAttrs(state)
		}),
		on: { pointerdown(event, { api, el }) {
			if (event.target !== el) return;
			event.preventDefault();
			api.internal.inputElement()?.focus();
		} }
	}),
	chip: comboboxSlot({
		role: "group",
		props: { value: "string" },
		state: (state, { props, api }) => ({
			value: props.value,
			label: api.internal.selection.labelOf(props.value),
			disabled: isLocked(state)
		}),
		attrs: (state, { props, api }) => ({
			hidden: collapsed(state, api, props.value) ? "" : void 0,
			"aria-label": api.internal.selection.labelOf(props.value) || void 0,
			tabindex: "-1",
			"aria-disabled": isDisabled(state) ? "true" : void 0,
			"data-disabled": isLocked(state) ? "" : void 0,
			"data-value": api.internal.keyOf(props.value)
		}),
		on: { keydown: (event, { api, el, props }) => api.internal.onChipKeyDown(event, el, props.value) }
	}),
	"chip-remove": comboboxSlot({
		props: { value: {
			kind: "string",
			from: "chip"
		} },
		state: (state) => ({ disabled: isLocked(state) }),
		attrs: (state) => ({
			type: "button",
			tabindex: "-1",
			disabled: isDisabled(state) ? "" : void 0,
			"data-disabled": isLocked(state) ? "" : void 0
		}),
		on: pressKeepsFocus,
		press({ api, props }, event) {
			api.internal.remove(props.value, event);
			api.internal.inputElement()?.focus({ preventScroll: true });
		}
	}),
	"chips-overflow": comboboxSlot({
		props: { text: "boolean" },
		state: (state, { api }) => overflowState(state, api),
		attrs: (state) => ({ hidden: state.visibleChips === null ? "" : void 0 }),
		bind(el, { api, store, props }) {
			let unbind = () => {};
			let active = true;
			queueMicrotask(() => {
				const container = api.internal.chipsElement();
				if (!active || !container) return;
				unbind = bindChipsOverflow(container, {
					chips: () => api.internal.chipElements(),
					overflow: el,
					input: api.internal.inputElement,
					report: api.internal.setVisibleChips,
					subscribe: store.subscribe
				});
			});
			const write = () => {
				const text = `+${overflowState(store.get(), api).count} more`;
				if (el.textContent !== text) el.textContent = text;
			};
			if (props.text) write();
			const unsubscribe = props.text ? store.subscribe(write) : void 0;
			return () => {
				active = false;
				unsubscribe?.();
				unbind();
				api.internal.setVisibleChips(null);
			};
		}
	})
} }))();
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/combobox/combobox.js
function createComboboxController() {
	return createController();
}
var combobox = /* @__PURE__ */ definePrimitive({
	name: "combobox",
	options: {
		container: "value",
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		query: "string",
		defaultQuery: "string",
		onQueryChange: "callback",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		multiple: "boolean",
		maxSelected: "number",
		pendingAnnouncement: "string",
		items: "value",
		emptyItems: "value",
		filter: filterAttribute(["contains", "startsWith"], "contains"),
		itemToValue: "value",
		itemToLabel: "value",
		isItemEqualToValue: "value",
		autoHighlight: (attribute) => attribute === null ? void 0 : attribute === "always" || attribute === "selected" ? attribute : attribute !== "false",
		keepQuery: "boolean",
		allowCustomValue: "boolean",
		status: "string",
		onHighlight: "callback",
		onLoadMore: "callback",
		announcement: "value",
		loop: "boolean",
		modal: pointerModalAttribute,
		presentation: "string",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: initialComboboxState,
	live: ["highlighted", "labels"],
	controlled: [
		"open",
		"value",
		"query"
	],
	sync: syncComboboxState,
	api: comboboxApi,
	slots: (slot) => comboboxSlots(slot),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setQuery"
		],
		closed: true
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/combobox.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(combobox, {
	label: "label",
	trigger: "button",
	item: "div",
	"item-indicator": "span",
	group: "div",
	"group-label": "div",
	separator: "div",
	status: "div",
	clear: "button",
	arrow: "div"
});
var ContainerContext = import_react.createContext(void 0);
var ChipContext = import_react.createContext(null);
function useCombobox() {
	return useHandle(combobox);
}
function Combobox({ children, container, ...options }) {
	const field = useFieldControl();
	const combobox$1 = usePrimitive(combobox, {
		...options,
		name: options.name ?? field?.name,
		disabled: options.disabled || field?.disabled
	});
	useControllerEntry(options.controller, combobox$1);
	learnLabels(combobox$1.api.internal, children, itemDecorations);
	const header = import_react.useState(null);
	const found = hasChild(children, ComboboxContent);
	const [placed, place] = usePlacedContent(!!options.items && !found);
	const own = placed || found;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle: combobox$1,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
			value: container,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeaderContext.Provider, {
				value: header,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placed, {
						value: place,
						children
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placed, {
						value: null,
						children: options.items && !own && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxContent, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormInputs, { handle: combobox$1 })
				]
			})
		})
	});
}
parts.Label;
function ComboboxInput({ render, ...props }) {
	const [header] = import_react.useContext(SheetHeaderContext);
	const element = {
		...props,
		render: controlRender(useFieldControl(props), "input", render)
	};
	const input = usePart(combobox, "input", {}, element, "input");
	return input && inSheetHeader(input, header);
}
var ComboboxTrigger = parts.Trigger;
function ComboboxContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, keepMounted, container, render, children, ...props }) {
	usePlaceContent();
	const combobox = useCombobox();
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const content = {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		keepMounted
	};
	const [, setHeader] = import_react.useContext(SheetHeaderContext);
	const body = (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [sheetHeader(combobox, setHeader), typeof children === "function" ? children(state) : children ?? (state.items && combobox.state.items && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxList, {}))] });
	const element = usePart(combobox, "content", content, {
		...props,
		children: body,
		render: sheetViewport(combobox, render)
	});
	return element && renderPopup(element, target);
}
function ComboboxList({ children = listItems, ...props }) {
	return usePart(combobox, "list", {}, {
		...props,
		children
	});
}
var listItems = (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxItems, { items: state.items });
var ComboboxItem = parts.Item;
function ComboboxSelectAll({ render, ...props }) {
	const combobox$2 = useCombobox();
	combobox$2.instance.use(comboboxSelectAll);
	const part = { id: selectAllKey(useAround(combobox, "group")?.id) };
	return usePart(combobox$2, "select-all", part, {
		...props,
		render
	}, "div");
}
var ComboboxItemIndicator = parts.ItemIndicator;
var itemDecorations = /* @__PURE__ */ new Set([ComboboxItemIndicator]);
var ComboboxGroup = parts.Group;
var ComboboxGroupLabel = parts.GroupLabel;
var ComboboxSeparator = parts.Separator;
function ComboboxCreate({ onCreate, minLength, children = create, ...props }) {
	const combobox = useCombobox();
	combobox.instance.use(comboboxCreate);
	return usePart(combobox, "create", {
		onCreate,
		minLength
	}, {
		...props,
		children
	});
}
var create = (state) => `Create \u201C${state.query}\u201D`;
function ComboboxEmpty({ children, ...props }) {
	const content = (state) => typeof children === "function" ? children(state) : state.empty ? children : null;
	return usePart(combobox, "empty", {}, {
		...props,
		children: content
	});
}
parts.Status;
var ComboboxClear = parts.Clear;
function ComboboxChips({ render, ...props }) {
	const combobox = useCombobox();
	combobox.instance.use(comboboxChips);
	return usePart(combobox, "chips", {}, {
		...props,
		render
	}, "div");
}
function ComboboxChip({ value, children = label, ...props }) {
	const combobox = useCombobox();
	combobox.instance.use(comboboxChips);
	const part = {
		id: combobox.api.internal.keyOf(value),
		value
	};
	const chip = import_react.useMemo(() => ({ value }), [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChipContext.Provider, {
		value: chip,
		children: usePart(combobox, "chip", part, {
			...props,
			children
		})
	});
}
var label = (state) => state.label;
parts.Arrow;
function ComboboxItems({ items }) {
	const combobox = useCombobox();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItems, {
		items,
		parts: listParts,
		keyOf: combobox.api.internal.keyOf
	});
}
var listParts = {
	Item: ComboboxItem,
	Group: ComboboxGroup,
	GroupLabel: ComboboxGroupLabel,
	Separator: ComboboxSeparator
};
//#endregion
//#region src/components/liquid-glass/glass-field-list.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-field-list.tsx";
var NONE = [];
/** Options as UI SDK's lists take them: those of one group, next to each other, under its name. They are found by their second line and their group's name too. */
function toItems(options) {
	const items = [];
	for (const option of options) {
		const { group, description, keywords = NONE } = option;
		const item = {
			...option,
			keywords: [
				...keywords,
				...description ? [description] : NONE,
				...group ? [group] : NONE
			]
		};
		const last = items.at(-1);
		if (!group) items.push(item);
		else if (last && "type" in last && last.label === group) last.items.push(item);
		else items.push({
			type: "group",
			label: group,
			items: [item]
		});
	}
	return items;
}
/**
* The input keeps its own text: UI SDK writes it when it changes. Were it React's too (`value`), a
* render that waits as the list opens would come in between a key and React hearing of it, and take
* the letter away.
*/
var typedInput = ({ value, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
	...props,
	defaultValue: value
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 88,
	columnNumber: 70
}, void 0);
var tidy = (text) => text.replace(/\s+/g, " ").trim();
/** One name, however its capitals are written. */
var same = (a, b) => a.localeCompare(b, void 0, { sensitivity: "accent" }) === 0;
/** Whether the caret is in it. What is written in a field without it comes from the browser, which fills in what it knows, or from a script. */
var hasCaret = (input) => input.getRootNode().activeElement === input;
var isLeft = (reason) => reason === "focus-out" || reason === "outside-press";
/**
* What a field's list shows, and what is typed. With `load` the options come from it: for what is
* typed, and, where there are no `options` of your own to begin with, for nothing at all when the
* list opens. `root` goes on UI SDK's Combobox, `field` on the GlassInputGroup, `input` on the input.
*
* An option whose whole name is written is chosen as the field is left. What the browser fills in is
* chosen by its name or its value, or with `custom` as it is when no option has it. `max`: no more than that.
*/
function useFieldOptions(options, load, { custom = false, max = Infinity } = {}) {
	const { controller } = useGoesAlong({}, () => createComboboxController());
	const loaded = useAsyncOptions((text, { signal }) => load ? load(text, signal) : Promise.resolve([]));
	const [text, setText] = (0, import_react.useState)(null);
	const typed = (0, import_react.useRef)(text);
	const type = (next) => {
		typed.current = next;
		setText(next);
	};
	const query = text ?? "";
	const fetches = !!load && (query !== "" || !options);
	const status = fetches ? loaded.status : "idle";
	const shown = (!fetches ? options : query || status === "idle" ? loaded.items : void 0) ?? NONE;
	const items = (0, import_react.useMemo)(() => toItems(shown), [shown]);
	const [met] = (0, import_react.useState)(() => /* @__PURE__ */ new Map());
	(0, import_react.useMemo)(() => {
		for (const option of [...options ?? NONE, ...loaded.items]) met.set(option.value, option);
	}, [
		met,
		options,
		loaded.items
	]);
	const host = (0, import_react.useRef)(null);
	const waits = (0, import_react.useRef)(null);
	const chosen = () => controller.getValue();
	const setChosen = (value) => controller.setValue(value);
	/** Chooses the option of that name. Not when two have it: nothing is guessed. `last`: no more options are on their way. */
	const take = (text, filled, last) => {
		const word = tidy(text);
		if (!word) return false;
		const all = [...new Map([...options ?? NONE, ...loaded.items].map((o) => [o.value, o])).values()].filter((o) => !o.disabled);
		const named = all.filter((o) => same(o.label, word));
		const [hit, twin] = named.length || !filled ? named : all.filter((o) => same(o.value, word));
		const value = hit ? hit.value : filled && custom && last ? word : void 0;
		if (twin || value === void 0) return false;
		const now = chosen();
		if (!Array.isArray(now)) setChosen(value);
		else if (!now.includes(value) && now.length < max) setChosen([...now, value]);
		return true;
	};
	/** The browser has filled it in. UI SDK takes that for typing and opens the list, though the visitor is in another field. */
	const fill = (text, input) => {
		const wait = !take(text, true, !load) && !!load && text !== "";
		waits.current = wait ? {
			text,
			filled: true,
			value: chosen()
		} : null;
		controller.setOpen(false);
		if (wait) return;
		type(null);
		if (input.value !== controller.getQuery()) input.value = controller.getQuery();
	};
	/** The text as it is, of one's own (`custom`). While its options are on their way it waits: it may be the name of one. */
	const create = (text) => {
		if (load && loaded.status === "loading" && tidy(loaded.query) === tidy(text)) waits.current = {
			text: loaded.query,
			filled: true,
			own: true,
			value: chosen()
		};
		else setChosen(text);
	};
	(0, import_react.useEffect)(() => {
		const { current } = waits;
		if (!current || loaded.status === "loading") return;
		waits.current = null;
		const now = chosen();
		if ((loaded.status === "idle" || current.own) && loaded.query === current.text && (Array.isArray(now) || now === current.value)) take(current.text, current.filled, true);
		type(null);
	}, [
		loaded.status,
		loaded.query,
		loaded.items
	]);
	const reload = loaded.reload;
	return {
		/** What is typed, and null while the field shows what is chosen. */
		text,
		/** The same as a text: empty when nothing is typed. */
		query,
		/** The option of a value, if it has been met. */
		find: (value) => met.get(value),
		/** Chooses the text as it is: the row that `custom` adds. */
		create,
		/** Fetch again, after an error. */
		reload,
		/** Opens, reads and sets the Combobox from outside it. */
		controller,
		root: {
			controller,
			items,
			status,
			filter: fetches && status === "idle" ? false : "contains",
			itemToLabel: (value) => met.get(value)?.label ?? value,
			onQueryChange: (next, { reason }) => {
				const byHand = reason === "input-change";
				if (waits.current && (isLeft(reason) || reason === "imperative" || waits.current.own && reason === "item-press")) return;
				waits.current = null;
				if (byHand) queueMicrotask(() => {
					const input = host.current?.querySelector("input");
					if (input && !hasCaret(input)) fill(next, input);
				});
				type(byHand ? next : null);
				if (load && (byHand || next === "" && (reason === "item-press" || reason === "clear-press")) && (next || !options)) loaded.setQuery(next);
			},
			onOpenChange: (open, { reason }) => {
				const text = typed.current;
				if (!open) {
					if (text && isLeft(reason) && !take(text, false, true) && loaded.status === "loading" && loaded.query === text) waits.current = {
						text,
						filled: false,
						value: chosen()
					};
					if (!waits.current || Array.isArray(chosen())) type(null);
					return;
				}
				if (waits.current) type(waits.current = null);
				if (!load || options || typed.current || loaded.query === "" && loaded.status === "idle" && loaded.items.length) return;
				loaded.setQuery("");
				reload();
			}
		},
		field: {
			ref: host,
			onClick: (event) => {
				if (event.defaultPrevented || !(event.target instanceof Element) || event.target.closest("button, input")) return;
				controller.focus();
				controller.setOpen(true);
			}
		},
		input: {
			render: typedInput,
			onKeyDown: (event) => {
				if (event.key !== "Enter" || status !== "error" || !controller.isOpen() || event.defaultPrevented || isComposing(event)) return;
				event.preventDefault();
				reload();
			}
		}
	};
}
var COMBOBOX = {
	Content: ComboboxContent,
	List: ComboboxList,
	Item: ComboboxItem,
	Group: ComboboxGroup,
	GroupLabel: ComboboxGroupLabel,
	Empty: ComboboxEmpty
};
/** As many rows as stand in sight before the one that is chosen, which the list opens on as its last. */
var BEFORE = 6;
/** A row's place in the queue the rows arrive in. */
var placed = (i) => ({ "--glass-i": i });
/** A row of the list that is not an option of yours (`first`, `last`), as the options are. */
var LIST_ROW = `group/option ${ROW} data-[selected]:font-semibold`;
/** The check of a row that is chosen. It keeps its room, so nothing in the row moves for it. */
var ListCheck = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
	name: "check",
	className: "ms-auto opacity-0 transition-opacity duration-150 group-data-[checked]/option:opacity-100 group-data-[selected]/option:opacity-100"
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 298,
	columnNumber: 32
}, void 0);
/** The search over a list of Select's (`parts`), as GlassSelect has it: its `header`. `label` is its placeholder and its name. */
var GlassFieldListSearch = ({ label }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	"data-glass-item": "",
	style: placed(0),
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-10 items-center gap-2.5 px-3.5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
			name: "search",
			className: "opacity-60"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 304,
			columnNumber: 7
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectInput, {
			"aria-label": label,
			placeholder: label,
			autoComplete: "off",
			autoCorrect: "off",
			spellCheck: false,
			className: "h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px]"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 305,
			columnNumber: 7
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 5
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		className: "mx-3.5 mb-1.5 h-px bg-current/10"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 315,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 302,
	columnNumber: 3
}, void 0);
/**
* The list as it is while it is open. On its way back into the field it stays as it was, whatever
* the field's text has become; and it keeps the side it opened on when typing makes it shorter.
*/
function Held({ open, onSide, children }) {
	const list = (0, import_react.useRef)(null);
	const last = (0, import_react.useRef)(children);
	if (open) last.current = children;
	(0, import_react.useEffect)(() => onSide(open ? list.current?.parentElement?.dataset.side : void 0));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: list,
		"data-glass-list": "",
		className: "flex min-h-0 flex-col",
		children: last.current
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 332,
		columnNumber: 5
	}, this);
}
function GlassFieldList({ children, query: typed, chosen, first, last, header, footer, empty = "No results", loadingLabel = "Loading", errorLabel = "Could not load", retryLabel = "Retry", onRetry, parts = COMBOBOX, side = "bottom", tempo, surface }) {
	const { Content, List, Item, Group, GroupLabel, Empty } = parts;
	const popup = useGlassPopup({
		matchWidth: true,
		tempo,
		surface
	});
	const [field, setField] = (0, import_react.useState)(null);
	const anchor = (0, import_react.useMemo)(() => ({
		...popup,
		setTrigger: (canvas, ...rest) => {
			setField(glassHostOf(canvas));
			return popup.setTrigger(canvas, ...rest);
		}
	}), [popup]);
	const [held, setHeld] = (0, import_react.useState)();
	const option = (o, i, query) => {
		const name = matched(o.label, query);
		const second = o.description && matched(o.description, typeof name === "string" ? query : "");
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Item, {
			value: o.value,
			label: o.label,
			keywords: o.keywords,
			disabled: o.disabled,
			style: placed(i),
			className: `${LIST_ROW} ${second ? "h-13!" : ""}`,
			children: [
				o.icon,
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block truncate leading-5",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 381,
						columnNumber: 11
					}, this), second && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `block truncate text-[13px] leading-[18px] font-normal ${typeof second === "string" ? "opacity-60" : ""}`,
						children: second
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 382,
						columnNumber: 22
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 380,
					columnNumber: 9
				}, this),
				o.trailing && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ms-auto shrink-0 font-normal tabular-nums opacity-60 [&+svg]:ms-0",
					children: o.trailing
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 384,
					columnNumber: 24
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListCheck, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 385,
					columnNumber: 9
				}, this)
			]
		}, o.value, true, {
			fileName: _jsxFileName,
			lineNumber: 378,
			columnNumber: 7
		}, this);
	};
	const rows = ({ items, query = "" }) => {
		const text = typed ?? query;
		let i = first ? 1 : 0;
		const at = chosen == null ? -1 : items.flatMap((entry) => "type" in entry ? entry.items : entry).findIndex((o) => o.value === chosen) + i;
		const turn = (place) => Math.max(0, place - Math.max(0, at - BEFORE));
		return items.map((entry) => {
			if (!("type" in entry)) return option(entry, turn(i++), text);
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GroupLabel, {
				"data-glass-item": "",
				style: {
					...placed(turn(i)),
					"--glass-base": .55
				},
				className: GROUP_LABEL,
				children: entry.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 399,
				columnNumber: 11
			}, this), entry.items.map((o) => option(o, turn(i++), text))] }, `${entry.label} ${entry.items[0].value}`, true, {
				fileName: _jsxFileName,
				lineNumber: 398,
				columnNumber: 9
			}, this);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
		value: anchor,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 410,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Content, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		anchor: field,
		side: held ?? side,
		sideOffset: 12,
		className: `${LIST_SURFACE} flex ${OPENED_ROOM} w-(--anchor-width) max-w-[calc(100vw-1rem)] flex-col`,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 422,
			columnNumber: 13
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Held, {
			open: state.open,
			onSide: setHeld,
			children: [
				header,
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List, {
					ref: rowInSight,
					tabIndex: -1,
					className: `max-h-72 min-h-0 overflow-y-auto [overflow-anchor:none] overscroll-contain rounded-[18px] outline-none ${NO_BARS}${NAMED}`,
					children: [
						first,
						rows(state),
						last
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 426,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 431,
					columnNumber: 15
				}, this),
				state.status === "loading" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex h-10 shrink-0 items-center gap-2.5 px-3.5 opacity-60 transition-opacity duration-150 delay-150 starting:opacity-0",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "sm",
						label: ""
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 19
					}, this), loadingLabel]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 433,
					columnNumber: 17
				}, this),
				state.status === "error" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex min-h-10 shrink-0 items-center justify-between gap-3 ps-3.5 pe-1",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						role: "alert",
						className: "min-w-0 py-2.5 leading-5",
						children: errorLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 440,
						columnNumber: 19
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						tabIndex: -1,
						onClick: onRetry,
						children: retryLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 443,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 439,
					columnNumber: 17
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Empty, {
					className: "text-center text-sm opacity-60 not-empty:px-4 not-empty:py-6",
					children: state.status === "idle" ? empty : null
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 449,
					columnNumber: 15
				}, this),
				footer
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 423,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 421,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 411,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 409,
		columnNumber: 5
	}, this);
}
//#endregion
export { hasCaret as a, useFieldOptions as c, ComboboxChips as d, ComboboxClear as f, ComboboxTrigger as g, ComboboxSelectAll as h, ListCheck as i, Combobox as l, ComboboxInput as m, GlassFieldListSearch as n, placed as o, ComboboxCreate as p, LIST_ROW as r, toItems as s, GlassFieldList as t, ComboboxChip as u };
