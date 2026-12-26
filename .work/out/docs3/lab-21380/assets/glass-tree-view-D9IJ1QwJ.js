import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { P as sameValue, U as createController, V as deriveFromOptions, a as readIn, f as usePart, m as require_jsx_runtime, n as createParts, nt as warn, p as usePrimitive, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { C as watchFormDisabled, p as isDisabled } from "./form-BsPiX7lj.js";
import { i as inDocumentOrder } from "./trusted-fmhufAZS.js";
import { n as idPart, r as openAttrs, t as checkedAttrs } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { n as CheckboxPlain } from "./Checkbox-Dy3cCi1M.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { l as isApple } from "./platform-CvsGJywT.js";
import { n as isTypeaheadKey, r as labelOf, t as createTypeahead } from "./typeahead-Beddo79X.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { n as isPromise, t as announcePending } from "./action-B_LDj0Sq.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { G as TONE, Ot as still, R as ROW_CORNERS, St as placed, V as SLIDE, Vt as useValue, f as FRAMED, g as Glyph, w as LIST_ROWS } from "./glass-parts-DyUxHPok.js";
import { i as stateAndRenders, n as bindPanel, r as hiddenAttrs } from "./panel-BwFKRBTo.js";
import { l as followGlass, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { r as slideMark, s as createSelection } from "./glass-listbox-DnQ1YnyE.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { t as createFocusRecovery } from "./focus-recovery-BYGag6qh.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as hasChild } from "./children-Dghn9sCb.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { a as SLACK, t as GLASS } from "./glass-sortable-list-CjEZJ4-I.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/tree-collection.js
function createTreeCollection(nodes) {
	const entries = /* @__PURE__ */ new Map();
	const roots = [];
	for (const node of nodes) {
		if (entries.has(node.key)) continue;
		entries.set(node.key, {
			parent: node.parent,
			children: [],
			branch: !!node.branch,
			index: 0
		});
	}
	for (const [key, entry] of entries) {
		const parent2 = entry.parent === null ? void 0 : entries.get(entry.parent);
		if (!parent2) entry.parent = null;
		entry.index = (parent2 ? parent2.children : roots).push(key);
	}
	const none = [];
	const children = (key) => key === null ? roots : entries.get(key)?.children ?? none;
	const parent = (key) => entries.get(key)?.parent ?? null;
	function ancestors(key) {
		const found = [];
		for (let up = parent(key); up !== null; up = parent(up)) found.unshift(up);
		return found;
	}
	function walk(key, enter, into) {
		for (const child of children(key)) {
			into.push(child);
			if (enter(child)) walk(child, enter, into);
		}
		return into;
	}
	let lastExpanded;
	let lastVisible = none;
	return {
		/** How many nodes the tree has. */
		size: entries.size,
		/** Whether the tree has a node with this key. */
		has: (key) => entries.has(key),
		/** The key of the node `key` is nested in, or `null` at the top level. */
		parent,
		/** The keys of a node's children in order, or of the top-level nodes for `null`. */
		children,
		/** Whether a node has children, or was listed as a branch. */
		isBranch: (key) => {
			const entry = entries.get(key);
			return !!entry && (entry.branch || entry.children.length > 0);
		},
		/** A node's depth: 1 at the top level, as `aria-level` counts. */
		level: (key) => ancestors(key).length + 1,
		/** A node's place among its siblings, both counted from 1, as `aria-posinset` and `aria-setsize` count. */
		position(key) {
			const entry = entries.get(key);
			if (!entry) return {
				index: 0,
				size: 0
			};
			return {
				index: entry.index,
				size: children(entry.parent).length
			};
		},
		/** The keys of a node's ancestors, outermost first. */
		ancestors,
		/** The keys of every node under `key`, in order. */
		descendants: (key) => walk(key, () => true, []),
		/** Every key in order, parents before their children. */
		keys: () => walk(null, () => true, []),
		/**
		* The keys that show when only the branches in `expanded` are open: the
		* top-level nodes, and the children of every expanded branch whose
		* ancestors are expanded too, in order. Kept while `expanded` holds the
		* same keys, even when it's the same array changed in place.
		*/
		visible(expanded) {
			if (lastExpanded && sameValue(lastExpanded, expanded)) return lastVisible;
			const open = new Set(expanded);
			lastExpanded = [...expanded];
			return lastVisible = walk(null, (key) => open.has(key), []);
		}
	};
}
function treeDataNodes(items) {
	const nodes = [];
	const add = (list, parent) => {
		for (const item of list) {
			nodes.push({
				key: item.value,
				parent,
				branch: item.children !== void 0,
				item
			});
			if (item.children) add(item.children, item.value);
		}
	};
	add(items, null);
	return nodes;
}
function treeFromPaths(paths) {
	const top = [];
	const folders = /* @__PURE__ */ new Map();
	const folder = (path, label, into) => {
		let children = folders.get(path);
		if (!children) {
			folders.set(path, children = []);
			into.push({
				value: path,
				label,
				children
			});
		}
		return children;
	};
	for (const path of paths) {
		const segments = path.split("/");
		const isFolder = segments.at(-1) === "";
		if (isFolder) segments.pop();
		let into = top;
		let prefix = "";
		segments.forEach((segment, index) => {
			prefix = prefix ? `${prefix}/${segment}` : segment;
			if (index < segments.length - 1 || isFolder) into = folder(prefix, segment, into);
			else if (!into.some((item) => item.value === prefix)) into.push({
				value: prefix,
				label: segment
			});
		});
	}
	const foldersFirst = (items) => [...items.filter((item) => item.children), ...items.filter((item) => !item.children)].map((item) => item.children ? {
		...item,
		children: foldersFirst(item.children)
	} : item);
	return foldersFirst(top);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/tree-checked.js
var isLeaf = (tree, key) => tree.children(key).length === 0;
function checkedLeaves(tree, value) {
	const leaves = /* @__PURE__ */ new Set();
	for (const key of value) {
		if (!tree.has(key)) continue;
		if (isLeaf(tree, key)) leaves.add(key);
		else for (const below of tree.descendants(key)) if (isLeaf(tree, below)) leaves.add(below);
	}
	return leaves;
}
function treeCheckedStates(tree, value, strategy = "leaf") {
	const states = /* @__PURE__ */ new Map();
	if (strategy === "independent") {
		for (const key of value) states.set(key, true);
		return (key) => states.get(key) ?? false;
	}
	const leaves = checkedLeaves(tree, value);
	const count = (key) => {
		if (isLeaf(tree, key)) {
			const checked2 = leaves.has(key);
			if (checked2) states.set(key, true);
			return [1, checked2 ? 1 : 0];
		}
		let total = 0;
		let checked = 0;
		for (const child of tree.children(key)) {
			const [childTotal, childChecked] = count(child);
			total += childTotal;
			checked += childChecked;
		}
		if (checked) states.set(key, checked === total ? true : "indeterminate");
		return [total, checked];
	};
	for (const root of tree.children(null)) count(root);
	return (key) => states.get(key) ?? false;
}
function report(tree, leaves, strategy) {
	const state = treeCheckedStates(tree, [...leaves], "leaf");
	const keys = tree.keys();
	if (strategy === "leaf") return keys.filter((key) => leaves.has(key));
	if (strategy === "branch") return keys.filter((key) => state(key) === true);
	return keys.filter((key) => {
		if (state(key) !== true) return false;
		const parent = tree.parent(key);
		return parent === null || state(parent) !== true;
	});
}
function toggleTreeChecked(tree, value, key, { strategy = "leaf", checkable = () => true } = {}) {
	if (!checkable(key)) return [...value];
	if (strategy === "independent") return value.includes(key) ? value.filter((checked) => checked !== key) : [...value, key];
	const leaves = checkedLeaves(tree, value);
	const below = isLeaf(tree, key) ? [key] : tree.descendants(key).filter((node) => isLeaf(tree, node));
	const depth = tree.ancestors(key).length + 1;
	const affected = below.filter((leaf) => checkable(leaf) && tree.ancestors(leaf).slice(depth).every((node) => checkable(node)));
	const check = !affected.every((leaf) => leaves.has(leaf));
	for (const leaf of affected) if (check) leaves.add(leaf);
	else leaves.delete(leaf);
	return report(tree, leaves, strategy);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/tree/tree-api.js
var sameChecks = (a, b) => {
	const keys = Object.keys(a);
	return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]);
};
var toKeys = (value) => Array.isArray(value) ? value : value == null ? [] : [value];
var defaultAnnouncement = ({ type, label }) => type === "expanded" ? "Expanded" : type === "collapsed" ? "Collapsed" : type === "loading" ? "Loading" : `Couldn't load ${label}.`;
function treeApiBody(context) {
	const { id, store, options } = context;
	announcePending(context, () => store.get().pending.length > 0);
	const change = createChange(context);
	const typeahead = createTypeahead();
	const itemProps = (key) => context.props("item", key);
	const itemElement = (key) => key == null ? void 0 : context.element("item", key);
	const built = /* @__PURE__ */ new WeakMap();
	function fromData() {
		const { items, paths } = store.get();
		const next = items ?? paths;
		if (!next) return;
		let data = built.get(next);
		if (!data) {
			const list = items ?? treeFromPaths(paths);
			const nodes = treeDataNodes(list);
			data = {
				items: list,
				tree: createTreeCollection(nodes),
				byKey: new Map(nodes.map((node) => [node.key, node.item]))
			};
			built.set(next, data);
		}
		return data;
	}
	let composed;
	let composedAt = -1;
	function fromParts(version = store.get().version) {
		if (composed && composedAt === version) return composed;
		composedAt = version;
		const bound = elements(context, "item");
		const keys = new Set(bound.map((entry) => entry.key));
		const nodes = bound.map(({ key, props }) => ({
			key,
			parent: props.parent ?? null,
			branch: props.branch
		}));
		for (const part of context.parts()) if (part.slot === "item" && !keys.has(part.key)) {
			const props = part.props;
			nodes.push({
				key: part.key,
				parent: props.parent ?? null,
				branch: props.branch
			});
		}
		return composed = createTreeCollection(nodes);
	}
	const shape = () => fromData()?.tree ?? fromParts();
	function parentOf(key) {
		const known = fromData();
		return known ? known.tree.parent(key) : itemProps(key)?.parent ?? null;
	}
	function ancestors(key) {
		const found = [];
		const seen2 = /* @__PURE__ */ new Set([key]);
		for (let up = parentOf(key); up !== null && !seen2.has(up); up = parentOf(up)) {
			seen2.add(up);
			found.unshift(up);
		}
		return found;
	}
	const isBranch = (key, props = itemProps(key)) => props?.branch ?? fromData()?.tree.isBranch(key) ?? false;
	function isDisabled(state, key, props = itemProps(key)) {
		return state.disabled || state.formDisabled || !!props?.disabled || !!fromData()?.byKey.get(key)?.disabled;
	}
	let openFor;
	let open = /* @__PURE__ */ new Set();
	function shows(key, expanded) {
		if (expanded !== openFor) open = new Set(openFor = expanded);
		return ancestors(key).every((ancestor) => open.has(ancestor));
	}
	const focusable = (state, item) => shows(item.key, state.expanded) && (state.focusableWhenDisabled || !isDisabled(state, item.key, item.props));
	const preferredKey = (state) => state.current ?? state.selected[0] ?? null;
	const roving = createRovingFocus(context, {
		slot: "item",
		key: "active",
		disabled: (item) => isDisabled(store.get(), item.key, item.props),
		focusable: (item) => focusable(store.get(), item),
		preferred: (item) => {
			const state = store.get();
			return state.current === item.key || state.selected.includes(item.key);
		},
		claims: (state, item) => {
			if (!focusable(state, item) || isDisabled(state, item.key, item.props)) return false;
			const preferred = preferredKey(state);
			const known = fromData();
			if (preferred === null || known && !(known.tree.has(preferred) && shows(preferred, state.expanded))) return true;
			return item.key === preferred;
		},
		move: (event, { from, items }) => {
			wanted = moveTarget(event, from.key, dataKeys() ?? items.map((item) => item.key));
			return wanted;
		},
		onItemsChange: () => focusLandedChild()
	});
	function dataKeys() {
		const state = store.get();
		return fromData()?.tree.visible(state.expanded).filter((key) => state.focusableWhenDisabled || !isDisabled(state, key));
	}
	const visibleKeys = () => dataKeys() ?? roving.items().map((item) => item.key);
	let wanted;
	function moveTarget(event, from, keys) {
		const index = keys.indexOf(from);
		if (event.key === "ArrowDown") return keys[index + 1];
		if (event.key === "ArrowUp") return index > 0 ? keys[index - 1] : void 0;
		if (event.key === "Home") return keys[0];
		if (event.key === "End") return keys.at(-1);
	}
	const selection = createSelection(context, {
		key: "selected",
		set: (keys, details) => setValue(store.get().mode === "multiple" ? keys : keys[0] ?? null, details),
		order: visibleKeys,
		multiple: () => store.get().mode === "multiple",
		selectable: (key) => store.get().mode !== "none" && !isDisabled(store.get(), key)
	});
	function setValue(value, why) {
		return change("value", value, why);
	}
	const recovery = createFocusRecovery({ fallback: ({ key }) => {
		const { expanded } = store.get();
		const path = ancestors(key);
		const collapsed = path.find((ancestor) => !expanded.includes(ancestor));
		return itemElement(collapsed ?? path.at(-1)) ?? roving.items().find((item) => item.key !== key)?.el;
	} });
	function checksFor(state) {
		if (!state.checkable) return {};
		const tree = fromData()?.tree ?? fromParts(state.version);
		const read = treeCheckedStates(tree, state.checked, state.checkStrategy);
		const checks = {};
		for (const key of tree.keys()) {
			const checked = read(key);
			if (checked) checks[key] = checked;
		}
		for (const key of state.checked) if (!tree.has(key)) checks[key] = true;
		return checks;
	}
	function followUp(before, state) {
		const patch = {};
		if (state.value !== before.value) patch.selected = toKeys(state.value);
		if ((state.checkable || before.checkable) && (state.checked !== before.checked || state.checkable !== before.checkable || state.checkStrategy !== before.checkStrategy || state.items !== before.items || state.paths !== before.paths || state.version !== before.version)) {
			const checks = checksFor(state);
			if (!sameChecks(checks, state.checks)) patch.checks = checks;
		}
		if (state.expanded !== before.expanded) {
			const closed = before.expanded.filter((key) => !state.expanded.includes(key) && context.element("group", key));
			patch.exiting = [.../* @__PURE__ */ new Set([...state.exiting.filter((key) => !state.expanded.includes(key)), ...closed])];
		}
		return patch;
	}
	deriveFromOptions(context, ["value", "selected"], (synced, state, next) => {
		const several = synced.mode === "multiple";
		if (synced.mode === void 0 || several === (state.mode === "multiple")) return;
		if (next.value !== void 0) return;
		const value = several ? toKeys(state.value) : toKeys(state.value)[0] ?? null;
		return {
			value,
			selected: toKeys(value)
		};
	});
	deriveFromOptions(context, [
		"selected",
		"checks",
		"exiting"
	], (synced, state) => followUp(state, {
		...state,
		...synced
	}));
	let seen = store.get();
	function derive() {
		const state = store.get();
		const before = seen;
		seen = state;
		store.set(followUp(before, state));
		const dataArrived = !(before.items ?? before.paths) && !!(state.items ?? state.paths);
		if (state.current !== null && (state.current !== before.current || dataArrived)) revealCurrent(state.current);
	}
	context.onDestroy(store.subscribe(derive));
	function revealCurrent(current) {
		const known = fromData();
		const path = known ? known.tree.has(current) ? known.tree.ancestors(current) : [] : ancestors(current);
		const { expanded } = store.get();
		const hidden = path.filter((ancestor) => !expanded.includes(ancestor));
		if (hidden.length) setExpanded([...expanded, ...hidden], { reason: "imperative" });
	}
	{
		const state = store.get();
		const first = { selected: toKeys(state.value) };
		const known = fromData();
		if (known && state.current !== null && options().expanded === void 0 && known.tree.has(state.current)) first.expanded = [.../* @__PURE__ */ new Set([...state.expanded, ...known.tree.ancestors(state.current)])];
		store.set(first);
		store.set({ checks: checksFor(store.get()) });
		seen = store.get();
	}
	if (store.get().checkable && store.get().mode !== "none") warn("has checkboxes and a selection, so items are both checked and selected. Pass `mode=\"none\"` unless both mean something.", {
		component: "tree",
		id
	});
	let bumpQueued = false;
	function bump() {
		if (bumpQueued) return;
		bumpQueued = true;
		queueMicrotask(() => {
			bumpQueued = false;
			store.set({ version: store.get().version + 1 });
		});
	}
	const byParent = /* @__PURE__ */ new Map();
	const boundParent = /* @__PURE__ */ new WeakMap();
	const orders = /* @__PURE__ */ new Map();
	let movedParents = /* @__PURE__ */ new Set();
	function bumpSiblings(parent) {
		if (!movedParents.size) queueMicrotask(() => {
			const parents = movedParents;
			movedParents = /* @__PURE__ */ new Set();
			const siblings = { ...store.get().siblings };
			for (const key of parents) siblings[key] = (siblings[key] ?? 0) + 1;
			store.set({ siblings });
		});
		movedParents.add(parent);
	}
	function siblingOrder(parent, revision) {
		const known = orders.get(parent);
		if (known && known.revision === revision) return known;
		const entries = [...byParent.get(parent) ?? []].flatMap((key) => {
			const el = itemElement(key);
			return el?.isConnected ? [{
				key,
				el
			}] : [];
		});
		const sorted = inDocumentOrder(entries);
		const order = {
			revision,
			index: new Map(sorted.map((entry, index) => [entry.key, index + 1])),
			size: sorted.length
		};
		orders.set(parent, order);
		return order;
	}
	const labelText = (key) => {
		const label = context.element("label", key);
		if (label) return labelOf(label);
		return itemProps(key)?.label ?? fromData()?.byKey.get(key)?.label ?? key;
	};
	function say(type, key) {
		if ((type === "expanded" || type === "collapsed") && !isApple()) return;
		const text = (options().announcement ?? defaultAnnouncement)({
			type,
			value: key,
			label: labelText(key)
		});
		if (text) announce(text);
	}
	const deep = /* @__PURE__ */ new Set();
	let deepAll = false;
	let deepWhy = { reason: "imperative" };
	const inDeep = (key) => deepAll || ancestors(key).some((ancestor) => deep.has(ancestor));
	const loaded = /* @__PURE__ */ new Set();
	const loads = /* @__PURE__ */ new Map();
	context.onDestroy(() => loads.forEach((load2) => load2.abort()));
	const needsLoad = (key) => !!options().loadChildren && !loaded.has(key) && isBranch(key) && shape().children(key).length === 0;
	function setLoading(key, on, failed = store.get().failed.includes(key)) {
		const { loading, failed: before } = store.get();
		store.set({
			loading: on ? [...loading, key] : loading.filter((other) => other !== key),
			failed: failed ? [.../* @__PURE__ */ new Set([...before, key])] : before.filter((other) => other !== key)
		});
	}
	let stepInto = null;
	let stepIntoEvent;
	function load(key, why) {
		const running = loads.get(key);
		if (running) {
			running.abort();
			loads.delete(key);
			setLoading(key, false);
			return false;
		}
		const controller = new AbortController();
		const done = (ok) => {
			if (controller.signal.aborted) return;
			loads.delete(key);
			setLoading(key, false, !ok);
			if (!ok) return say("load-failed", key);
			loaded.add(key);
			setExpanded([...store.get().expanded, key], why);
		};
		let result;
		try {
			result = options().loadChildren(key, { signal: controller.signal });
		} catch {
			setLoading(key, false, true);
			say("load-failed", key);
			return false;
		}
		if (!isPromise(result)) {
			loaded.add(key);
			return setExpanded([...store.get().expanded, key], why);
		}
		loads.set(key, controller);
		setLoading(key, true, false);
		say("loading", key);
		result.then(() => done(true), () => done(false));
		return false;
	}
	function setExpanded(expanded, why) {
		return change("expanded", [...new Set(expanded)], why);
	}
	function setOpen(key, opening, why) {
		const { expanded } = store.get();
		if (!opening) {
			deep.delete(key);
			loads.get(key)?.abort();
			loads.delete(key);
			if (stepInto === key) {
				stepInto = null;
				stepIntoEvent = void 0;
			}
		}
		if (expanded.includes(key) === opening && !loads.has(key)) return false;
		if (opening && needsLoad(key)) return load(key, why);
		const changed = setExpanded(opening ? [...expanded, key] : expanded.filter((other) => other !== key), why);
		if (changed && typeof document !== "undefined" && itemElement(key) === document.activeElement) say(opening ? "expanded" : "collapsed", key);
		return changed;
	}
	function expandDeep(key, why) {
		deep.add(key);
		deepWhy = why;
		const below = shape().descendants(key).filter((child) => isBranch(child) && !needsLoad(child));
		const changed = setExpanded([
			...store.get().expanded,
			...needsLoad(key) ? [] : [key],
			...below
		], why);
		if (needsLoad(key)) load(key, why);
		return changed;
	}
	function collapseDeep(key, why) {
		const below = /* @__PURE__ */ new Set([key, ...shape().descendants(key)]);
		for (const branch of below) deep.delete(branch);
		return setExpanded(store.get().expanded.filter((other) => !below.has(other)), why);
	}
	let deepQueued = [];
	function queueDeep(key) {
		if (!deepQueued.length) queueMicrotask(() => {
			const keys = deepQueued.filter((branch) => !store.get().expanded.includes(branch) && !needsLoad(branch));
			deepQueued = [];
			if (keys.length) setExpanded([...store.get().expanded, ...keys], deepWhy);
		});
		deepQueued.push(key);
	}
	function follow(key, event) {
		const { mode, activation } = store.get();
		if (mode === "single" && activation === "automatic") selection.choose(key, {
			reason: "list-navigation",
			event
		});
	}
	function focusLandedChild() {
		if (stepInto === null || loads.has(stepInto)) return;
		const parent = stepInto;
		const child = roving.items().find((item) => parentOf(item.key) === parent);
		if (child) {
			const from = itemElement(parent);
			const stayed = !!from && from.getRootNode().activeElement === from;
			stepInto = null;
			child.el.focus();
			if (stayed) follow(child.key, stepIntoEvent);
			stepIntoEvent = void 0;
		}
	}
	function setChecked(checked, why) {
		return change("checked", checked, why);
	}
	function toggleChecked(key, why) {
		const state = store.get();
		if (!state.checkable || isDisabled(state, key)) return false;
		return setChecked(toggleTreeChecked(shape(), state.checked, key, {
			strategy: state.checkStrategy,
			checkable: (other) => !isDisabled(state, other)
		}), why);
	}
	function act(key, event) {
		const action = options().onAction;
		if (!action || store.get().pending.includes(key)) return;
		const result = action(key, { event });
		if (!isPromise(result)) return;
		store.set({ pending: [...store.get().pending, key] });
		const settled = () => store.set({ pending: store.get().pending.filter((other) => other !== key) });
		result.then(settled, settled);
	}
	function press(key, el, event) {
		const state = store.get();
		const active = typeof document === "undefined" ? null : document.activeElement;
		const editing = active instanceof HTMLElement && active !== el && (active.isContentEditable || active.matches("input, textarea, select"));
		if (el && active !== el && !editing) el.focus({ preventScroll: true });
		if (state.active !== key) roving.remember(key);
		if (isDisabled(state, key) || state.pending.includes(key)) return;
		const mouse = event;
		const why = {
			reason: "item-press",
			event
		};
		if (state.mode === "multiple" && mouse?.shiftKey) selection.extend(key, {
			...why,
			from: state.active
		});
		else if (state.mode === "multiple" || mouse?.ctrlKey || mouse?.metaKey) selection.toggle(key, why);
		else selection.choose(key, why);
		if (isBranch(key) && state.expandOnPress) setOpen(key, !state.expanded.includes(key), why);
		act(key, event);
	}
	function keydown(event, el, key) {
		if (!el || event.defaultPrevented) return;
		const state = store.get();
		const mod = event.ctrlKey || event.metaKey;
		wanted = void 0;
		const moved = roving.keydown(event, el);
		const target = moved?.key ?? (wanted !== void 0 && wanted !== key ? wanted : void 0);
		if (target !== void 0) {
			if (!moved) {
				event.preventDefault();
				roving.focus(target);
			}
			const index = visibleKeys().indexOf(target);
			options().onHighlight?.(target, {
				index,
				event
			});
			const homeOrEnd = event.key === "Home" || event.key === "End";
			const why = {
				reason: "list-navigation",
				event
			};
			if (state.mode === "multiple" && event.shiftKey && (!homeOrEnd || mod)) selection.extend(target, {
				...why,
				from: key
			});
			else if (!event.shiftKey) follow(target, event);
			return;
		}
		if (wanted !== void 0) return;
		const rtl = isRTL(el);
		const forward = rtl ? "ArrowLeft" : "ArrowRight";
		const backward = rtl ? "ArrowRight" : "ArrowLeft";
		const branch = isBranch(key);
		const expanded = branch && state.expanded.includes(key);
		const disabled = isDisabled(state, key);
		const nav = {
			reason: "list-navigation",
			event
		};
		if (event.key === forward && !mod) {
			if (!branch) return;
			if (event.altKey) {
				if (!disabled) expandDeep(key, nav);
			} else if (!expanded) {
				if (disabled) return;
				if (loads.has(key)) {
					stepInto = key;
					stepIntoEvent = event;
				} else setOpen(key, true, nav);
			} else {
				const child = roving.items().find((item) => parentOf(item.key) === key);
				const first = child?.key ?? fromData()?.tree.children(key)[0];
				if (child) {
					child.el.focus();
					options().onHighlight?.(child.key, {
						index: visibleKeys().indexOf(child.key),
						event
					});
				} else if (first !== void 0) roving.focus(first);
				if (first !== void 0) follow(first, event);
			}
		} else if (event.key === backward && !mod) {
			if (branch && event.altKey && !disabled) collapseDeep(key, nav);
			else if (expanded && !disabled) setOpen(key, false, nav);
			else {
				const parent = parentOf(key);
				if (parent === null) return;
				if (itemElement(parent)) itemElement(parent).focus();
				else roving.focus(parent);
				options().onHighlight?.(parent, {
					index: visibleKeys().indexOf(parent),
					event
				});
				follow(parent, event);
			}
		} else if (event.key === "*") {
			const parent = parentOf(key);
			const siblings = shape().children(parent).filter((sibling) => isBranch(sibling) && !isDisabled(state, sibling) && !needsLoad(sibling));
			setExpanded([...state.expanded, ...siblings], nav);
		} else if (mod && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "a") {
			if (state.mode !== "multiple") return;
			selection.toggleAll(nav);
		} else if (event.key === "Enter" && !mod && !event.altKey) {
			const label = context.element("label", key);
			if (label?.matches("a[href]")) label.click();
			else press(key, el, event);
		} else if (event.key === " " && !typeahead.active()) {
			const why = {
				reason: "item-press",
				event
			};
			if (state.checkable) toggleChecked(key, why);
			else if (state.mode === "multiple" && event.shiftKey) selection.extend(key, {
				...why,
				from: key
			});
			else if (state.mode !== "none") selection.toggle(key, why);
			else return;
		} else if (isTypeaheadKey(event)) {
			const keys = fromData() ? visibleKeys() : roving.items().map((item) => item.key);
			const found = typeahead(event.key, keys.map(labelText), keys.indexOf(key));
			if (found === -1) return;
			const to = keys[found];
			if (itemElement(to)) itemElement(to).focus();
			else roving.focus(to);
			options().onHighlight?.(to, {
				index: found,
				event
			});
			follow(to, event);
		} else return;
		event.preventDefault();
	}
	const imperative = (why) => ({
		reason: why?.reason ?? "imperative",
		event: why?.event
	});
	return {
		id,
		roving,
		getExpanded: () => store.get().expanded,
		setExpanded: (expanded, why) => setExpanded(expanded, imperative(why)),
		isExpanded: (value) => store.get().expanded.includes(value),
		expand: (value, why) => setOpen(value, true, imperative(why)),
		collapse: (value, why) => setOpen(value, false, imperative(why)),
		toggle: (value, why) => setOpen(value, !store.get().expanded.includes(value), imperative(why)),
		expandAll(why) {
			deepAll = true;
			deepWhy = imperative(why);
			const branches = shape().keys().filter((key) => isBranch(key) && !needsLoad(key));
			return setExpanded([...store.get().expanded, ...branches], deepWhy);
		},
		collapseAll(why) {
			deepAll = false;
			deep.clear();
			return setExpanded([], imperative(why));
		},
		getValue: () => store.get().value,
		setValue: (value, why) => setValue(value, imperative(why)),
		getChecked: () => store.get().checked,
		setChecked: (checked, why) => setChecked(checked, imperative(why)),
		checkedState: (value) => store.get().checks[value] ?? false,
		reveal(value) {
			const land = () => {
				const index = visibleKeys().indexOf(value);
				if (index !== -1) options().onHighlight?.(value, { index });
				roving.focus(value);
				queueMicrotask(() => itemElement(value)?.scrollIntoView?.({ block: "nearest" }));
			};
			const before = store.get().expanded;
			const hidden = ancestors(value).filter((ancestor) => !before.includes(ancestor));
			if (hidden.length && !setExpanded([...before, ...hidden], { reason: "imperative" })) return;
			if (shows(value, store.get().expanded)) return land();
			const stop = store.subscribe(() => {
				const { expanded } = store.get();
				if (expanded === before) return;
				stop();
				if (shows(value, expanded)) queueMicrotask(land);
			});
		},
		focus: (value) => roving.focus(value),
		internal: {
			mode: () => store.get().mode,
			isBranch,
			isDisabled,
			level(key, props = itemProps(key)) {
				const known = fromData();
				if (known?.tree.has(key)) return known.tree.level(key);
				let level = 1;
				const seen2 = /* @__PURE__ */ new Set([key]);
				for (let up = props?.parent ?? null; up !== null && !seen2.has(up); up = itemProps(up)?.parent ?? null) {
					seen2.add(up);
					level++;
				}
				return level;
			},
			dataPosition(key) {
				const known = fromData();
				return known?.tree.has(key) ? known.tree.position(key) : void 0;
			},
			composedPosition(siblings, key, props) {
				const parent = props.parent ?? "";
				const order = siblingOrder(parent, siblings[parent] ?? 0);
				const index = order.index.get(key);
				return index === void 0 ? void 0 : {
					index,
					size: order.size
				};
			},
			tabIndex: (state, part) => !state.focusableWhenDisabled && isDisabled(state, part.key, part.props) ? "-1" : roving.tabIndex(state, part),
			items: () => fromData()?.items,
			press,
			keydown,
			pressIndicator(key, event) {
				event?.preventDefault();
				const state = store.get();
				if (isDisabled(state, key)) return;
				if (state.active !== key) roving.remember(key);
				const why = {
					reason: "trigger-press",
					event
				};
				const expanded = state.expanded.includes(key);
				if (event?.altKey) expanded ? collapseDeep(key, why) : expandDeep(key, why);
				else setOpen(key, !expanded, why);
			},
			pressCheckbox(key, event) {
				event?.preventDefault();
				const el = itemElement(key);
				if (el && document.activeElement !== el) el.focus({ preventScroll: true });
				toggleChecked(key, {
					reason: "item-press",
					event
				});
			},
			bindItem(el, part) {
				const cleanups = [roving.bind(el, part), recovery.bind(el, part)];
				const parent = part.props.parent ?? "";
				let siblings = byParent.get(parent);
				if (!siblings) byParent.set(parent, siblings = /* @__PURE__ */ new Set());
				siblings.add(part.key);
				boundParent.set(el, parent);
				bumpSiblings(parent);
				bump();
				if (isBranch(part.key, part.props) && inDeep(part.key)) queueDeep(part.key);
				return () => {
					cleanups.forEach((cleanup) => cleanup());
					siblings.delete(part.key);
					boundParent.delete(el);
					bumpSiblings(parent);
					bump();
				};
			},
			bindRoot(el) {
				if (typeof MutationObserver === "undefined") return;
				const observer = new MutationObserver((records) => {
					for (const record of records) for (const node of record.addedNodes) {
						const parent = boundParent.get(node);
						if (parent === void 0) continue;
						bumpSiblings(parent);
						bump();
					}
				});
				observer.observe(el, {
					childList: true,
					subtree: true
				});
				return () => observer.disconnect();
			},
			bindGroup(el, key, isFindable, part) {
				let initial = store.get().active === null && store.get().expanded.includes(key);
				let found = false;
				return bindPanel(el, {
					size: (el2, height) => el2.style.setProperty("--tree-group-height", height),
					isOpen: () => store.get().expanded.includes(key),
					isExiting: () => store.get().exiting.includes(key),
					isFindable,
					opening: () => initial ? "mount" : found ? "instant" : "animate",
					reveal(event) {
						found = true;
						setOpen(key, true, {
							reason: "find-in-page",
							event
						});
					},
					trigger: () => itemElement(key),
					subscribe: (listener) => stateAndRenders(store, part)(() => {
						if (!store.get().expanded.includes(key)) initial = false;
						listener();
					}),
					settled: () => {
						initial = found = false;
					},
					exited: () => store.set({ exiting: store.get().exiting.filter((other) => other !== key) })
				});
			}
		}
	};
}
var treeApi = treeApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/tree/tree.js
function createTreeController() {
	return createController();
}
function itemState(state, key, props, api) {
	const branch = api.internal.isBranch(key, props);
	return {
		expanded: branch && state.expanded.includes(key),
		selected: state.selected.includes(key),
		checked: state.checks[key] ?? false,
		disabled: api.internal.isDisabled(state, key, props),
		branch,
		level: api.internal.level(key, props),
		current: state.current === key,
		loading: state.loading.includes(key),
		failed: state.failed.includes(key),
		pending: state.pending.includes(key)
	};
}
var flag = (on) => on ? "" : void 0;
var ownEvent = (el, event) => !el || !(event?.target instanceof Element) || event.target.closest("[role=\"treeitem\"]") === el;
function itemDataAttrs(item) {
	return {
		"data-level": String(item.level),
		"data-branch": flag(item.branch),
		"data-expanded": flag(item.expanded),
		"data-selected": flag(item.selected),
		"data-disabled": flag(item.disabled),
		"data-current": flag(item.current),
		"data-loading": flag(item.loading),
		"data-failed": flag(item.failed),
		"data-pending": flag(item.pending)
	};
}
var itemOf$1 = (props) => props.value;
var byItem = ({ props }) => [itemOf$1(props)];
var itemReads = {
	selected: ({ key }) => [key],
	expanded: ({ key }) => [key],
	checks: ({ key }) => [key],
	current: ({ key }) => [key],
	loading: ({ key }) => [key],
	failed: ({ key }) => [key],
	pending: ({ key }) => [key],
	value: [],
	checked: [],
	exiting: [],
	version: []
};
var partReads = {
	selected: byItem,
	expanded: byItem,
	checks: byItem,
	current: byItem,
	loading: byItem,
	failed: byItem,
	pending: byItem,
	value: [],
	checked: [],
	exiting: [],
	active: [],
	version: [],
	siblings: []
};
var keepsMounted = (state, props) => props.keepMounted ?? state.keepMounted;
var findable = (state, props) => props.hiddenUntilFound ?? state.hiddenUntilFound;
var tree = /* @__PURE__ */ definePrimitive({
	name: "tree",
	options: {
		items: "value",
		paths: "value",
		mode: "string",
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		activation: "string",
		expanded: "list",
		defaultExpanded: "list",
		onExpandedChange: "callback",
		expandOnPress: "boolean",
		checkable: "boolean",
		checked: "list",
		defaultChecked: "list",
		onCheckedChange: "callback",
		checkStrategy: "string",
		onAction: "action",
		pendingAnnouncement: "string",
		loadChildren: "value",
		current: "string",
		onHighlight: "callback",
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		keepMounted: "boolean",
		hiddenUntilFound: "boolean",
		announcement: "value",
		controller: "value"
	},
	controlled: [
		"value",
		"expanded",
		"checked"
	],
	state: (options) => ({
		value: options.defaultValue ?? (options.mode === "multiple" ? [] : null),
		selected: [],
		expanded: options.defaultExpanded ?? [],
		checked: options.defaultChecked ?? [],
		checks: {},
		mode: "single",
		checkable: false,
		checkStrategy: "leaf",
		activation: "manual",
		expandOnPress: true,
		disabled: false,
		formDisabled: false,
		focusableWhenDisabled: true,
		keepMounted: false,
		hiddenUntilFound: false,
		current: null,
		items: void 0,
		paths: void 0,
		active: null,
		exiting: [],
		loading: [],
		failed: [],
		pending: [],
		version: 0,
		siblings: {}
	}),
	live: ["version", "siblings"],
	sync: (options) => ({
		mode: options.mode ?? "single",
		checkable: options.checkable ?? false,
		checkStrategy: options.checkStrategy ?? "leaf",
		activation: options.activation ?? "manual",
		expandOnPress: options.expandOnPress ?? true,
		disabled: options.disabled ?? false,
		focusableWhenDisabled: options.focusableWhenDisabled ?? true,
		keepMounted: options.keepMounted ?? false,
		hiddenUntilFound: options.hiddenUntilFound ?? false,
		current: options.current ?? null,
		items: options.items,
		paths: options.paths,
		...options.value === void 0 ? {} : { value: options.value },
		...options.expanded === void 0 ? {} : { expanded: options.expanded },
		...options.checked === void 0 ? {} : { checked: options.checked }
	}),
	api: treeApi,
	slots: (slot) => ({
		root: slot({
			role: "tree",
			keys: { none: "Focus stays on an item, whose keydown handles them." },
			state: (state) => ({
				mode: state.mode,
				checkable: state.checkable,
				disabled: isDisabled(state)
			}),
			attrs: (state) => ({
				"aria-multiselectable": state.mode === "multiple" ? "true" : void 0,
				"aria-disabled": isDisabled(state) ? "true" : void 0,
				"data-disabled": flag(isDisabled(state))
			}),
			bind(el, { api, store }) {
				const cleanups = [watchFormDisabled(el, store), api.internal.bindRoot(el)];
				return () => cleanups.forEach((cleanup) => cleanup?.());
			}
		}),
		item: slot({
			role: "treeitem",
			focus: "roving",
			keys: (state) => [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End",
				"*",
				"Enter",
				...state.checkable || state.mode !== "none" ? [" "] : [],
				"typeahead",
				...state.mode === "multiple" ? ["mod+a"] : []
			],
			props: {
				value: "string",
				parent: {
					kind: "string",
					from: "item.value"
				},
				branch: "boolean",
				disabled: "boolean",
				label: "string"
			},
			selects: selects({
				...itemReads,
				active: ({ key }) => [key, null],
				siblings: ({ props }) => [props.parent ?? ""]
			}),
			state: (state, { key, props, api }) => itemState(state, key, props, api),
			attrs: (state, part) => {
				const { id, key, props, api } = part;
				const item = itemState(state, key, props, api);
				const position = api.internal.dataPosition(key);
				return {
					id: `${id}-item-${idPart(key)}`,
					tabindex: api.internal.tabIndex(state, part),
					"aria-labelledby": `${id}-label-${idPart(key)}`,
					"aria-level": String(item.level),
					"aria-posinset": position && String(position.index),
					"aria-setsize": position && String(position.size),
					"aria-expanded": item.branch ? String(item.expanded) : void 0,
					"aria-selected": state.mode === "none" ? void 0 : String(item.selected),
					"aria-checked": state.checkable ? item.checked === "indeterminate" ? "mixed" : String(item.checked) : void 0,
					"aria-disabled": item.disabled ? "true" : void 0,
					"aria-current": item.current ? "page" : void 0,
					"aria-busy": item.loading || item.pending ? "true" : void 0,
					...itemDataAttrs(item),
					...state.checkable ? checkedAttrs(item.checked) : {},
					style: `--tree-level:${item.level}`
				};
			},
			live: live((state, { key, props, api }) => {
				if (api.internal.dataPosition(key)) return {};
				const position = api.internal.composedPosition(state.siblings, key, props);
				return position ? {
					"aria-posinset": String(position.index),
					"aria-setsize": String(position.size)
				} : {};
			}),
			press: ({ api, key, el }, event) => ownEvent(el, event) && api.internal.press(key, el, event),
			on: { keydown: (event, { api, el, key }) => ownEvent(el, event) && api.internal.keydown(event, el, key) },
			bind: (el, part) => part.api.internal.bindItem(el, part)
		}),
		label: slot({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: selects(partReads),
			state: (state, { props, api }) => itemState(state, itemOf$1(props), void 0, api),
			attrs: (state, { id, props, api }) => ({
				id: `${id}-label-${idPart(itemOf$1(props))}`,
				...itemDataAttrs(itemState(state, itemOf$1(props), void 0, api))
			}),
			bind: (el) => {
				if (el.matches("a[href]") && !el.hasAttribute("tabindex")) el.tabIndex = -1;
			}
		}),
		indicator: slot({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: selects(partReads),
			state: (state, { props, api }) => itemState(state, itemOf$1(props), void 0, api),
			attrs: (state, { props, api }) => ({
				"aria-hidden": "true",
				...itemDataAttrs(itemState(state, itemOf$1(props), void 0, api))
			}),
			press: ({ api, props }, event) => api.internal.pressIndicator(itemOf$1(props), event)
		}),
		checkbox: slot({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: selects(partReads),
			state: (state, { props, api }) => itemState(state, itemOf$1(props), void 0, api),
			attrs: (state, { props, api }) => {
				const item = itemState(state, itemOf$1(props), void 0, api);
				return {
					"aria-hidden": "true",
					...checkedAttrs(item.checked),
					"data-disabled": flag(item.disabled)
				};
			},
			press: ({ api, props }, event) => api.internal.pressCheckbox(itemOf$1(props), event)
		}),
		group: slot({
			role: "group",
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			selects: selects({
				...partReads,
				exiting: byItem
			}),
			present: (state, { props }) => state.expanded.includes(itemOf$1(props)) || state.exiting.includes(itemOf$1(props)) || keepsMounted(state, props) || findable(state, props),
			state: (state, { props, api }) => ({
				expanded: state.expanded.includes(itemOf$1(props)),
				level: api.internal.level(itemOf$1(props)) + 1
			}),
			attrs: (state, { id, props }) => {
				const open = state.expanded.includes(itemOf$1(props));
				return {
					id: `${id}-group-${idPart(itemOf$1(props))}`,
					...hiddenAttrs(open || state.exiting.includes(itemOf$1(props)), findable(state, props)),
					...openAttrs(open)
				};
			},
			bind: (el, part) => part.api.internal.bindGroup(el, itemOf$1(part.props), () => findable(part.store.get(), part.props), part)
		})
	}),
	agent: {
		actions: [
			"setExpanded",
			"expand",
			"collapse",
			"expandAll",
			"collapseAll",
			"setValue",
			"setChecked"
		],
		closed: true,
		items: (api) => api.internal.items()
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/tree.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(tree, {
	label: "span",
	indicator: "span",
	checkbox: "span",
	group: "div"
});
var ItemContext = import_react.createContext(null);
function Tree({ items, paths, mode, value, defaultValue, onValueChange, activation, expanded, defaultExpanded, onExpandedChange, expandOnPress, checkable, checked, defaultChecked, onCheckedChange, checkStrategy, onAction, pendingAnnouncement, loadChildren, current, onHighlight, disabled, focusableWhenDisabled, keepMounted, hiddenUntilFound, announcement, controller, debug, children, ...props }) {
	const tree$1 = usePrimitive(tree, {
		items,
		paths,
		mode,
		value,
		defaultValue,
		onValueChange,
		activation,
		expanded,
		defaultExpanded,
		onExpandedChange,
		expandOnPress,
		checkable,
		checked,
		defaultChecked,
		onCheckedChange,
		checkStrategy,
		onAction,
		pendingAnnouncement,
		loadChildren,
		current,
		onHighlight,
		disabled,
		focusableWhenDisabled,
		keepMounted,
		hiddenUntilFound,
		announcement,
		controller,
		debug
	});
	const data = readIn(tree$1, () => tree$1.api.internal.items());
	const content = children ?? (data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeItems, { items: data }));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemContext.Provider, {
		value: null,
		children: usePart(tree$1, "root", {}, {
			...props,
			children: content
		})
	});
}
function TreeItem({ value, branch, disabled, label, children, ...props }) {
	const item = {
		value,
		parent: import_react.useContext(ItemContext),
		branch: branch ?? (typeof children === "function" ? void 0 : hasChild(children, TreeGroup) || void 0),
		disabled,
		label
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemContext.Provider, {
		value,
		children: usePart(tree, "item", item, {
			...props,
			children
		})
	});
}
var TreeItemLabel = parts.Label;
var TreeItemIndicator = parts.Indicator;
var TreeItemCheckbox = parts.Checkbox;
var TreeGroup = parts.Group;
function TreeItems({ items }) {
	const checkable = useHandle(tree).state.checkable;
	return items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TreeItem, {
		value: item.value,
		branch: item.children !== void 0,
		disabled: item.disabled,
		children: [
			checkable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeItemCheckbox, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeItemLabel, {
				render: item.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: item.href }) : void 0,
				children: item.label
			}),
			item.children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeGroup, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeItems, { items: item.children }) })
		]
	}, item.value));
}
//#endregion
//#region src/components/liquid-glass/glass-tree-view.tsx
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tree-view.tsx";
function find(items, value, parent = null) {
	for (const [index, item] of items.entries()) {
		if (item.value === value) return {
			item,
			parent,
			index,
			siblings: items
		};
		const inside = item.children && find(item.children, value, item);
		if (inside) return inside;
	}
	return null;
}
/** `items` with one of them (and all that is in it) somewhere else: for `onMove`. */
function moveTreeItem(items, value, to) {
	const moved = find(items, value)?.item;
	if (!moved || to.parent !== null && (find([moved], to.parent) || !find(items, to.parent))) return items;
	const place = (list, parent) => {
		const rest = list.filter((item) => item.value !== value).map((item) => item.children || item.value === to.parent ? {
			...item,
			children: place(item.children ?? [], item.value)
		} : item);
		return parent === to.parent ? [
			...rest.slice(0, to.index),
			moved,
			...rest.slice(to.index)
		] : rest;
	};
	return place(items, null);
}
/** `items` with another name for one of them: for `onRename`. */
var renameTreeItem = (items, value, label) => items.map((item) => item.value === value ? {
	...item,
	label
} : item.children ? {
	...item,
	children: renameTreeItem(item.children, value, label)
} : item);
/** `step`: how far in each level stands (px): the chevron and its gap, so that a chevron is under its folder's icon. */
var STEP = {
	sm: 20,
	md: 22,
	lg: 24
};
/** The room before the first level's chevron. */
var EDGE = 8;
var rowsIn = (el) => [...el.querySelectorAll("[data-tree-row]")].filter((row) => !row.closest("[data-closed]"));
var itemOf = (row) => row.parentElement;
/**
* The highlight of GlassListbox, for rows that are themselves on the move while folders open: each row has its own,
* and the one that is chosen has it come from where the last one's was. Several chosen rows next to each other are one shape.
*/
function useHighlight(sheet) {
	(0, import_react.useLayoutEffect)(() => {
		const el = sheet.current;
		if (!el) return;
		let on = null;
		let slide;
		const look = (slides) => {
			const rows = rowsIn(el);
			const chosen = rows.map((row) => itemOf(row).hasAttribute("data-selected"));
			rows.forEach((row, i) => {
				row.toggleAttribute("data-joins-up", chosen[i] && !!chosen[i - 1]);
				row.toggleAttribute("data-joins-down", chosen[i] && !!chosen[i + 1]);
			});
			const at = chosen.indexOf(true);
			const mark = at >= 0 && at === chosen.lastIndexOf(true) ? rows[at].querySelector("[data-tree-mark]") : null;
			if (mark && on && mark !== on && slides && on.isConnected && !still()) slide = slideMark(mark, on, slide);
			on = mark;
		};
		look(false);
		const watch = new MutationObserver((changes) => look(changes.some((change) => change.type === "attributes")));
		watch.observe(el, {
			subtree: true,
			childList: true,
			attributeFilter: ["data-selected"]
		});
		return () => watch.disconnect();
	}, [sheet]);
}
/** The name, while it is written. Enter or leaving the field takes it, Escape does not. */
function NameField({ label, folder, name, onDone }) {
	const field = (0, import_react.useRef)(null);
	const over = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const dot = folder ? -1 : label.lastIndexOf(".");
		field.current?.focus();
		field.current?.setSelectionRange(0, dot > 0 ? dot : label.length);
	}, []);
	const done = (text, byKey) => {
		if (over.current) return;
		over.current = true;
		onDone(text?.trim() && text.trim() !== label ? text.trim() : null, byKey);
	};
	const own = (event) => event.stopPropagation();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
		ref: field,
		defaultValue: label,
		"aria-label": name,
		autoComplete: "off",
		autoCorrect: "off",
		spellCheck: false,
		onKeyDown: (event) => {
			own(event);
			if (isComposing(event)) return;
			if (event.key === "Enter") done(event.currentTarget.value, true);
			else if (event.key === "Escape") {
				event.preventDefault();
				done(null, true);
			}
		},
		onBlur: (event) => done(event.currentTarget.value, false),
		onPointerDown: own,
		onClick: own,
		className: `-mx-1 h-6 w-[calc(100%+8px)] min-w-0 rounded-[10px] bg-transparent px-1 text-[16px] font-medium text-inherit outline-2 -outline-offset-1 outline-[#3291FF] select-text sm:text-[length:inherit]`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 221,
		columnNumber: 5
	}, this);
}
var DRAG = {
	/** How far a mouse goes before the row comes along (px), and how long a finger rests on it (ms). */
	from: 5,
	hold: 350,
	/** This share of a folder's row, in its middle, is the folder itself; above and below it are the places beside it. */
	into: .5,
	/** Over a shut folder this long (ms), and it opens. */
	open: 600,
	/** This near an end of the list (px) it scrolls, by at most this much a frame. */
	edge: 32,
	speed: 10,
	/** How far beside the pointer the card with its name goes (px). */
	beside: 12
};
/** A row under the pointer, from the press to where it is let go. Everything it shows is written to the elements: no row renders while one is dragged. */
function startDrag(event, el, { list, sheet, line, ghost }, does) {
	const box = list.current;
	const page = sheet.current;
	if (!box || !page) return;
	const value = el.dataset.value;
	const { pointerId } = event;
	const touch = event.pointerType !== "mouse";
	const from = {
		x: event.clientX,
		y: event.clientY
	};
	let at = from;
	let live = false;
	let goal = null;
	let into = null;
	let opening = 0;
	let frame = 0;
	const done = new AbortController();
	const enter = (row) => {
		if (row === into) return;
		clearTimeout(opening);
		into?.removeAttribute("data-drop");
		into = row;
		row?.setAttribute("data-drop", "");
		const folder = row && itemOf(row);
		if (folder && !folder.hasAttribute("data-expanded")) opening = window.setTimeout(() => does().expand(folder.dataset.value), DRAG.open);
	};
	/** Where it would go from here. */
	const aim = () => {
		const { items, step } = does();
		const now = find(items, value);
		const rows = rowsIn(page).filter((row) => !el.contains(row));
		if (!now || !rows.length) return;
		const sheetBox = page.getBoundingClientRect();
		const rtl = getComputedStyle(page).direction === "rtl";
		const start = (level) => EDGE + (level - 1) * step;
		const across = rtl ? sheetBox.right - at.x : at.x - sheetBox.left;
		let row = rows[0];
		for (let lo = 0, hi = rows.length - 1; lo <= hi;) {
			const mid = lo + hi >> 1;
			if (rows[mid].getBoundingClientRect().top <= at.y) {
				row = rows[mid];
				lo = mid + 1;
			} else hi = mid - 1;
		}
		const item = itemOf(row);
		const spot = find(items, item.dataset.value);
		if (!spot) return;
		const r = row.getBoundingClientRect();
		const part = (at.y - r.top) / r.height;
		const folder = !!spot.item.children && !item.hasAttribute("data-disabled");
		const side = folder ? (1 - DRAG.into) / 2 : .5;
		let level = Number(item.getAttribute("aria-level"));
		let y = r.top;
		let place;
		let inside = null;
		if (part < side) place = {
			parent: spot.parent?.value ?? null,
			index: spot.index
		};
		else if (folder && part <= 1 - side) {
			inside = row;
			place = {
				parent: spot.item.value,
				index: spot.item.children.length
			};
		} else {
			y = r.bottom;
			if (folder && item.hasAttribute("data-expanded") && spot.item.children.some((child) => child.value !== value)) {
				level++;
				place = {
					parent: spot.item.value,
					index: 0
				};
			} else {
				let up = spot;
				while (up.parent && up.siblings.slice(up.index + 1).every((next) => next.value === value) && (across < start(level) || at.y > sheetBox.bottom)) {
					up = find(items, up.parent.value);
					level--;
				}
				place = {
					parent: up.parent?.value ?? null,
					index: up.index + 1
				};
			}
		}
		const same = place.parent === (now.parent?.value ?? null);
		if (same && place.index > now.index) place.index--;
		goal = same && place.index === now.index ? null : place;
		enter(goal && inside);
		const mark = line.current;
		mark.toggleAttribute("data-on", !!goal && !inside);
		if (goal && !inside) Object.assign(mark.style, {
			translate: `0 ${y - sheetBox.top}px`,
			insetInlineStart: `${start(level)}px`
		});
	};
	const follow = () => {
		const sheetBox = page.getBoundingClientRect();
		const card = ghost.current;
		const over = at.y - sheetBox.top - card.offsetHeight - 2 * DRAG.beside;
		const y = touch && over >= box.scrollTop ? over : at.y - sheetBox.top + (touch ? 2 : 1) * DRAG.beside;
		card.style.translate = `${Math.min(at.x - sheetBox.left + DRAG.beside, page.offsetWidth - card.offsetWidth)}px ${Math.min(y, page.offsetHeight - card.offsetHeight)}px`;
		card.firstElementChild?.dispatchEvent(new Event("glass-measure"));
		aim();
	};
	const scroll = () => {
		frame = requestAnimationFrame(scroll);
		const r = box.getBoundingClientRect();
		const near = at.y < r.top + DRAG.edge ? at.y - r.top - DRAG.edge : at.y > r.bottom - DRAG.edge ? at.y - r.bottom + DRAG.edge : 0;
		if (!near) return;
		const was = box.scrollTop;
		box.scrollTop += Math.max(-1, Math.min(1, near / DRAG.edge)) * DRAG.speed;
		if (box.scrollTop !== was) follow();
	};
	const begin = () => {
		const item = find(does().items, value)?.item;
		if (!item || live) return;
		live = true;
		el.setAttribute("data-moving", "");
		box.setAttribute("data-dragging", "");
		(0, import_react_dom.flushSync)(() => does().lift(item));
		getGlassEngine()?.dim(pointerId);
		follow();
		scroll();
	};
	const end = (drops, held = false) => {
		if (done.signal.aborted) return;
		done.abort();
		clearTimeout(hold);
		cancelAnimationFrame(frame);
		const last = into;
		enter(null);
		if (!live) return;
		el.removeAttribute("data-moving");
		box.removeAttribute("data-dragging");
		line.current?.removeAttribute("data-on");
		const stop = (click) => click.stopPropagation();
		const over = () => setTimeout(() => window.removeEventListener("click", stop, true));
		window.addEventListener("click", stop, {
			capture: true,
			once: true
		});
		if (held) window.addEventListener("pointerup", over, {
			capture: true,
			once: true
		});
		else over();
		const { lift, drop } = does();
		if (drops && goal) drop(value, goal, last ? null : ghost.current.getBoundingClientRect());
		lift(null);
	};
	const hold = touch ? window.setTimeout(begin, DRAG.hold) : 0;
	const { signal } = done;
	window.addEventListener("pointermove", (move) => {
		if (move.pointerId !== pointerId) return;
		at = {
			x: move.clientX,
			y: move.clientY
		};
		if (live || !touch) move.stopPropagation();
		if (live) return follow();
		if (Math.hypot(at.x - from.x, at.y - from.y) < (touch ? DRAG.from * 2 : DRAG.from)) return;
		if (touch) end(false);
		else begin();
	}, {
		signal,
		capture: true
	});
	window.addEventListener("pointerup", (up) => up.pointerId === pointerId && end(true), { signal });
	window.addEventListener("pointercancel", (gone) => gone.pointerId === pointerId && end(false), { signal });
	window.addEventListener("touchmove", (move) => live && (move.cancelable && move.preventDefault(), move.stopPropagation()), {
		signal,
		capture: true,
		passive: false
	});
	window.addEventListener("contextmenu", (menu) => touch && live && menu.preventDefault(), { signal });
	window.addEventListener("keydown", (key) => {
		if (key.key !== "Escape" || !live) return;
		key.preventDefault();
		key.stopPropagation();
		end(false, true);
	}, {
		signal,
		capture: true
	});
	return () => end(false);
}
/** What the rows lie on. */
var paneOf = (sheet) => sheet.parentElement.parentElement;
function GlassTreeView({ items: given, multiple, checkboxes: boxes = false, value, defaultValue, onValueChange, activation = "automatic", expanded, defaultExpanded, onExpandedChange, loadChildren, onMove, onRename, renaming: givenName, onRenamingChange, size = "sm", variant = "plain", empty = "Nothing here", disabled = false, renameLabel = "Name", errorLabel = "Not loaded", moveLabel = (label, { parent, position, total }) => `${label}, ${position} of ${total}${parent === null ? "" : ` in ${parent}`}`, announcement, controller, className = "", onPointerDown, onKeyDownCapture, ...rest }) {
	const [own] = (0, import_react.useState)(createTreeController);
	const control = controller ?? own;
	const [fetched, setFetched] = (0, import_react.useState)({});
	const [renaming, setRenaming] = useValue(givenName, null, onRenamingChange);
	const [lifted, setLifted] = (0, import_react.useState)(null);
	const [said, setSaid] = (0, import_react.useState)("");
	const list = (0, import_react.useRef)(null);
	const sheet = (0, import_react.useRef)(null);
	const line = (0, import_react.useRef)(null);
	const ghost = (0, import_react.useRef)(null);
	const letGo = (0, import_react.useRef)(void 0);
	const finger = (0, import_react.useRef)(false);
	const s = LIST_ROWS[size];
	const step = STEP[size];
	const checkboxes = boxes && !!multiple;
	const items = (0, import_react.useMemo)(() => {
		const fill = (some) => some.map((item) => item.children ? {
			...item,
			children: fill(item.children.length ? item.children : fetched[item.value] ?? [])
		} : item);
		return fill(given);
	}, [given, fetched]);
	useHighlight(sheet);
	const stood = (0, import_react.useRef)(null);
	const room = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const was = stood.current;
		const page = sheet.current;
		stood.current = null;
		if (!was || !page) return;
		if (was.focus) rowsIn(page).map(itemOf).find((el) => el.dataset.value === was.moved)?.focus();
		setSaid(was.said);
		if (still()) return;
		const top = page.getBoundingClientRect().top;
		for (const row of rowsIn(page)) {
			const old = was.rows.get(itemOf(row).dataset.value);
			const y = old && old.y - (row.getBoundingClientRect().top - top);
			if (old && (old.x || Math.abs(y) > .5)) row.animate([{ translate: `${old.x}px ${y}px` }, { translate: "0 0" }], SLIDE);
		}
		room.current?.cancel();
		const less = was.tall - paneOf(page).offsetHeight;
		if (Math.abs(less) < 1) return;
		room.current = page.animate({ marginBottom: [`${less}px`, "0px"] }, SLIDE);
		followGlass(document.body);
	}, [given]);
	const move = (moved, to, from) => {
		const spot = find(items, moved);
		const page = sheet.current;
		if (!spot || !page) return;
		const folder = to.parent === null ? null : find(items, to.parent).item;
		const total = (folder?.children ?? items).filter((item) => item.value !== moved).length + 1;
		const { left, top } = page.getBoundingClientRect();
		const rows = new Map(rowsIn(page).map((row) => [itemOf(row).dataset.value, {
			x: 0,
			y: row.getBoundingClientRect().top - top
		}]));
		if (from) rows.set(moved, {
			x: from.left - left,
			y: from.top - top
		});
		const mine = {
			rows,
			moved,
			tall: paneOf(page).offsetHeight,
			focus: page.contains(document.activeElement),
			said: moveLabel(spot.item.label, {
				parent: folder?.label ?? null,
				position: to.index + 1,
				total
			})
		};
		stood.current = mine;
		onMove?.(moved, to);
		setTimeout(() => stood.current === mine && (stood.current = null), 100);
	};
	const does = (0, import_react.useRef)(null);
	does.current = {
		items,
		step,
		lift: setLifted,
		expand: (folder) => control.expand(folder),
		drop: move
	};
	(0, import_react.useEffect)(() => () => letGo.current?.(), []);
	/** Alt and Shift with an arrow: up and down among its own, and past them out of the folder; in and out. */
	const nudge = (event, moved) => {
		const spot = find(items, moved);
		const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
		const back = forward === "ArrowRight" ? "ArrowLeft" : "ArrowRight";
		if (!spot || spot.item.disabled) return;
		const { parent, index, siblings } = spot;
		const out = parent && find(items, parent.value);
		const around = out && (out.parent?.value ?? null);
		let to;
		if (event.key === "ArrowUp") to = index ? {
			parent: parent?.value ?? null,
			index: index - 1
		} : out ? {
			parent: around,
			index: out.index
		} : void 0;
		else if (event.key === "ArrowDown") to = index < siblings.length - 1 ? {
			parent: parent?.value ?? null,
			index: index + 1
		} : out ? {
			parent: around,
			index: out.index + 1
		} : void 0;
		else if (event.key === back) to = out ? {
			parent: around,
			index: out.index + 1
		} : void 0;
		else if (event.key === forward) {
			const before = siblings[index - 1];
			if (before?.children && !before.disabled) {
				to = {
					parent: before.value,
					index: before.children.length
				};
				control.expand(before.value);
			}
		} else return;
		event.preventDefault();
		event.stopPropagation();
		if (to) move(moved, to, null);
	};
	const press = (event) => {
		onPointerDown?.(event);
		finger.current = event.pointerType === "touch";
		const target = event.target;
		const el = target.closest("[role=treeitem]");
		if (event.defaultPrevented || !onMove || event.button !== 0 || !el || lifted || target.closest("input") || el.matches("[data-disabled]")) return;
		letGo.current?.();
		letGo.current = startDrag(event, el, {
			list,
			sheet,
			line,
			ghost
		}, () => does.current);
	};
	const keys = (event) => {
		onKeyDownCapture?.(event);
		const el = event.target;
		if (event.defaultPrevented || el.getAttribute("role") !== "treeitem" || el.matches("[data-disabled]")) return;
		if (event.key === "F2" && onRename) {
			event.preventDefault();
			setRenaming(el.dataset.value);
		} else if (event.altKey && event.shiftKey && onMove) nudge(event, el.dataset.value);
	};
	const named = (item, label, byKey) => {
		if (byKey) rowsIn(sheet.current).map(itemOf).find((el) => el.dataset.value === item.value)?.focus();
		setRenaming(null);
		if (label) onRename?.(item.value, label);
	};
	const face = (item, open) => item.icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "grid shrink-0 [&>*]:[grid-area:1/1]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `grid transition-[opacity,scale] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open && item.openIcon ? "scale-80 opacity-0 motion-reduce:scale-100" : ""}`,
			children: item.icon
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 602,
			columnNumber: 9
		}, this), item.openIcon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `grid transition-[opacity,scale] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "" : "scale-80 opacity-0 motion-reduce:scale-100"}`,
			children: item.openIcon
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 603,
			columnNumber: 27
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 601,
		columnNumber: 7
	}, this);
	const indent = { paddingInlineStart: `calc(${EDGE}px + (var(--tree-level) - 1) * ${step}px)` };
	const node = (item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TreeItem, {
		value: item.value,
		"data-value": item.value,
		label: item.label,
		disabled: item.disabled,
		branch: item.children !== void 0,
		"aria-description": typeof item.trailing === "string" || typeof item.trailing === "number" ? String(item.trailing) : void 0,
		className: "outline-none",
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-tree-row": "",
			"data-glass-item": state.disabled ? void 0 : "",
			style: indent,
			className: `group/row relative flex items-center gap-2! font-medium whitespace-nowrap select-none [-webkit-touch-callout:none] transition-[background-color,opacity] duration-150 ${ROW_CORNERS} ${s.row} ${s.one} [&_svg]:shrink-0 [[role=treeitem]:focus-visible>&]:outline-2 [[role=treeitem]:focus-visible>&]:-outline-offset-2 [[role=treeitem]:focus-visible>&]:outline-[#3291FF] [[role=treeitem]:focus-visible>&]:outline-solid [[data-moving]_&]:opacity-40 data-drop:outline-2 data-drop:-outline-offset-2 data-drop:outline-[#0088ff] dark:data-drop:outline-[#0091ff] data-drop:outline-solid ${state.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"} ${state.selected ? "font-semibold" : state.disabled ? "" : "not-in-data-dragging:hover:bg-current/10"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					"data-tree-mark": "",
					className: `pointer-events-none absolute inset-0 -z-1 bg-current/10 group-data-joins-down/row:rounded-b-none group-data-joins-up/row:rounded-t-none ${FRAMED} ${ROW_CORNERS} ${state.selected ? "" : "opacity-0"}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 619,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "-me-1 grid shrink-0 place-items-center",
					style: { width: step - 4 },
					children: state.branch && (state.loading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "xs",
						label: ""
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 624,
						columnNumber: 19
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TreeItemIndicator, {
						className: `relative grid place-items-center opacity-60 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] after:absolute after:-inset-1.5 motion-reduce:transition-none ${state.expanded ? "rotate-90 rtl:-rotate-90" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-right" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 627,
							columnNumber: 21
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 626,
						columnNumber: 19
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 621,
					columnNumber: 13
				}, this),
				checkboxes && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TreeItemCheckbox, {
					className: `-ms-px me-[3px] grid shrink-0 after:absolute ${state.branch ? "relative after:-inset-1.5" : "after:inset-0"} ${state.disabled ? "" : "motion-safe:*:transition-[scale] motion-safe:*:duration-150 motion-safe:active:*:scale-110"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckboxPlain, {
						checked: state.checked === true,
						mixed: state.checked === "indeterminate",
						tabIndex: -1,
						className: "pointer-events-none"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 634,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 633,
					columnNumber: 15
				}, this),
				face(item, state.expanded),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TreeItemLabel, {
					className: "min-w-0 flex-1 truncate has-[input]:overflow-visible",
					children: renaming === item.value && onRename ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NameField, {
						label: item.label,
						folder: state.branch,
						name: renameLabel,
						onDone: (label, byKey) => named(item, label, byKey)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 639,
						columnNumber: 54
					}, this) : item.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 638,
					columnNumber: 13
				}, this),
				state.failed && !state.loading && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `flex shrink-0 items-center gap-1 font-normal ${s.second} ${TONE.red.text}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "retry" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 643,
						columnNumber: 17
					}, this), errorLabel]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 642,
					columnNumber: 15
				}, this),
				item.trailing !== void 0 && !(state.failed && !state.loading) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `flex shrink-0 items-center font-normal tabular-nums opacity-70 ${s.second}`,
					children: item.trailing
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 648,
					columnNumber: 82
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 612,
			columnNumber: 11
		}, this), item.children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TreeGroup, {
			className: "group/inside relative h-(--tree-group-height) overflow-clip [transition:height_.25s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[ending-style]:h-0 data-[ending-style]:opacity-0 data-[ending-style]:[transition:height_.2s_cubic-bezier(0.2,0.8,0.2,1),opacity_.15s_ease-out] motion-safe:data-[starting-style]:h-0 data-[starting-style]:opacity-0 motion-reduce:[transition:opacity_.15s_ease-out]! [&[style*='height:_auto']]:overflow-visible",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `pointer-events-none absolute inset-y-0 w-px bg-current/15 forced-colors:bg-[CanvasText]`,
					style: { insetInlineStart: `calc(${EDGE + (step - 4) / 2 - .5}px + (var(--tree-level) - 1) * ${step}px)` }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 653,
					columnNumber: 15
				}, this),
				item.children.map(node),
				!item.children.length && !state.loading && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: `flex items-center ${s.row} ${s.one} text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
					style: { paddingInlineStart: `calc(${EDGE + step}px + var(--tree-level) * ${step}px)` },
					children: empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 656,
					columnNumber: 17
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 652,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 611,
			columnNumber: 9
		}, this)
	}, item.value, false, {
		fileName: _jsxFileName,
		lineNumber: 609,
		columnNumber: 5
	}, this);
	const filing = !!multiple && !checkboxes && activation === "automatic";
	const from = (0, import_react.useRef)(null);
	const reaches = (event) => !!event.shiftKey && (event.key === void 0 || event.key.length > 1);
	const adds = (event) => !!event.ctrlKey || !!event.metaKey || event.key === " " || finger.current;
	const take = (to, { event }) => {
		if (!filing || !event || find(items, to)?.item.disabled || adds(event) && !reaches(event)) return;
		const all = rowsIn(sheet.current).map(itemOf).filter((el) => !el.matches("[data-disabled]")).map((el) => el.dataset.value);
		if (!reaches(event) || !from.current || !all.includes(from.current)) from.current = to;
		const [a, b] = [all.indexOf(from.current), all.indexOf(to)].sort((one, other) => one - other);
		const next = all.slice(a, b + 1);
		if (String(next) !== String(control.getValue())) control.setValue(next);
	};
	const choose = (next, details) => {
		const { reason, event } = details;
		if (filing && event) {
			if (reaches(event) || reason === "item-press" && !adds(event)) return details.cancel();
			if (reason === "item-press") from.current = event.target.closest("[role=treeitem]")?.dataset.value ?? null;
		}
		onValueChange?.(next);
	};
	const chosen = checkboxes ? {
		mode: "none",
		checkable: true,
		checked: value,
		defaultChecked: defaultValue,
		onCheckedChange: onValueChange
	} : {
		mode: multiple ? "multiple" : "single",
		value,
		defaultValue,
		onValueChange: choose,
		...filing ? {
			onHighlight: take,
			onAction: take
		} : {}
	};
	const rows = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tree, {
		ref: list,
		...rest,
		...chosen,
		items,
		activation,
		expanded,
		defaultExpanded,
		onExpandedChange,
		loadChildren: loadChildren && ((folder, details) => loadChildren(folder, details).then((children) => {
			if (children && !details.signal.aborted) setFetched((all) => ({
				...all,
				[folder]: children
			}));
		})),
		disabled,
		announcement,
		controller: control,
		"aria-keyshortcuts": [onMove && "Alt+Shift+ArrowUp Alt+Shift+ArrowDown Alt+Shift+ArrowLeft Alt+Shift+ArrowRight", onRename && "F2"].filter(Boolean).join(" ") || void 0,
		onPointerDown: press,
		onKeyDownCapture: keys,
		className: `min-h-0 scroll-py-1.5 overflow-x-clip overflow-y-auto rounded-[inherit] outline-none ${NO_BARS} data-dragging:cursor-grabbing data-dragging:[&_[data-tree-row]]:cursor-grabbing ${items.length ? "flex-1 p-1.5" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: sheet,
			className: "relative isolate",
			children: [items.map(node), onMove && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: line,
				"aria-hidden": true,
				className: "pointer-events-none absolute end-2 top-0 z-2 h-0 opacity-0 data-on:opacity-100",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -top-px h-0.5 w-full rounded-full bg-[#0088ff] dark:bg-[#0091ff]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 725,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -start-1 -top-1 size-2 rounded-full bg-[#0088ff] dark:bg-[#0091ff]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 726,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 724,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: ghost,
				"aria-hidden": true,
				"data-glass-skip": "",
				className: "pointer-events-none absolute top-0 left-0 z-1 max-w-48",
				children: lifted && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					...SURFACE_CARD,
					optics: GLASS,
					slack: SLACK,
					className: `flex items-center font-medium whitespace-nowrap transition-opacity duration-150 starting:opacity-0 rounded-[14px] ${s.row} ${s.one} [&_svg]:shrink-0`,
					children: [lifted.icon, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "truncate",
						children: lifted.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 732,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 730,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 728,
				columnNumber: 13
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 723,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 720,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 695,
		columnNumber: 5
	}, this);
	const nothing = !items.length && (typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
		size: "sm",
		title: empty,
		className: "m-auto"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 741,
		columnNumber: 65
	}, this) : empty);
	const spoken = onMove && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "status",
		className: "sr-only",
		children: said
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 743,
		columnNumber: 5
	}, this);
	const width = placed(className);
	if (variant === "glass") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...SURFACE_CARD,
		className: `flex min-w-0 flex-col ${width} ${/(^|\s)!?rounded-/.test(className) ? "" : "rounded-[20px]"} ${className}`,
		children: [
			rows,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 752,
				columnNumber: 9
			}, this),
			nothing,
			spoken
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 750,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: `flex min-w-0 flex-col ${width} ${className}`,
		children: [
			rows,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 761,
				columnNumber: 7
			}, this),
			nothing,
			spoken
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 759,
		columnNumber: 5
	}, this);
}
//#endregion
export { moveTreeItem as n, renameTreeItem as r, GlassTreeView as t };
