import { H as deriveState, P as sameValue } from "./use-primitive-DejIAsVb.js";
import { t as trusted } from "./trusted-fmhufAZS.js";
import { u as sourceOf } from "./input-source-DasRPhVJ.js";
import { c as matchRanges, l as matchSegments, o as foldText, s as leadingSpaces } from "./typeahead-Beddo79X.js";
import { D as createListboxEngine, I as toListItem, M as isGroup, N as isSeparator } from "./press-keeps-focus-CBA-sbIF.js";
import { r as later } from "./bound-keys-ymtEjDSv.js";
import { t as announce } from "./announce-DlDFDh80.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
function textMatches(text, query, mode) {
	const needle = foldText(query.trim());
	if (!needle) return true;
	const haystack = foldText(text);
	return mode === "startsWith" ? haystack.startsWith(needle, leadingSpaces(haystack)) : haystack.includes(needle);
}
function itemScore(item, query, filter) {
	if (filter === false || filter === void 0 || !query.trim()) return 1;
	if (typeof filter === "function") {
		const result = filter(item, query);
		return typeof result === "number" ? Math.max(0, result) : result ? 1 : 0;
	}
	return [item.label, ...item.keywords ?? []].some((text) => textMatches(text, query, filter)) ? 1 : 0;
}
function itemMatches(item, query, filter) {
	return itemScore(item, query, filter) > 0;
}
function filterData(data, query, filter, { rank = false } = {}) {
	if (filter === false || filter === void 0 || !query.trim()) return data;
	if (rank) return rankData(data, query, filter);
	const result = [];
	let separator;
	const keep = (entry) => {
		if (separator && result.length) result.push(separator);
		separator = void 0;
		result.push(entry);
	};
	for (const entry of data) {
		if (isSeparator(entry)) {
			separator = entry;
			continue;
		}
		if (isGroup(entry)) {
			const items = entry.items.filter((child) => itemMatches(toListItem(child), query, filter));
			if (items.length) keep({
				...entry,
				items
			});
			continue;
		}
		if (itemMatches(toListItem(entry), query, filter)) keep(entry);
	}
	return result;
}
var byScore = (a, b) => b.score - a.score;
function rankData(data, query, filter) {
	const ranked = [];
	let separator;
	const keep = (entry, score) => {
		ranked.push({
			entry,
			score,
			separator: ranked.length ? separator : void 0
		});
		separator = void 0;
	};
	for (const entry of data) {
		if (isSeparator(entry)) {
			separator = entry;
			continue;
		}
		if (isGroup(entry)) {
			const items = [];
			for (const child of entry.items) {
				const score2 = itemScore(toListItem(child), query, filter);
				if (score2 > 0) items.push({
					entry: child,
					score: score2
				});
			}
			if (!items.length) continue;
			items.sort(byScore);
			keep({
				...entry,
				items: items.map((item) => item.entry)
			}, items[0].score);
			continue;
		}
		const score = itemScore(toListItem(entry), query, filter);
		if (score > 0) keep(entry, score);
	}
	const sorted = [...ranked].sort(byScore);
	if (sorted.some((item, index) => item !== ranked[index])) return sorted.map((item) => item.entry);
	return ranked.flatMap((item) => item.separator ? [item.separator, item.entry] : [item.entry]);
}
var filtering = {
	data: filterData,
	matches: itemMatches
};
function createFilteredListbox(config) {
	return createListboxEngine(config, filtering);
}
function filterAttribute(modes, fallback) {
	return (attribute) => {
		if (attribute === null) return;
		if (attribute === "false") return false;
		return modes.includes(attribute) ? attribute : fallback;
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/field-name.js
function fieldNameOf(el, id) {
	const labelledBy = el.getAttribute("aria-labelledby");
	if (labelledBy && labelledBy !== `${id}-label`) return { labelledBy };
	const labels = [...el.labels ?? []].map((label2) => label2.id).filter(Boolean);
	if (labels.length) return { labelledBy: labels.join(" ") };
	const label = el.getAttribute("aria-label");
	return label ? { label } : null;
}
function bindFieldName(el, store, id) {
	later(store, (draft) => {
		const next = fieldNameOf(el, id);
		if (JSON.stringify(next) !== JSON.stringify(store.get().fieldName)) draft.fieldName = next;
	});
}
function listName(state, id) {
	const named = state.labeled ? null : state.fieldName;
	return {
		"aria-labelledby": state.labeled ? `${id}-label` : named && "label" in named ? void 0 : named?.labelledBy ?? `${id}-input`,
		"aria-label": named && "label" in named ? named.label : void 0
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-listing.js
var noListing = {};
function keepListing(store, listbox, selection) {
	let last;
	deriveState({ store }, ["listing"], (state) => {
		const inputs = [...listbox.listingInputs(), ...selection?.inputs() ?? []];
		if (!last || !sameValue(inputs, last.inputs)) {
			const next = listbox.listing(selection?.entry);
			last = {
				inputs,
				listing: sameEntries(state.listing, next) ? state.listing : next
			};
		}
		return { listing: last.listing };
	}, { live: false });
}
function sameEntries(a, b) {
	for (const key in a) if (a[key] !== b[key]) return false;
	for (const key in b) if (typeof a[key] !== "string") return false;
	return true;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/lists/listbox-search.js
function describeList(change) {
	if (change.type === "removed") return `${change.label} removed`;
	if (change.loading) return "Loading";
	if (!change.count) return "No results";
	return change.count === 1 ? "1 result" : `${change.count} results`;
}
function matchMode(filter) {
	return filter === "contains" || filter === "startsWith" || filter === "fuzzy" ? filter : void 0;
}
var unmatched = (text) => ({
	segments: [{
		text,
		match: false
	}],
	matched: false
});
function itemTextPart() {
	const memo = /* @__PURE__ */ new WeakMap();
	const stateOf = (api, key, text) => {
		const { matchQuery, matchMode: mode } = api.internal;
		const query = mode() ? matchQuery() : "";
		let cache = memo.get(api);
		if (!cache) memo.set(api, cache = /* @__PURE__ */ new Map());
		const last = cache.get(key);
		if (last && last.text === text && last.query === query) return last.state;
		const ranges = query.trim() ? matchRanges(text, query, mode()) : [];
		const state = ranges.length ? {
			segments: matchSegments(text, ranges),
			matched: true
		} : last && !last.state.matched && last.text === text ? last.state : unmatched(text);
		cache.set(key, {
			text,
			query,
			state
		});
		return state;
	};
	return {
		props: {
			text: "string",
			write: "boolean",
			id: "id"
		},
		state: (state, { api, key, props }) => stateOf(api, key, props.text),
		attrs: (state, { api, key, props }) => ({ "data-matched": stateOf(api, key, props.text).matched ? "" : void 0 }),
		bind(el, { api, key, props, store }) {
			if (!props.write) return;
			let written;
			const write = () => {
				const next = stateOf(api, key, props.text);
				if (next === written) return;
				written = next;
				el.replaceChildren(...next.segments.map(({ text, match }) => {
					if (!match) return text;
					const mark = el.ownerDocument.createElement("mark");
					mark.textContent = text;
					return mark;
				}));
			};
			write();
			const unsubscribe = store.subscribe(write);
			return () => {
				unsubscribe();
				el.textContent = props.text;
			};
		}
	};
}
var opensIntoList = (event) => !!event && trusted(event) && sourceOf(event) === "virtual";
var ANNOUNCE_DELAY = 500;
function announceResults({ store, query, count, loading, shown, silent, announcement }) {
	let timer;
	let previousQuery = query();
	let previousLoading = loading();
	let waiting = false;
	const say = () => {
		timer = void 0;
		if (!shown() || silent() || !query().trim()) return;
		const change = {
			type: "results",
			count: count(),
			query: query(),
			loading: loading()
		};
		const message = (announcement() ?? describeList)(change);
		if (message) announce(message);
		waiting = change.loading;
	};
	store.subscribe(() => {
		const next = query();
		const nowLoading = loading();
		const typed = next !== previousQuery;
		const arrived = previousLoading && !nowLoading && waiting;
		previousQuery = next;
		previousLoading = nowLoading;
		if (!typed && !arrived) return;
		clearTimeout(timer);
		timer = setTimeout(say, ANNOUNCE_DELAY);
	});
}
function createLoadMore({ count, status, onLoadMore }) {
	let requestedAt = -1;
	function reached() {
		const load = onLoadMore();
		const current = status();
		if (!load || current === "loading") return;
		if (count() === requestedAt && current !== "error") return;
		requestedAt = count();
		load();
	}
	function bind(el) {
		const onScroll = (event) => {
			const target = event.target;
			if (!(target instanceof HTMLElement)) return;
			if (target.scrollTop + target.clientHeight >= target.scrollHeight - 40) reached();
		};
		el.addEventListener("scroll", onScroll, {
			capture: true,
			passive: true
		});
		return () => el.removeEventListener("scroll", onScroll, { capture: true });
	}
	return {
		reached,
		bind
	};
}
//#endregion
export { matchMode as a, noListing as c, createFilteredListbox as d, filterAttribute as f, itemTextPart as i, bindFieldName as l, createLoadMore as n, opensIntoList as o, describeList as r, keepListing as s, announceResults as t, listName as u };
