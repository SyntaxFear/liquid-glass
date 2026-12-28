import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as toast } from "./toast-parts-DE_z5IBr.js";
import { At as upTo, F as QUIET, G as TONE, Ot as still, V as SLIDE, Vt as useValue, c as FILLED, g as Glyph, j as PICKED_RED, jt as useAnswers, k as PICKED, u as FOCUS, y as INK } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as useFold, n as FOLD_QUICK } from "./glass-alert-ZK55O8LC.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { s as createPopoverController } from "./popover-Do2Qpl-V.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
import { o as GlassPopoverTrigger, r as GlassPopoverContent, t as GlassPopover } from "./glass-popover-DKfIDNEr.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/components/liquid-glass/glass-notification-center.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-notification-center.tsx";
var LABELS = {
	clear: "Clear",
	clearGroup: (group) => `Clear ${group}`,
	more: (count) => `${count} more`,
	less: "Show less",
	unread: (count) => `${count} unread`,
	isUnread: "Unread",
	remove: "Clear",
	markRead: "Mark as read",
	markUnread: "Mark as unread",
	options: "More",
	empty: "No notifications"
};
var MARKS = {
	info: "blue",
	success: "green",
	warning: "orange",
	error: "red"
};
/** What closes the pane it stands in, once one of them has been chosen. */
var Chosen = (0, import_react.createContext)(null);
var MINUTE = 6e4;
var DAY = 24 * (60 * MINUTE);
var beat = (change) => {
	const timer = setInterval(change, 15e3);
	document.addEventListener("visibilitychange", change);
	return () => {
		clearInterval(timer);
		document.removeEventListener("visibilitychange", change);
	};
};
/** The minute it is, as it goes by. `null` on the server and while hydrating: its clock and its zone are not the visitor's. */
var useMinute = () => (0, import_react.useSyncExternalStore)(beat, () => Math.floor(Date.now() / MINUTE), () => null);
var momentOf = (time) => {
	const at = time === void 0 || time === null ? NaN : new Date(time).getTime();
	return Number.isNaN(at) ? null : at;
};
var midnight = (at) => new Date(at).setHours(0, 0, 0, 0);
/** `now`, `5m ago`, `yesterday`, the day of the week, a date. */
function sayWhen(at, minute, locale) {
	const near = new Intl.RelativeTimeFormat(locale, {
		numeric: "auto",
		style: "narrow"
	});
	const since = minute - Math.floor(at / MINUTE);
	if (!since) return near.format(0, "second");
	if (Math.abs(since) < 60) return near.format(-since, "minute");
	if (Math.abs(since) < 360) return near.format(-Math.trunc(since / 60), "hour");
	const now = minute * MINUTE;
	const days = Math.round((midnight(now) - midnight(at)) / DAY);
	if (!days) return near.format(-Math.trunc(since / 60), "hour");
	if (Math.abs(days) === 1) return near.format(-days, "day");
	const as = days > 0 && days < 7 ? { weekday: "short" } : new Date(at).getFullYear() === new Date(now).getFullYear() ? {
		day: "numeric",
		month: "short"
	} : {
		day: "numeric",
		month: "short",
		year: "numeric"
	};
	return new Intl.DateTimeFormat(locale, as).format(at);
}
/** As long as FOLD and FOLD_QUICK take to shut (ms). */
var FOLD_TIME = 250;
/**
* What is to be seen, and for as long as they take to fold those that were a moment ago, each where it stood. `skip` names
* the ones that see to that themselves (a row that was drawn aside). `list` is the same one from render to render, unless
* something in it has changed.
*/
function useKept(list, keyOf, skip) {
	const [state, setState] = (0, import_react.useState)(() => ({
		list,
		kept: list.map((one) => ({
			one,
			leaves: false
		}))
	}));
	let { kept } = state;
	if (state.list !== list) {
		const there = new Set(list.map(keyOf));
		const next = list.map((one) => ({
			one,
			leaves: false
		}));
		kept.forEach(({ one }, i) => {
			const key = keyOf(one);
			if (there.has(key) || skip?.(key)) return;
			const before = i ? keyOf(kept[i - 1].one) : "";
			next.splice(next.findIndex((other) => keyOf(other.one) === before) + 1, 0, {
				one,
				leaves: true
			});
		});
		kept = next;
		setState({
			list,
			kept
		});
	}
	(0, import_react.useEffect)(() => {
		if (!kept.some(({ leaves }) => leaves)) return;
		const timer = setTimeout(() => setState((now) => ({
			...now,
			kept: now.kept.filter(({ leaves }) => !leaves)
		})), FOLD_TIME);
		return () => clearTimeout(timer);
	}, [kept]);
	return kept;
}
/** Whether it is open: at once with `starts`, else it opens from nothing. */
function useOpening(open, starts) {
	const [on, setOn] = (0, import_react.useState)(open && starts);
	(0, import_react.useLayoutEffect)(() => {
		if (on === open) return;
		document.body.offsetHeight;
		setOn(open);
		followGlass(document.body);
	}, [on, open]);
	return on;
}
/** False for what is there with the first render, true for what comes later. */
function useSettled() {
	const [settled, setSettled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setSettled(true), []);
	return settled;
}
function Fold({ open, starts, children, ...rest }) {
	const on = useOpening(open, starts);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...rest,
		"data-folded": on ? void 0 : "",
		inert: !on,
		className: FOLD_QUICK,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "min-h-0 overflow-clip",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 249,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 248,
		columnNumber: 5
	}, this);
}
/** What is there with nothing to show: it opens as the last group folds. */
function Nothing({ open, children }) {
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, open);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-folded": folded ? "" : void 0,
		inert: folded,
		className: FOLD_QUICK,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: inner,
			className: "min-h-0 overflow-clip",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 261,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 260,
		columnNumber: 5
	}, this);
}
/** Groups that are put in another order go there from where they stood. (A class: only it sees the page right before React moves them.) */
var Moves = class extends import_react.Component {
	groups = () => [...this.props.box.current?.querySelectorAll("[data-glass-notification-group]") ?? []];
	getSnapshotBeforeUpdate(before) {
		return before.order === this.props.order || still() ? null : new Map(this.groups().map((el) => [el, el.getBoundingClientRect().top]));
	}
	componentDidUpdate(_, __, tops) {
		if (!tops) return;
		const now = this.groups().map((el) => [el, (tops.get(el) ?? NaN) - el.getBoundingClientRect().top]);
		for (const [el, by] of now) if (Math.abs(by) >= 1) el.animate({ translate: [`0 ${by}px`, "0 0"] }, SLIDE);
	}
	render() {
		return this.props.children;
	}
};
/**
* The notifications as they are seen: yours, but for the moment between what was done to them here and your answer, which
* may come late. `now` has them before a render does, for what is asked twice.
*/
function useItems(given, first, onChange) {
	const [items, setItems] = (0, import_react.useState)(given ?? first);
	const now = (0, import_react.useRef)(items);
	const tell = useAnswers(given, () => now.current, () => {
		if (!given) return;
		now.current = given;
		setItems(given);
	});
	const latest = (0, import_react.useRef)({
		tell,
		onChange
	});
	latest.current = {
		tell,
		onChange
	};
	return [
		items,
		(0, import_react.useCallback)((next) => {
			now.current = next;
			setItems(next);
			latest.current.tell(next);
			latest.current.onChange?.(next);
		}, []),
		now
	];
}
var CenterContext = (0, import_react.createContext)(null);
var useCenter = () => (0, import_react.useContext)(CenterContext);
var ROW = "[data-glass-item-press],[data-glass-item-more]";
function Row({ item, leaves, starts }) {
	const { labels, locale, minute, remove, mark } = useCenter();
	const chosen = (0, import_react.useContext)(Chosen);
	const on = useOpening(!leaves, starts);
	const end = (0, import_react.useRef)(null);
	const { id, title, description, media, type, time, read = false, actions, href, onSelect } = item;
	const at = momentOf(time);
	const row = () => end.current?.closest("[data-glass-item-row]") ?? null;
	const ways = [{
		label: labels.remove,
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "trash" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 338,
			columnNumber: 35
		}, this),
		tone: "red",
		onSelect: () => remove(id, row())
	}, {
		label: read ? labels.markUnread : labels.markRead,
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: read ? "info" : "check" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 339,
			columnNumber: 64
		}, this),
		tone: "blue",
		onSelect: () => mark(id, !read)
	}];
	const press = (event) => {
		onSelect?.(event);
		if (!read) mark(id, true);
		chosen?.();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
		"data-glass-notification": id,
		"data-folded": on ? void 0 : "",
		inert: !on,
		title,
		description,
		media: media ?? (type && MARKS[type] && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
			name: type,
			className: `size-5! ${TONE[MARKS[type]].text}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 353,
			columnNumber: 47
		}, this)),
		meta: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: end,
			className: "flex items-center gap-2",
			children: [
				at !== null && minute !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("time", {
					dateTime: new Date(at).toISOString(),
					children: sayWhen(at, minute, locale)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 356,
					columnNumber: 46
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `size-2 rounded-full transition-[opacity,scale] duration-150 motion-reduce:transition-opacity ${PICKED} ${FILLED} ${read ? "scale-50 opacity-0" : ""}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 358,
					columnNumber: 11
				}, this),
				!read && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "sr-only fixed!",
					children: labels.isUnread
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 359,
					columnNumber: 21
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 355,
			columnNumber: 9
		}, this),
		actions,
		href,
		onClick: href !== void 0 || onSelect ? press : void 0,
		swipeActions: ways,
		moreLabel: labels.options
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 347,
		columnNumber: 5
	}, this);
}
function Group({ group, leaves, starts }) {
	const { labels, maxVisible, clear, gone } = useCenter();
	const { name, items } = group;
	const [open, setOpen] = (0, import_react.useState)(false);
	const id = (0, import_react.useId)();
	const settled = useSettled();
	const most = name ? Math.max(1, Math.floor(maxVisible) || 1) : Infinity;
	const rest = items.length - most;
	const skip = (0, import_react.useCallback)((key) => gone.current.has(key), [gone]);
	const rows = useKept((0, import_react.useMemo)(() => (open ? items : items.slice(0, most)).filter((item) => !leaves || !gone.current.has(item.id)), [
		items,
		open,
		most,
		leaves,
		gone
	]), idOf, skip);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fold, {
		open: !leaves,
		starts,
		"data-glass-notification-group": name,
		role: name ? "group" : void 0,
		"aria-labelledby": name ? `${id}-name` : void 0,
		children: [name && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex min-h-9 items-center gap-1 ps-5 pe-2 pt-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					id: `${id}-name`,
					className: `min-w-0 flex-1 truncate text-[13px] leading-5 font-semibold text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
					children: name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 388,
					columnNumber: 11
				}, this),
				rest > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "sm",
					variant: "bare",
					"aria-expanded": open,
					"aria-describedby": `${id}-name`,
					onClick: () => setOpen(!open),
					children: [open ? labels.less : labels.more(rest), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: `transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 394,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 392,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "sm",
					variant: "bare",
					iconOnly: true,
					"aria-label": labels.clearGroup(name),
					onClick: (event) => clear(group, event.currentTarget),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 398,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 397,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 387,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
			variant: "bare",
			"aria-labelledby": name ? `${id}-name` : void 0,
			className: name ? "px-1.5 pb-1.5" : "",
			children: rows.map(({ one, leaves: goes }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				item: one,
				leaves: goes,
				starts: !settled
			}, one.id, false, {
				fileName: _jsxFileName,
				lineNumber: 404,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 402,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 385,
		columnNumber: 5
	}, this);
}
/** The panel gets lower as they fold, over a page that stands still. */
var SLACK = {
	y: 48,
	fixedWidth: true
};
var idOf = ({ id }) => id;
var nameOf = ({ name }) => name;
var orderOf = (groups) => JSON.stringify(groups.map(nameOf));
/** By their group, in the order of the newest of each. (Two with one id are one: the first.) */
function groupsOf(items) {
	const seen = /* @__PURE__ */ new Set();
	const groups = /* @__PURE__ */ new Map();
	for (const item of items) {
		if (seen.has(item.id)) continue;
		seen.add(item.id);
		const name = item.group ?? "";
		const all = groups.get(name);
		if (all) all.push(item);
		else groups.set(name, [item]);
	}
	return [...groups].map(([name, all]) => ({
		name,
		items: all
	}));
}
/** The groups. While somebody is at them they keep their places, or one would go from under the hand: only a new one comes in, on top. */
function useGroups(items, used) {
	const groups = (0, import_react.useMemo)(() => groupsOf(items), [items]);
	const [order, setOrder] = (0, import_react.useState)(() => groups.map(nameOf));
	const names = groups.map(nameOf);
	const next = used ? [...names.filter((name) => !order.includes(name)), ...order.filter((name) => names.includes(name))] : names;
	if (JSON.stringify(next) !== JSON.stringify(order)) setOrder(next);
	return (0, import_react.useMemo)(() => [...groups].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name)), [groups, order]);
}
function GlassNotificationCenter({ items: given, defaultItems = [], onItemsChange, variant = "panel", title = "Notifications", maxVisible = 3, empty, labels: words, locale: asked, className = "", ref, ...rest }) {
	const [items, change, now] = useItems(given, defaultItems, onItemsChange);
	const labels = (0, import_react.useMemo)(() => ({
		...LABELS,
		...words
	}), [words]);
	const locale = usePageLocale(asked);
	const minute = useMinute();
	const root = (0, import_react.useRef)(null);
	const id = (0, import_react.useId)();
	const settled = useSettled();
	const gone = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useLayoutEffect)(() => {
		for (const item of items) gone.current.delete(item.id);
	});
	const [near, setNear] = (0, import_react.useState)(false);
	const [within, setWithin] = (0, import_react.useState)(false);
	const groups = useGroups(items, near || within);
	const kept = useKept(groups, nameOf);
	const unread = new Set(items.filter((item) => !item.read).map(idOf)).size;
	const hold = (0, import_react.useCallback)((el) => {
		root.current = el;
		if (typeof ref === "function") return ref(el);
		if (ref) ref.current = el;
	}, [ref]);
	/** The focus goes to the group that takes the place of one that goes, or to the whole. */
	const handOn = (0, import_react.useCallback)((from) => {
		const all = [...root.current?.querySelectorAll("[data-glass-notification-group]:not([inert])") ?? []];
		const own = from?.closest("[data-glass-notification-group]");
		const at = own ? all.indexOf(own) : -1;
		((own && (all[at + 1] ?? all[at - 1]))?.querySelector(ROW) ?? root.current)?.focus({ preventScroll: true });
	}, []);
	const center = (0, import_react.useMemo)(() => ({
		labels,
		locale,
		minute,
		maxVisible,
		gone,
		mark: (one, read) => change(now.current.map((item) => item.id === one ? {
			...item,
			read
		} : item)),
		remove: (one, row) => {
			gone.current.add(one);
			if (row?.parentElement?.querySelectorAll("[data-glass-item-row]:not([inert])").length === 1 && root.current?.contains(document.activeElement)) handOn(row);
			change(now.current.filter((item) => item.id !== one));
		},
		clear: (group, from) => {
			handOn(from);
			const going = new Set(group.items.map(idOf));
			change(now.current.filter((item) => !going.has(item.id)));
		}
	}), [
		labels,
		locale,
		minute,
		maxVisible,
		change,
		now,
		handOn
	]);
	const none = !items.length;
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CenterContext, {
		value: center,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex min-h-11 shrink-0 items-center gap-2 ps-5 pe-2 pt-2 pb-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					id: `${id}-title`,
					className: "min-w-0 truncate text-[17px] leading-6 font-semibold",
					children: title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 520,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `min-w-0 flex-1 truncate text-[13px] leading-5 tabular-nums ${QUIET}`,
					children: unread > 0 && labels.unread(unread)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 523,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "sm",
					inert: none,
					className: none ? "opacity-0" : "",
					onClick: () => {
						root.current?.focus({ preventScroll: true });
						change([]);
					},
					children: labels.clear
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 524,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 519,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			"aria-label": rest["aria-label"],
			"aria-labelledby": rest["aria-label"] ? void 0 : rest["aria-labelledby"] ?? `${id}-title`,
			className: "min-h-0 flex-1 rounded-b-[inherit]",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Moves, {
				order: orderOf(groups),
				box: root,
				children: kept.map(({ one, leaves }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group, {
					group: one,
					leaves,
					starts: !settled
				}, one.name, false, {
					fileName: _jsxFileName,
					lineNumber: 539,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 537,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Nothing, {
				open: none,
				children: empty ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
					size: "sm",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
						"aria-hidden": true,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: 2,
						strokeLinecap: "round",
						strokeLinejoin: "round",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: BELL }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 548,
							columnNumber: 19
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 547,
						columnNumber: 17
					}, this),
					title: labels.empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 544,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 542,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 536,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 518,
		columnNumber: 5
	}, this);
	const most = /(^|\s)!?(h-|max-h-|size-)/.test(className) ? "" : variant === "bare" ? "" : "max-h-128";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[22px]";
	const own = {
		"aria-labelledby": rest["aria-label"] ? void 0 : `${id}-title`,
		...rest,
		role: "group",
		"data-glass-notifications": "",
		ref: hold,
		tabIndex: -1,
		onPointerEnter: (event) => {
			rest.onPointerEnter?.(event);
			setNear(true);
		},
		onPointerLeave: (event) => {
			rest.onPointerLeave?.(event);
			setNear(false);
		},
		onFocus: (event) => {
			rest.onFocus?.(event);
			setWithin(true);
		},
		onBlur: (event) => {
			rest.onBlur?.(event);
			if (!event.currentTarget.contains(event.relatedTarget)) setWithin(false);
		},
		className: `not-prose flex flex-col ${most} ${corners} ${upTo(className, variant === "bare" ? "w-full" : "w-88")} ${FOCUS} ${className}`
	};
	if (variant === "bare") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...own,
		className: `${INK} ${own.className}`,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 586,
		columnNumber: 34
	}, this);
	if (variant === "glass") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...SURFACE_CARD,
		...own,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 589,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		...own,
		slack: SLACK,
		children: inside
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 594,
		columnNumber: 5
	}, this);
}
var BELL = "M6 10a6 6 0 0 1 12 0c0 4.5 2 5.5 2 7H4c0-1.5 2-2.5 2-7M10 20.2a2.2 2.2 0 0 0 4 0";
/** The count is centred on the button's round edge, and a long one grows outwards. (Placed from the icon: what holds that may be moved, by the glass as it opens.) */
var BELL_SIZES = {
	sm: {
		button: "size-8",
		icon: "[&_svg]:size-4",
		badge: "start-[calc(50%+3px)] -top-[11px] h-4 min-w-4 px-1 text-[10px] leading-4"
	},
	md: {
		button: "size-10",
		icon: "[&_svg]:size-5",
		badge: "start-[calc(50%+4px)] -top-3.5 h-5 min-w-5 px-1.5 text-xs leading-5"
	},
	lg: {
		button: "size-12",
		icon: "[&_svg]:size-6",
		badge: "start-[calc(50%+7px)] -top-[15px] h-5 min-w-5 px-1.5 text-xs leading-5"
	}
};
/** A button with a bell and the count of what is unread, that opens into the notifications. */
function GlassNotificationBell({ items: given, defaultItems = [], onItemsChange, size = "md", icon, label = "Notifications", readOnClose = true, align = "end", className = "", title, maxVisible, empty, labels, locale, open: isOpen, defaultOpen = false, onOpenChange, ...popover }) {
	const [items, change, now] = useItems(given, defaultItems, onItemsChange);
	const [open, setOpen] = useValue(isOpen, defaultOpen);
	const [controller] = (0, import_react.useState)(() => createPopoverController());
	const s = BELL_SIZES[size];
	const unread = new Set(items.filter((item) => !item.read).map(idOf)).size;
	const said = unread ? `${label}, ${(labels?.unread ?? LABELS.unread)(unread)}` : label;
	const was = (0, import_react.useRef)(open);
	(0, import_react.useEffect)(() => {
		if (was.current && !open && readOnClose && now.current.some((item) => !item.read)) change(now.current.map((item) => item.read ? item : {
			...item,
			read: true
		}));
		was.current = open;
	}, [
		open,
		readOnClose,
		change,
		now
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopover, {
		...popover,
		controller,
		open,
		onOpenChange: (next, details) => {
			onOpenChange?.(next, details);
			if (!details.canceled) setOpen(next);
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTrigger, {
			"aria-label": said,
			className: `${s.button} px-0! ${s.icon} ${className}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative grid place-items-center",
				children: [icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
					"aria-hidden": true,
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: 1.75,
					strokeLinecap: "round",
					strokeLinejoin: "round",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: BELL }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 657,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 656,
					columnNumber: 13
				}, this), unread > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `absolute grid contain-layout place-items-center rounded-full ${s.badge} font-semibold tabular-nums transition-opacity duration-150 ${PICKED_RED} ${open ? "opacity-0" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
						value: Math.min(unread, 99),
						text: unread > 99 ? "99+" : void 0
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 663,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 662,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 654,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 653,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverContent, {
			over: "edge",
			align,
			initialFocus: "content",
			"aria-label": typeof title === "string" ? title : label,
			className: "w-88 rounded-[22px] p-0",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Chosen, {
				value: () => controller.close(),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNotificationCenter, {
					variant: "bare",
					items,
					onItemsChange: change,
					title,
					maxVisible,
					empty,
					labels,
					locale,
					className: "max-h-[min(28rem,100dvh-6rem)]"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 670,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 669,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 668,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 644,
		columnNumber: 5
	}, this);
}
/**
* What the toaster says, kept: the notifications for a GlassNotificationCenter or a bell, and the function that changes
* them (its `onItemsChange`). One that is updated while it shows changes here too, `toast.promise` is kept once it has
* settled, and what is read or cleared here leaves the toaster.
*/
function useToastNotifications({ toaster = toast, defaultItems = [], limit = 50, from } = {}) {
	const [items, setItems] = (0, import_react.useState)(defaultItems);
	const latest = (0, import_react.useRef)({
		items,
		limit,
		from
	});
	latest.current = {
		items,
		limit,
		from
	};
	/** By its id: when a toast came, and which of its versions was kept. */
	const known = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	(0, import_react.useEffect)(() => {
		const read = () => {
			const news = [];
			const said = /* @__PURE__ */ new Map();
			for (const one of toaster.toasts()) {
				if (one.type === "loading") continue;
				const last = known.current.get(one.id);
				if (last?.order === one.order && last.version === one.version) continue;
				const extra = latest.current.from?.(one);
				known.current.set(one.id, {
					order: one.order,
					version: one.version
				});
				if (extra === null) continue;
				const what = {
					title: one.title,
					description: one.description,
					type: one.type === "default" ? void 0 : one.type,
					href: one.action?.href,
					...extra
				};
				if (last?.order === one.order) said.set(one.id, what);
				else news.push({
					time: /* @__PURE__ */ new Date(),
					...what,
					id: one.id
				});
			}
			if (!news.length && !said.size) return;
			const fresh = new Set(news.map(idOf));
			setItems((now) => [...news, ...now.filter((item) => !fresh.has(item.id)).map((item) => said.has(item.id) ? {
				...item,
				...said.get(item.id)
			} : item)].slice(0, latest.current.limit));
		};
		read();
		return toaster.subscribe(read);
	}, [toaster]);
	return [items, (0, import_react.useCallback)((next) => {
		const unread = new Set(next.filter((item) => !item.read).map(idOf));
		setItems(next);
		for (const one of toaster.toasts()) if (!unread.has(one.id) && latest.current.items.some((item) => item.id === one.id)) toaster.dismiss(one.id);
	}, [toaster])];
}
//#endregion
export { GlassNotificationCenter as n, useToastNotifications as r, GlassNotificationBell as t };
