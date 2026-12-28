import { P as sameValue, V as deriveFromOptions, a as readIn, c as slotIn, f as usePart, m as require_jsx_runtime } from "./use-primitive-DejIAsVb.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-value.js
var listFormats = /* @__PURE__ */ new Map();
function formatLabels(labels, { maxLabels, getMoreLabel } = {}, locale = "en-US") {
	if (maxLabels === void 0) return labels.join(", ");
	const shown = labels.length > maxLabels ? [...labels.slice(0, maxLabels), (getMoreLabel ?? ((count) => `${count} more`))(labels.length - maxLabels)] : labels;
	if (typeof Intl.ListFormat !== "function") return shown.join(", ");
	const joined = getMoreLabel ? locale : "en-US";
	let format = listFormats.get(joined);
	if (!format) listFormats.set(joined, format = new Intl.ListFormat(joined, { type: "conjunction" }));
	return format.format(shown);
}
function listOf(value) {
	return Array.isArray(value) ? value : value === null || value === void 0 ? [] : [value];
}
var holds = (memo, value) => Array.isArray(value) ? sameValue(memo.values, value) : memo.value === value;
function createValueSelection(config) {
	const { store, options, listbox, toKey, onDestroy } = config;
	let keysMemo;
	let labelsQueued = false;
	let learned = false;
	let lastLabels = [];
	let restoring;
	let stopWaiting;
	let filling = false;
	onDestroy(stopRestoring);
	deriveFromOptions({ store }, ["value", "initial"], (synced, state, next) => {
		if (synced.multiple === void 0 || synced.multiple === state.multiple) return;
		const shaped = (value) => synced.multiple ? listOf(value) : Array.isArray(value) ? value[0] ?? null : value;
		return {
			initial: shaped(state.initial),
			...next.value === void 0 && { value: shaped(state.value) }
		};
	});
	function memoFor(value) {
		const given = options();
		const { itemToValue } = given;
		const waiting = restoring?.value === value ? restoring : void 0;
		const memo = keysMemo?.restoring === waiting ? keysMemo : void 0;
		if (memo && memo.value === value && memo.options === given) return memo;
		if (memo && memo.itemToValue === itemToValue && holds(memo, value)) {
			memo.value = value;
			memo.options = given;
			return memo;
		}
		const values2 = [...listOf(value)];
		const keys2 = values2.map((item, index) => waiting?.keys.get(index) ?? toKey(item));
		return keysMemo = {
			value,
			options: given,
			itemToValue,
			values: values2,
			keys: keys2,
			set: new Set(keys2),
			restoring: waiting
		};
	}
	function stopRestoring() {
		stopWaiting?.();
		stopWaiting = restoring = void 0;
	}
	function fillArrived() {
		const current = restoring;
		if (!current) return;
		if (store.get().value !== current.value) return stopRestoring();
		const values2 = [...listOf(current.value)];
		const keys2 = new Map(current.keys);
		for (const [index, key] of current.keys) {
			const value2 = listbox.valueOf(key);
			if (value2 === void 0) continue;
			values2[index] = value2;
			keys2.delete(index);
		}
		if (keys2.size === current.keys.size) return;
		const value = Array.isArray(current.value) ? values2 : values2[0];
		if (keys2.size) restoring = {
			value,
			keys: keys2
		};
		else stopRestoring();
		filling = true;
		try {
			store.set({ value });
		} finally {
			filling = false;
		}
	}
	const values = () => memoFor(store.get().value).values;
	const keys = () => memoFor(store.get().value).keys;
	function isSelected(key, itemValue) {
		const equal = options().isItemEqualToValue;
		if (equal && itemValue !== void 0) return values().some((value) => equal(itemValue, value));
		return memoFor(store.get().value).set.has(key);
	}
	function labelOf(value) {
		const itemToLabel = options().itemToLabel;
		if (itemToLabel) return itemToLabel(value);
		const label = listbox.labelOf(toKey(value));
		if (label !== void 0) return label;
		return typeof value === "string" ? value : toKey(value);
	}
	function queueLabels() {
		if (labelsQueued) return;
		labelsQueued = true;
		queueMicrotask(() => {
			labelsQueued = false;
			store.set({ labels: listbox.labelsVersion() });
		});
	}
	const unlabeled = () => keys().filter((key) => listbox.labelOf(key) === void 0);
	return {
		values,
		keys,
		keysOf: (value) => memoFor(value).keys,
		isSelected,
		labelOf,
		labels() {
			const next = values().map(labelOf);
			if (next.length !== lastLabels.length || next.some((label, index) => label !== lastLabels[index])) lastLabels = next;
			return lastLabels;
		},
		queueLabels,
		learn(find) {
			if (options().itemToLabel) return false;
			const unmounted = new Set(keys().filter((key) => !listbox.element(key)));
			if (!unmounted.size) return false;
			const version = listbox.labelsVersion();
			for (const { value, label } of find(unmounted)) listbox.remember(toKey(value), label, value);
			const changed = listbox.labelsVersion() !== version;
			if (changed && learned) queueLabels();
			learned = true;
			return changed;
		},
		needsItems: (hasValueIcon) => unlabeled().length > 0 || hasValueIcon && keys().length > 0,
		toggled(key, itemValue) {
			if (!isSelected(key, itemValue)) return [...values(), itemValue];
			return values().filter((value) => toKey(value) !== key);
		},
		without: (key) => values().filter((value) => toKey(value) !== key),
		empty: () => store.get().multiple ? [] : null,
		restore(saved, write) {
			stopRestoring();
			let keys2 = [];
			try {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) keys2 = parsed;
			} catch {}
			const { multiple } = store.get();
			if (!multiple) keys2 = keys2.slice(0, 1);
			const waiting = /* @__PURE__ */ new Map();
			const found = keys2.map((key, index) => {
				const value2 = listbox.valueOf(key);
				if (value2 === void 0) waiting.set(index, key);
				return value2 ?? key;
			});
			const value = multiple ? found : found[0] ?? null;
			if (!waiting.size) return write(value);
			const request = {
				value,
				keys: waiting
			};
			restoring = request;
			write(value);
			if (restoring !== request) return;
			const held = store.get().value;
			if (!sameValue(held, value)) return stopRestoring();
			restoring = {
				value: held,
				keys: waiting
			};
			stopWaiting = store.subscribe(fillArrived);
		},
		stopRestoring,
		isFilling: () => filling
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/form-inputs.js
var import_jsx_runtime = require_jsx_runtime();
function FormInputs({ handle }) {
	const inputs = ({ value, ...input }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		...input,
		defaultValue: value
	}), handle.state.multiple && readIn(handle, () => handle.api.internal.serialized()).map((key) => {
		const { value: value2, ...hidden } = slotIn(handle, "value-input", {
			id: key,
			value: key
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			...hidden,
			defaultValue: value2
		}, key);
	})] });
	return usePart(handle, "form-input", {}, { render: inputs }, "textarea");
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/list-items.js
function ListItems({ items, parts, keyOf }) {
	const { Item, Group, GroupLabel, Separator } = parts;
	return items.map((entry, index) => {
		if (typeof entry === "string") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
			value: entry,
			children: entry
		}, entry);
		if ("type" in entry && entry.type === "separator") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}, `separator-${index}`);
		if ("type" in entry && entry.type === "group") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, { children: [entry.label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroupLabel, { children: entry.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItems, {
			items: entry.items,
			parts,
			keyOf
		})] }, `group-${entry.label ?? index}`);
		const { value, label, disabled, keywords } = entry;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
			value,
			label,
			disabled,
			...keywords && { keywords },
			children: label
		}, keyOf(value));
	});
}
//#endregion
export { listOf as a, formatLabels as i, FormInputs as n, createValueSelection as r, ListItems as t };
