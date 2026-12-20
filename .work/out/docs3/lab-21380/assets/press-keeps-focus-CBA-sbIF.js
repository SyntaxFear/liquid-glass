import { nt as warn } from "./use-primitive-DejIAsVb.js";
import { t as animateIn } from "./presence-Cx7BgBB4.js";
import { a as bindValueInput, d as hiddenInputStyle, g as nameFromLabels, h as labelsOf, p as isDisabled, r as bindInternals, x as valueMissingMessage } from "./form-BsPiX7lj.js";
import { a as isAfter, n as createOrder } from "./trusted-fmhufAZS.js";
import { n as idPart, r as openAttrs } from "./attrs-0kpTBztJ.js";
import { r as moveIndex, s as scrollToShow } from "./collection-C1b1s1N_.js";
import { t as isBrowser } from "./env-BNJVh5id.js";
import { l as isApple } from "./platform-CvsGJywT.js";
import { n as isTypeaheadKey, r as labelOf, t as createTypeahead } from "./typeahead-Beddo79X.js";
import { n as keyWhileBound } from "./bound-keys-ymtEjDSv.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
function itemKey(value, itemToValue) {
	if (value === null || value === void 0) return "";
	if (itemToValue) return itemToValue(value);
	if (typeof value === "string") return value;
	if (typeof value === "object") {
		const own = value.value ?? value.id;
		if (own !== void 0 && own !== null && typeof own !== "object") return String(own);
	}
	return String(value);
}
function toListItem(entry) {
	return typeof entry === "string" ? {
		value: entry,
		label: entry
	} : entry;
}
var isGroup = (entry) => typeof entry === "object" && "type" in entry && entry.type === "group";
var isSeparator = (entry) => typeof entry === "object" && "type" in entry && entry.type === "separator";
function flattenData(data, toKey) {
	const entries = [];
	data.forEach((entry, index) => {
		if (isSeparator(entry)) return;
		if (isGroup(entry)) {
			for (const child of entry.items) entries.push(entryOf(toListItem(child), toKey, `group-${index}`));
			return;
		}
		entries.push(entryOf(toListItem(entry), toKey));
	});
	return entries;
}
function entryOf(item, toKey, group) {
	return {
		key: toKey(item.value),
		value: item.value,
		label: item.label,
		keywords: item.keywords,
		disabled: !!item.disabled,
		group
	};
}
function revealInList(el, stop) {
	for (let node = el.parentElement; node; node = node.parentElement) {
		const style = getComputedStyle(node);
		if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight) {
			const top = el.getBoundingClientRect().top - node.getBoundingClientRect().top - node.clientTop + node.scrollTop;
			const before = parseFloat(style.scrollPaddingTop) || 0;
			const after = parseFloat(style.scrollPaddingBottom) || 0;
			const shown = scrollToShow(node.scrollTop, node.clientHeight, top, el.offsetHeight, before, after);
			const scrollTop = Math.min(shown, node.scrollHeight - node.clientHeight);
			if (scrollTop !== node.scrollTop) node.scrollTop = scrollTop;
			return;
		}
		if (node === stop) return;
	}
}
function createListboxEngine(config, filtering) {
	const { store } = config;
	const focusMode = typeof config.focus === "function" ? config.focus : () => config.focus;
	const registry = createOrder();
	const known = /* @__PURE__ */ new Map();
	const typeahead = createTypeahead();
	const pinned = /* @__PURE__ */ new Set();
	let dataMemo;
	let emptyMemo;
	let visibleMemo;
	let composedMemo;
	let labelsVersion = 0;
	let mountsVersion = 0;
	const memoOf = (items, memo) => {
		if (memo?.data === items) return memo;
		const flat = flattenData(items, config.toKey);
		return {
			data: items,
			flat,
			byKey: new Map(flat.map((entry) => [entry.key, entry]))
		};
	};
	function data() {
		const items = config.items();
		if (!items) return;
		return dataMemo = memoOf(items, dataMemo);
	}
	function emptySource() {
		const items = config.emptyItems?.();
		return items && (emptyMemo = memoOf(items, emptyMemo));
	}
	function emptyData() {
		if (!config.items() || !(config.showEmpty?.() ?? !config.query().trim())) return;
		return emptySource();
	}
	function dataEntry(key) {
		return data()?.byKey.get(key) ?? emptySource()?.byKey.get(key);
	}
	function visibleData() {
		const source = emptyData() ?? data();
		if (!source) return;
		const query = config.query();
		const filter = config.filter();
		const rank = config.rank?.() ?? false;
		if (visibleMemo?.data !== source.data || visibleMemo.query !== query || visibleMemo.filter !== filter || visibleMemo.rank !== rank) {
			const list = filtering.data(source.data, query, filter, { rank });
			visibleMemo = {
				data: source.data,
				query,
				filter,
				rank,
				list,
				flat: flattenData(list, config.toKey)
			};
		}
		return visibleMemo;
	}
	function warnIfShared(key, el) {
		const other = registry.get(key)?.el;
		if (!other || other === el || !other.isConnected) return;
		const slot = el.getAttribute("data-slot") ?? "";
		warn(`Two items have the value "${key}". Give each item its own value, or arrow keys skip one and choosing it picks the other.`, { component: slot.replace(/-item$/, "") || "listbox" });
	}
	function liveLabel(key, registered) {
		const meta = registered.meta();
		const label = meta.label ?? labelOf(registered.el);
		if (meta.pinned) return label;
		const previous = known.get(key);
		if (previous?.label !== label) {
			known.set(key, {
				...previous,
				label,
				value: meta.value
			});
			labelsVersion++;
		}
		return label;
	}
	function registeredEntry(key, registered) {
		const meta = registered.meta();
		return {
			key,
			value: meta.value,
			label: liveLabel(key, registered),
			keywords: meta.keywords,
			get disabled() {
				return !!registered.meta().disabled;
			},
			group: meta.group,
			pinned: meta.pinned
		};
	}
	const asked = /* @__PURE__ */ new Map();
	const shows = (key, meta) => !!data() || composedMatches(key, meta);
	function matches(key, meta) {
		asked.set(key, meta);
		return shows(key, meta);
	}
	function composedMatches(key, meta) {
		const registered = registry.get(key);
		const label = meta.label ?? (registered ? liveLabel(key, registered) : known.get(key)?.label) ?? (typeof meta.value === "string" ? meta.value : "");
		return filtering.matches({
			value: meta.value,
			label,
			keywords: meta.keywords
		}, config.query(), config.filter());
	}
	function dataEntries(flat) {
		if (!pinned.size) return flat;
		const first = flat.length ? registry.get(flat[0].key)?.el : void 0;
		const before = [];
		const after = [];
		for (const key of pinned) {
			const registered = registry.get(key);
			if (!registered?.el.isConnected) continue;
			(!!first?.isConnected && isAfter(registered.el, first) ? before : after).push(registeredEntry(key, registered));
		}
		return before.length || after.length ? [
			...before,
			...flat,
			...after
		] : flat;
	}
	function composedEntries() {
		const list = registry.list();
		const query = config.query();
		const filter = config.filter();
		if (composedMemo?.order === list && composedMemo.query === query && composedMemo.filter === filter && composedMemo.version === labelsVersion) return composedMemo.list;
		const result = list.map((registered) => registeredEntry(registered.key, registered)).filter((entry, index) => list[index].meta().pinned || composedMatches(entry.key, entry));
		composedMemo = {
			order: list,
			query,
			filter,
			version: labelsVersion,
			list: result
		};
		return result;
	}
	function entries() {
		const visible = visibleData();
		if (visible) return dataEntries(visible.flat);
		return composedEntries();
	}
	const disabled = (entry) => entry.disabled || !!config.blocked?.(entry);
	function find(key) {
		if (key === null) return;
		const fromData = dataEntry(key);
		if (fromData) return fromData;
		const registered = registry.get(key);
		if (registered) return registeredEntry(key, registered);
		const remembered = known.get(key);
		if (remembered) return {
			key,
			value: remembered.value,
			label: remembered.label,
			disabled: false
		};
	}
	function reveal(el, focus) {
		if (focusMode() === "real" && focus && config.active()) el.focus({ preventScroll: true });
		if (config.keepInView?.() !== false) revealInList(el, (config.scrollRoot ?? config.container)?.());
	}
	function highlight(key, { focus = true, event } = {}) {
		store.set({ highlighted: key });
		const list = entries();
		const index = key === null ? -1 : list.findIndex((entry) => entry.key === key);
		config.onHighlight?.(key, index, event);
		let last = list.length - 1;
		if (config.skipDisabled) while (last > 0 && list[last].disabled) last--;
		if (index !== -1 && index === last) config.onLastReached?.();
		if (key === null) return;
		const el = registry.get(key)?.el;
		if (el?.isConnected) reveal(el, focus);
	}
	function stepKey(step, { loop = config.loop() && Math.abs(Number(step)) === 1 } = {}) {
		const all = entries();
		const list = config.skipDisabled ? all.filter((entry) => !entry.disabled) : all;
		if (!list.length) return;
		const current = store.get().highlighted;
		const index = list.findIndex((entry) => entry.key === current);
		if (index !== -1 || typeof step !== "number") return list[moveIndex(index, step, list.length, loop)].key;
		const skipped = all.findIndex((entry) => entry.key === current);
		if (skipped !== -1) {
			const before = all.slice(0, skipped).filter((entry) => !entry.disabled).length;
			return list[moveIndex(step > 0 ? before - 1 : before, step, list.length, loop)].key;
		}
		return list[step > 0 ? 0 : list.length - 1].key;
	}
	function move(step, event) {
		const key = stepKey(step);
		if (key !== void 0) highlight(key, { event });
	}
	function search(char, from) {
		const list = entries().filter((entry) => !entry.pinned);
		const found = typeahead(char, list.map((entry) => disabled(entry) ? "" : entry.label), list.findIndex((entry) => entry.key === from));
		return found === -1 ? void 0 : list[found];
	}
	function focusLost(el) {
		const doc = el.ownerDocument;
		return !doc.activeElement || doc.activeElement === doc.body;
	}
	const moves = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(moved);
	function moved() {
		const key = store.get().highlighted;
		const el = key === null ? void 0 : registry.get(key)?.el;
		if (el?.isConnected && focusLost(el)) reveal(el, true);
	}
	function focusWhenMounted(key, el) {
		const shouldFocus = () => store.get().highlighted === key && config.active();
		if (focusMode() !== "real" || !shouldFocus() || el.ownerDocument.activeElement === el) return;
		queueMicrotask(() => {
			if (shouldFocus() && el.isConnected) reveal(el, true);
		});
	}
	function register(key, el, meta) {
		mountsVersion++;
		warnIfShared(key, el);
		const entry = {
			key,
			el,
			meta
		};
		const remove = registry.add(entry);
		const current = meta();
		if (current.pinned) pinned.add(key);
		else {
			const previous = known.get(key);
			if (current.label !== void 0 && previous?.label !== current.label) labelsVersion++;
			known.set(key, {
				...previous,
				label: current.label ?? previous?.label ?? "",
				value: current.value,
				keywords: current.keywords,
				group: current.group
			});
		}
		queueMicrotask(() => {
			if (registry.get(key) !== entry || !entry.el.isConnected) return;
			liveLabel(key, entry);
			if (entry.el.parentNode) moves?.observe(entry.el.parentNode, { childList: true });
		});
		config.onRegister?.(key);
		focusWhenMounted(key, el);
		return () => {
			if (registry.get(key) !== entry) return;
			remove();
			mountsVersion++;
			pinned.delete(key);
			if (!registry.size()) moves?.disconnect();
			config.onRegister?.(key);
			queueMicrotask(() => left(key, el));
		};
	}
	function left(key, el) {
		if (registry.get(key) || dataEntry(key) || store.get().highlighted !== key) return;
		store.set({ highlighted: null });
		config.onHighlight?.(null, -1);
		if (focusMode() === "real" && config.active() && focusLost(el)) config.container?.()?.focus({ preventScroll: true });
	}
	return {
		entries,
		visibleData,
		dataItems: () => data()?.flat,
		find,
		disabled,
		isItemDisabled: (key) => !!find(key)?.disabled,
		highlight,
		move,
		stepKey,
		firstEnabled: () => entries().find((entry) => !entry.pinned && !disabled(entry))?.key,
		search,
		register,
		typing: () => typeahead.active(),
		resetTyping: () => typeahead.reset(),
		labelOf(key) {
			const fromData = dataEntry(key);
			if (fromData) return fromData.label;
			const registered = registry.get(key);
			if (registered) return liveLabel(key, registered);
			return known.get(key)?.label;
		},
		valueOf(key) {
			const fromData = dataEntry(key);
			if (fromData) return fromData.value;
			return registry.get(key)?.meta().value ?? known.get(key)?.value;
		},
		matches,
		listing(more) {
			const listing = {};
			let size;
			const shown = !data() && !!config.query().trim() ? new Set(composedEntries().map((entry) => entry.key)) : void 0;
			const add = (key, item, latest) => {
				if (typeof listing[key] === "string") return;
				const registered = registry.get(key);
				const meta = latest ? item : registered?.meta() ?? item;
				let entry = !shown || shown.has(key) || !registered?.el.isConnected && composedMatches(key, meta) ? "" : "-";
				if (meta.index !== void 0) entry += size ??= entries().length;
				if (more) entry += more(key, meta.value);
				listing[key] = entry;
			};
			for (const [key, item] of asked) add(key, item, true);
			for (const [key, item] of known) add(key, item, false);
			for (const entry of data()?.flat ?? []) add(entry.key, entry, false);
			for (const entry of emptySource()?.flat ?? []) add(entry.key, entry, false);
			return listing;
		},
		listingInputs: () => [
			config.items() ? pinned.size : mountsVersion,
			config.items() ? 0 : labelsVersion,
			config.query(),
			config.filter(),
			config.items(),
			config.emptyItems?.(),
			config.showEmpty?.(),
			config.rank?.()
		],
		selectable(group) {
			const keys = [];
			for (const entry of entries()) {
				if (entry.pinned || entry.disabled) continue;
				if (group !== void 0 && (registry.get(entry.key)?.meta().group ?? entry.group) !== group) continue;
				keys.push(entry.key);
			}
			return keys;
		},
		count() {
			let count = 0;
			for (const entry of entries()) if (!entry.pinned) count++;
			return count;
		},
		groupMatches(group) {
			if (data()) return true;
			return registry.list().some((registered) => registered.meta().group === group && composedMatches(registered.key, registered.meta()));
		},
		element: (key) => registry.get(key)?.el,
		labelsVersion: () => labelsVersion,
		remember(key, label, value, keywords) {
			const current = known.get(key);
			const words = current?.keywords;
			const sameText = current?.label === label && (!keywords || words?.length === keywords.length && keywords.every((word, index) => word === words[index]));
			if (current && sameText) {
				if (current.value !== value) known.set(key, {
					...current,
					value
				});
				return;
			}
			known.set(key, {
				...current,
				label,
				value,
				...keywords && { keywords }
			});
			labelsVersion++;
		}
	};
}
var highlightable = (listbox, key) => listbox.entries().find((entry) => entry.key === key && !entry.pinned && !listbox.disabled(entry));
function highlightFromCode(listbox, key, current) {
	if (key === current || key !== null && !highlightable(listbox, key)) return false;
	listbox.highlight(key);
	return true;
}
function highlightedValue(listbox, key) {
	const entry = listbox.find(key);
	return entry && !entry.pinned ? entry.value ?? null : null;
}
var pagedElsewhere = /* @__PURE__ */ new WeakSet();
function listStep(event, { apple }) {
	const { key } = event;
	if (key === "ArrowDown") return event.metaKey ? "last" : 1;
	if (key === "ArrowUp") return event.metaKey ? "first" : -1;
	if (key === "PageDown") return 10;
	if (key === "PageUp") return -10;
	const emacs = apple && event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
	if (emacs && key === "n") return 1;
	if (emacs && key === "p") return -1;
}
function listKeyDown(event, { listbox, highlighted, choose, focusInput }) {
	const step = event.key === "Home" ? "first" : event.key === "End" ? "last" : listStep(event, { apple: isApple() });
	if (step !== void 0) {
		event.preventDefault();
		return listbox.move(step, event);
	}
	if (event.key === "Enter" || event.key === " ") {
		event.preventDefault();
		if (highlighted === null) return;
		const el = listbox.element(highlighted);
		if (event.key === "Enter" && el?.matches("a[href]")) return el.click();
		return choose(highlighted, event);
	}
	if (isTypeaheadKey(event)) focusInput();
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
var noItems = [];
var listStepKeys = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
];
var isLocked = (state) => isDisabled(state) || state.readOnly;
var formAttrs = (state) => ({
	"data-disabled": isDisabled(state) ? "" : void 0,
	"data-readonly": state.readOnly ? "" : void 0,
	"data-required": state.required ? "" : void 0
});
function stashContent(el, shown, subscribe) {
	const stash = el.ownerDocument.createDocumentFragment();
	const write = () => {
		if (shown() && stash.childNodes.length) el.append(stash);
		else if (!shown() && el.childNodes.length) stash.append(...Array.from(el.childNodes));
	};
	write();
	const unsubscribe = subscribe(write);
	return () => {
		unsubscribe();
		if (stash.childNodes.length) el.append(stash);
	};
}
function warnIfUnnamed(el, message, from, named = () => false) {
	if (!isBrowser) return;
	setTimeout(() => {
		if (!el.isConnected || named() || el.getAttribute("aria-labelledby") || el.getAttribute("aria-label") || labelsOf(el).length) return;
		warn(message, from);
	}, 300);
}
function positionAttrs(index, listbox) {
	if (index === void 0) return {};
	return {
		"aria-posinset": String(index + 1),
		"aria-setsize": String(listbox.entries().length)
	};
}
function registerItem(el, { api, key, props }) {
	return api.internal.listbox.register(key, el, () => {
		const latest = api.internal.itemProps(key) ?? props;
		return {
			value: latest.value,
			label: latest.label,
			keywords: latest.keywords,
			disabled: latest.disabled,
			group: latest.group,
			index: latest.index
		};
	});
}
function bindItem(el, { api, key, props }) {
	const unregister = registerItem(el, {
		api,
		key,
		props
	});
	if (api.internal.selection.isSelected(key, props.value)) api.internal.selection.queueLabels();
	return unregister;
}
function optionGroupPart() {
	return {
		props: { id: "id" },
		role: "group",
		attrs: (state, { id, key, api }) => ({
			"aria-labelledby": groupLabelledBy(state, id, key),
			hidden: api.internal.listbox.groupMatches(key) ? void 0 : ""
		})
	};
}
var groupLabelledBy = (state, id, group) => state.groupLabels.includes(group) ? `${id}-group-${idPart(group)}` : void 0;
function optionSeparatorPart() {
	return {
		role: "none",
		attrs: (state, { api }) => ({
			"aria-hidden": "true",
			hidden: api.internal.filterQuery() && !state.items ? "" : void 0
		})
	};
}
function emptyPart() {
	const isEmpty = (state, api) => api.internal.isEmpty(state);
	return {
		props: { stash: "boolean" },
		state: (state, { api }) => ({
			loading: state.status === "loading",
			empty: isEmpty(state, api),
			query: state.query
		}),
		role: "status",
		attrs: (state, { api }) => ({
			"aria-live": "polite",
			"aria-atomic": "true",
			"data-empty": isEmpty(state, api) ? "" : void 0,
			"data-loading": state.status === "loading" ? "" : void 0
		}),
		bind(el, { api, store, props }) {
			if (props.stash) return stashContent(el, () => isEmpty(store.get(), api), store.subscribe);
		}
	};
}
function statusPart() {
	return {
		state: (state, { api }) => ({
			status: state.status,
			loading: state.status === "loading",
			count: api.internal.itemCount()
		}),
		role: "status",
		attrs: (state) => ({
			"aria-live": "polite",
			"aria-atomic": "true",
			"data-loading": state.status === "loading" ? "" : void 0
		})
	};
}
function rootPart({ focusOnSelfClick }) {
	return {
		attrs: (state) => ({
			...formAttrs(state),
			...openAttrs(state.open)
		}),
		bind: (el, context) => bindFormRoot(el, context, { focusOnSelfClick })
	};
}
function bindFormRoot(el, { api, store }, { focusOnSelfClick }) {
	const { selection } = api.internal;
	const unbind = bindInternals(el, {
		value: () => {
			const keys = selection.keys();
			return store.get().multiple ? keys : keys[0] ?? null;
		},
		name: () => store.get().name,
		state: () => JSON.stringify(selection.keys()),
		restore: api.internal.restore,
		valueMissing: () => store.get().required && selection.keys().length === 0,
		message: () => valueMissingMessage("select"),
		anchor: api.internal.controlElement,
		focus: api.focus,
		reset: api.internal.reset,
		disabled: api.internal.setFormDisabled,
		subscribe: store.subscribe
	});
	let unname = () => {};
	queueMicrotask(() => {
		const control = api.internal.controlElement();
		if (control) unname = nameFromLabels(el, control);
	});
	const onClick = (event) => {
		if (event.target === el) api.focus();
	};
	if (focusOnSelfClick) el.addEventListener("click", onClick);
	return () => {
		unbind();
		unname();
		el.removeEventListener("click", onClick);
	};
}
function hiddenInputPart(slot) {
	return {
		attrs: (state, { id, api }) => {
			const keys = api.internal.selection.keysOf(state.value);
			return {
				id: `${id}-${slot}`,
				name: state.multiple ? void 0 : state.name,
				value: state.multiple ? keys.join(",") : keys[0] ?? "",
				form: state.form,
				autocomplete: state.autoComplete,
				required: state.required ? "" : void 0,
				disabled: state.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: hiddenInputStyle
			};
		},
		bind: (el, { api, store }) => bindValueInput(el, {
			value: () => {
				const keys = api.internal.selection.keys();
				return store.get().multiple ? keys.join(",") : keys[0] ?? "";
			},
			subscribe: store.subscribe,
			focus: api.focus,
			autofill: api.internal.autofill,
			reset: api.internal.reset,
			disabled: api.internal.setFormDisabled
		})
	};
}
function valueInputPart() {
	return {
		props: { value: "string" },
		attrs: (state, { props }) => ({
			type: "hidden",
			name: state.name,
			value: props.value,
			form: state.form,
			disabled: isDisabled(state) ? "" : void 0
		})
	};
}
function itemIndicatorPart() {
	return {
		props: {
			item: {
				kind: "string",
				from: "item.value",
				required: true
			},
			keepMounted: "boolean",
			id: "id"
		},
		present: (state, { props, api }) => !!props.keepMounted || api.internal.selection.isSelected(props.item),
		state: (state, { props, api }) => ({ selected: api.internal.selection.isSelected(props.item) }),
		attrs: (state, { props, api }) => ({
			"aria-hidden": "true",
			"data-selected": api.internal.selection.isSelected(props.item) ? "" : void 0
		}),
		bind: (el, { api, props }) => api.internal.selection.isSelected(props.item) ? animateIn(el) : void 0
	};
}
function groupLabelPart() {
	return {
		props: {
			id: {
				kind: "string",
				from: "group.id",
				required: true
			},
			group: {
				kind: "string",
				from: "group.id",
				required: true
			}
		},
		attrs: (state, { id, props }) => ({ id: `${id}-group-${idPart(props.group)}` }),
		bind: (el, { store, props }) => keyWhileBound(store, "groupLabels", props.group)
	};
}
function arrowPart() {
	return {
		state: (state) => ({ open: state.open }),
		attrs: (state) => ({
			"aria-hidden": "true",
			...openAttrs(state.open)
		}),
		bind(_, { api }) {
			api.internal.popup.checkPlacement();
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
var fields = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function holdFocus(event, { el }) {
	const field = event.target.closest(fields);
	if (field && !field.contains(el ?? null)) return;
	event.preventDefault();
}
var pressKeepsFocus = {
	pointerdown: holdFocus,
	mousedown: holdFocus
};
//#endregion
export { highlightable as A, warnIfUnnamed as C, createListboxEngine as D, pagedElsewhere as E, revealInList as F, toListItem as I, isGroup as M, isSeparator as N, flattenData as O, itemKey as P, valueInputPart as S, listStep as T, positionAttrs as _, bindItem as a, stashContent as b, groupLabelPart as c, isLocked as d, itemIndicatorPart as f, optionSeparatorPart as g, optionGroupPart as h, bindFormRoot as i, highlightedValue as j, highlightFromCode as k, groupLabelledBy as l, noItems as m, pressKeepsFocus as n, emptyPart as o, listStepKeys as p, arrowPart as r, formAttrs as s, holdFocus as t, hiddenInputPart as u, registerItem as v, listKeyDown as w, statusPart as x, rootPart as y };
