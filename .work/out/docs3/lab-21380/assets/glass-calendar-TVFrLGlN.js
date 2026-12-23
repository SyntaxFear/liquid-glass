import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { h as clamp } from "./engine-BkCMjP0V.js";
import { U as createController, c as slotIn, f as usePart, m as require_jsx_runtime, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { C as watchFormDisabled, p as isDisabled } from "./form-BsPiX7lj.js";
import { i as dispatch, n as createChange } from "./input-source-DasRPhVJ.js";
import { n as localeOf, t as bindPageLocale } from "./locale-yyy-qnH_.js";
import { Et as softButton, G as TONE, I as QUIET_ON_GLASS, f as FRAMED, g as Glyph, k as PICKED, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { t as createFocusRecovery } from "./focus-recovery-BYGag6qh.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as usePageLocale, b as daysBetween, c as weekdaysOf, d as formatDateRange, f as monthNames, g as addMonths, h as addDays, k as weekday, l as dateFormatter, m as weekdayNames, o as useToday, p as todayDate, s as weekNumber, u as formatDate, v as clampDate, w as isISODate } from "./glass-dates-CewpiWqR.js";
import { t as firstDayOfWeek } from "./week-COz3jgf5.js";
import { a as matchesDate, c as moveDate, d as rangeTo, f as selectedDates, i as isISOMonth, l as normalizeValue, n as gridWeeks, o as monthOf, p as visibleRange, r as isAllowedRange, s as monthToShow, t as addMonthsTo, u as pressRange } from "./calendar-model-DCsxS0du.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/calendar/calendar-api.js
var dateOrNull = (value) => isISODate(value) ? value : null;
var calendarSettings = (options) => ({
	mode: options.mode ?? "single",
	min: dateOrNull(options.min),
	max: dateOrNull(options.max),
	unavailable: options.unavailable ?? null,
	disabled: !!options.disabled,
	readOnly: !!options.readOnly,
	deselectable: !!options.deselectable,
	months: Number.isFinite(options.months) ? Math.max(1, Math.floor(options.months)) : 1,
	pageBy: options.pageBy ?? "month",
	locale: options.locale ?? null,
	weekStartsOn: options.weekStartsOn === void 0 ? null : (options.weekStartsOn % 7 + 7) % 7,
	weekdayFormat: options.weekdayFormat ?? "short",
	monthFormat: options.monthFormat ?? "long",
	fixedWeeks: options.fixedWeeks ?? false,
	showOutsideDays: options.showOutsideDays ?? true,
	minDays: options.minDays,
	maxDays: options.maxDays,
	allowUnavailable: options.allowUnavailable ?? false
});
var weekStartOf = (state) => state.weekStartsOn ?? firstDayOfWeek(localeOf(state));
var unavailableDate = (state, date) => matchesDate(date, state.unavailable);
var outOfBounds = (state, date) => state.min !== null && date < state.min || state.max !== null && date > state.max;
var blockedDate = (state, date) => outOfBounds(state, date) || unavailableDate(state, date);
var sameDates = (a, b) => String(a) === String(b);
var gridMonth = (state, offset) => addMonthsTo(state.month, offset ?? 0);
var isOutside = (state, props) => monthOf(props.value) !== gridMonth(state, props.offset);
var rangeRules = (state) => ({
	minDays: state.minDays,
	maxDays: state.maxDays,
	allowUnavailable: state.allowUnavailable,
	isUnavailable: (date) => unavailableDate(state, date)
});
function isPickable(state, value) {
	if (isDisabled(state) || state.readOnly) return false;
	const dates = selectedDates(normalizeValue(state.mode, value));
	if ([value].flat().some((date) => date != null && !dates.includes(date)) || dates.some((date) => blockedDate(state, date))) return false;
	return state.mode !== "range" || !dates.length || isAllowedRange(dates[0], dates[1], rangeRules(state));
}
var refusedEnd = (state, date) => state.mode === "range" && state.anchor !== null && date !== state.anchor && rangeTo(state.anchor, date, rangeRules(state)) === null;
function initialMonth(options, value) {
	if (isISOMonth(options.month)) return options.month;
	if (isISOMonth(options.defaultMonth)) return options.defaultMonth;
	const [selected] = selectedDates(value);
	if (selected) return monthOf(selected);
	const today = dateOrNull(options.today) ?? todayDate(options.timeZone);
	return monthOf(clampDate(today, dateOrNull(options.min), dateOrNull(options.max)));
}
function shownRange(state) {
	if (state.mode !== "range") return null;
	if (state.anchor !== null) return (state.hover === null ? null : rangeTo(state.anchor, state.hover, rangeRules(state))) ?? [state.anchor, state.anchor];
	return state.value;
}
var preferredFor;
function preferredDate(state) {
	if (preferredFor?.state === state) return preferredFor.date;
	const { start, end } = visibleRange(state.month, state.months);
	const shows = (date2) => date2 >= start && date2 <= end && !blockedDate(state, date2);
	let date = selectedDates(state.value).find(shows) ?? (state.today !== null && shows(state.today) ? state.today : void 0);
	if (date === void 0) {
		const first = clampDate(start, state.min, state.max);
		date = first;
		for (let day = first; day <= end; day = addDays(day, 1)) if (!blockedDate(state, day)) {
			date = day;
			break;
		}
	}
	preferredFor = {
		state,
		date
	};
	return date;
}
function headingLabel(state) {
	const locale = localeOf(state);
	const options = {
		month: state.monthFormat,
		year: "numeric"
	};
	const first = `${state.month}-01`;
	if (state.months === 1) return formatDate(first, locale, options);
	return formatDateRange(first, `${addMonthsTo(state.month, state.months - 1)}-01`, locale, options);
}
var selectCache = /* @__PURE__ */ new Map();
function selectState(state, kind) {
	const locale = localeOf(state);
	const key = `${kind}|${state.month}|${locale}|${state.monthFormat}|${state.min}|${state.max}|${isDisabled(state)}`;
	let cached = selectCache.get(key);
	if (!cached) {
		if (selectCache.size > 50) selectCache.clear();
		selectCache.set(key, cached = buildSelectState(state, kind, locale));
	}
	return cached;
}
function buildSelectState(state, kind, locale) {
	const year = Number(state.month.slice(0, 4));
	const first = state.min && monthOf(state.min);
	const last = state.max && monthOf(state.max);
	const months = kind === "month";
	const from = months ? 1 : Math.min(year, first ? Number(first.slice(0, 4)) : year - 10);
	const to = months ? 12 : Math.max(year, last ? Number(last.slice(0, 4)) : year + 10);
	const names = monthNames(locale, state.monthFormat);
	const format = dateFormatter(locale, { year: "numeric" });
	return {
		value: months ? Number(state.month.slice(5, 7)) : year,
		options: Array.from({ length: to - from + 1 }, (_, index) => {
			const value = from + index;
			const month = `${year}-${String(value).padStart(2, "0")}`;
			return {
				value,
				label: months ? names[index] : format.format((/* @__PURE__ */ new Date(0)).setUTCFullYear(value, 0, 1)),
				disabled: months && (!!first && month < first || !!last && month > last)
			};
		}),
		disabled: isDisabled(state)
	};
}
function selectedMonth(state, kind, picked) {
	const [year, month] = state.month.split("-");
	const target = kind === "month" ? `${year}-${String(picked).padStart(2, "0")}` : `${String(picked).padStart(4, "0")}-${month}`;
	if (state.min !== null && target < monthOf(state.min)) return monthOf(state.min);
	if (state.max !== null && target > monthOf(state.max)) return monthOf(state.max);
	return target;
}
function stepTarget(state, direction) {
	const by = state.pageBy === "page" ? state.months : 1;
	return {
		month: addMonthsTo(state.month, direction * by),
		disabled: isDisabled(state) || (direction < 0 ? state.min !== null && monthOf(state.min) >= state.month : state.max !== null && monthOf(state.max) <= addMonthsTo(state.month, state.months - 1))
	};
}
var grids = /* @__PURE__ */ new Map();
function gridState(state, offset) {
	const month = gridMonth(state, offset);
	const weekStartsOn = weekStartOf(state);
	const locale = localeOf(state);
	const first = offset === 0;
	const last = offset === state.months - 1;
	const key = `${month}|${locale}|${state.monthFormat}|${weekStartsOn}|${state.fixedWeeks}|${state.showOutsideDays}|${first}|${last}`;
	let grid = grids.get(key);
	if (!grid) {
		if (grids.size > 50) grids.clear();
		grid = {
			month,
			label: formatDate(`${month}-01`, locale, {
				month: state.monthFormat,
				year: "numeric"
			}),
			weekdays: Array.from({ length: 7 }, (_, index) => (weekStartsOn + index) % 7),
			weeks: gridWeeks(month, {
				weekStartsOn,
				fixedWeeks: state.fixedWeeks,
				showOutsideDays: state.showOutsideDays,
				first,
				last
			})
		};
		grids.set(key, grid);
	}
	return grid;
}
function dayState(state, props) {
	const date = props.value;
	const range = shownRange(state);
	const selected = range ? date >= range[0] && date <= range[1] : state.mode === "multiple" ? state.value.includes(date) : state.value === date;
	return {
		date,
		label: dateFormatter(localeOf(state), { day: "numeric" }).format(Date.UTC(2e3, 0, Number(date.slice(8)))),
		selected,
		today: state.today === date,
		outside: isOutside(state, props),
		disabled: isDisabled(state) || blockedDate(state, date) || refusedEnd(state, date),
		unavailable: unavailableDate(state, date),
		rangeStart: !!range && range[0] === date,
		rangeEnd: !!range && range[1] === date,
		inRange: selected && !!range
	};
}
function calendarApi(shared, hooks = {}) {
	const context = shared;
	const { store, options, element } = context;
	const change = createChange(context);
	const roving = createRovingFocus(context, {
		slot: "day",
		key: "focused",
		disabled: (day) => blockedDate(store.get(), day.key),
		focusable: (day) => !isDisabled(store.get()) && !isOutside(store.get(), day.props) && !outOfBounds(store.get(), day.key),
		preferred: (day) => day.key === preferredDate(store.get()),
		claims: (state, day) => !isOutside(state, day.props) && day.key === preferredDate(state),
		move: (event, { from, rtl }) => {
			if (event.ctrlKey || event.metaKey) return;
			const state = store.get();
			const to = moveDate(event, from.key, {
				rtl,
				weekStartsOn: weekStartOf(state),
				min: state.min,
				max: state.max
			});
			return to === void 0 || moveFocus(to, "list-navigation", event) ? to : from.key;
		}
	});
	const recovery = createFocusRecovery({ fallback: (lost) => element("day", lost.key) });
	let approved = null;
	let pointer;
	let refused = null;
	function moveFocus(date, reason, event) {
		if (date === store.get().focused) return true;
		if (dispatch(context, "onFocusedChange", date, {
			reason,
			event
		})) return false;
		approved = date;
		return true;
	}
	function focusLanded(date, event) {
		const from = store.get().focused;
		const press = pointer;
		pointer = void 0;
		if (date === approved) approved = null;
		else if (date !== from && from !== null && dispatch(context, "onFocusedChange", date, press ? {
			reason: "item-press",
			event: press
		} : {
			reason: "focus-in",
			event
		})) {
			event.stopImmediatePropagation();
			if (press) refused = date;
			roving.focus(from);
		}
	}
	function setAnchor(anchor, hover, reason, event) {
		if (anchor !== store.get().anchor && dispatch(context, "onAnchorChange", anchor, {
			reason,
			event
		})) return false;
		store.set({
			anchor,
			hover
		});
		return true;
	}
	function setMonth(month, reason, event) {
		if (!isISOMonth(month)) return false;
		return change("month", month, {
			reason,
			event
		});
	}
	function setValue(value, reason, event) {
		const state = store.get();
		return change("value", normalizeValue(state.mode, value), {
			reason,
			event
		});
	}
	function reveal(date, reason, event) {
		const state = store.get();
		const first = monthToShow(date, state.month, state.months, state.pageBy);
		if (first !== state.month) setMonth(first, reason, event);
	}
	function step(direction, reason, event) {
		const target = stepTarget(store.get(), direction);
		return !target.disabled && setMonth(target.month, reason, event);
	}
	function pick(date, event) {
		const state = store.get();
		if (isDisabled(state) || state.readOnly || blockedDate(state, date)) return;
		if (state.mode === "multiple") {
			const value = state.value;
			setValue(value.includes(date) ? value.filter((selected) => selected !== date) : [...value, date], "item-press", event);
		} else if (state.mode === "range") {
			const pressed = pressRange(state.anchor, date, rangeRules(state));
			if (!setAnchor(pressed.anchor, pressed.anchor === null ? null : date, "item-press", event)) return;
			if (pressed.value && (setValue(pressed.value, "item-press", event) || sameDates(store.get().value, pressed.value))) hooks.picked?.(event);
		} else if (state.deselectable && state.value === date) setValue(null, "item-press", event);
		else if (setValue(date, "item-press", event) || store.get().value === date) hooks.picked?.(event);
	}
	return {
		getValue: () => store.get().value,
		setValue: (value, { reason = "imperative", event } = {}) => isPickable(store.get(), value) && setValue(value, reason, event),
		getMonth: () => store.get().month,
		setMonth: (month, { reason = "imperative", event } = {}) => setMonth(month, reason, event),
		previous: ({ reason = "imperative", event } = {}) => step(-1, reason, event),
		next: ({ reason = "imperative", event } = {}) => step(1, reason, event),
		focus(date) {
			if (date === void 0) return roving.focus(store.get().focused ?? void 0);
			if (!isISODate(date)) return;
			const state = store.get();
			const target = clampDate(date, state.min, state.max);
			if (!moveFocus(target, "imperative")) return;
			reveal(target, "imperative");
			roving.focus(target);
		},
		internal: {
			roving,
			recovery,
			focusLanded,
			setValue,
			setMonth,
			reveal,
			press(props, event, el) {
				const state = store.get();
				if (isDisabled(state)) return;
				if (el && !isOutside(state, props) && !outOfBounds(state, props.value) && el.ownerDocument.activeElement !== el && (refused !== props.value || !event?.detail)) el.focus({ preventScroll: true });
				pointer = void 0;
				refused = null;
				pick(props.value, event);
				if (isOutside(store.get(), props) && !outOfBounds(state, props.value) && moveFocus(props.value, "item-press", event)) {
					reveal(props.value, "item-press", event);
					roving.focus(props.value);
				}
			},
			step: (direction, event) => step(direction, direction < 0 ? "previous-press" : "next-press", event),
			select(kind, value, event) {
				if (Number.isInteger(value)) setMonth(selectedMonth(store.get(), kind, value), "select-change", event);
			},
			keydown(event, el, props) {
				if (event.defaultPrevented) return;
				const state = store.get();
				if ((event.key === "Enter" || event.key === " ") && !event.altKey && !event.ctrlKey && !event.metaKey) {
					event.preventDefault();
					pick(props.value, event);
					return;
				}
				if (event.key === "Escape" && state.anchor !== null && setAnchor(null, null, "escape-key", event)) {
					event.preventDefault();
					return;
				}
				const moved = roving.keydown(event, el);
				if (!moved || moved.key === moved.from) return;
				reveal(moved.key, "list-navigation", event);
				if (store.get().anchor !== null) store.set({ hover: moved.key });
			},
			pointerdown(event) {
				pointer = event;
				refused = null;
			},
			mousedown(event, props) {
				if (outOfBounds(store.get(), props.value)) event.preventDefault();
			},
			hover(date) {
				if (store.get().anchor !== null) store.set({ hover: date });
			},
			bindRoot(el) {
				bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
				if (options().today === void 0) store.set({ today: todayDate(options().timeZone) });
			}
		}
	};
}
function calendarState(options) {
	const mode = options.mode ?? "single";
	const value = normalizeValue(mode, options.value ?? options.defaultValue ?? null);
	return {
		...calendarSettings(options),
		value,
		month: initialMonth(options, value),
		focused: null,
		anchor: null,
		hover: null,
		today: dateOrNull(options.today),
		pageLocale: null,
		formDisabled: false
	};
}
var calendarSync = (options) => ({
	...calendarSettings(options),
	...options.value === void 0 ? {} : { value: normalizeValue(options.mode ?? "single", options.value) },
	...isISOMonth(options.month) ? { month: options.month } : {},
	...options.today === void 0 ? {} : { today: dateOrNull(options.today) }
});
function selectSlot(slot, kind) {
	return slot({
		state: (state) => selectState(state, kind),
		attrs: (state) => ({
			value: String(selectState(state, kind).value),
			"aria-label": kind === "month" ? "Month" : "Year",
			disabled: isDisabled(state) ? "" : void 0,
			"data-disabled": isDisabled(state) ? "" : void 0
		}),
		on: { change: (event, { api, el }) => el && api.internal.select(kind, Number(el.value), event) },
		bind(el, { store }) {
			const select = el;
			const write = () => {
				const value = String(selectState(store.get(), kind).value);
				if (select.value !== value) select.value = value;
			};
			write();
			return store.subscribe(write);
		}
	});
}
function calendarSlots(slot) {
	return {
		heading: slot({
			state: (state) => ({
				month: state.month,
				label: headingLabel(state)
			}),
			attrs: (state, { id }) => ({
				id: `${id}-heading`,
				"aria-live": "polite"
			})
		}),
		previous: slot({
			state: (state) => stepTarget(state, -1),
			attrs: (state) => {
				const { disabled } = stepTarget(state, -1);
				return {
					type: "button",
					"aria-label": "Previous month",
					"aria-disabled": disabled ? "true" : void 0,
					"data-disabled": disabled ? "" : void 0
				};
			},
			press: ({ api }, event) => api.internal.step(-1, event)
		}),
		next: slot({
			state: (state) => stepTarget(state, 1),
			attrs: (state) => {
				const { disabled } = stepTarget(state, 1);
				return {
					type: "button",
					"aria-label": "Next month",
					"aria-disabled": disabled ? "true" : void 0,
					"data-disabled": disabled ? "" : void 0
				};
			},
			press: ({ api }, event) => api.internal.step(1, event)
		}),
		"month-select": selectSlot(slot, "month"),
		"year-select": selectSlot(slot, "year"),
		grid: slot({
			role: "grid",
			keys: { none: "Focus stays on a day, whose keydown handles them." },
			props: { offset: "number" },
			state: (state, { props }) => gridState(state, props.offset ?? 0),
			attrs: (state, { props }) => {
				const month = gridMonth(state, props.offset);
				return {
					"aria-label": formatDate(`${month}-01`, localeOf(state), {
						month: "long",
						year: "numeric"
					}),
					"aria-multiselectable": state.mode === "single" ? void 0 : "true",
					"aria-readonly": state.readOnly ? "true" : void 0,
					"aria-disabled": isDisabled(state) ? "true" : void 0,
					"data-disabled": isDisabled(state) ? "" : void 0
				};
			}
		}),
		weekdays: slot({ role: "row" }),
		weekday: slot({
			role: "columnheader",
			props: { index: "number" },
			state: (state, { props }) => {
				const weekStartsOn = weekStartOf(state);
				const locale = localeOf(state);
				return {
					weekday: (weekStartsOn + props.index) % 7,
					label: weekdayNames(locale, state.weekdayFormat, weekStartsOn)[props.index],
					name: weekdayNames(locale, "long", weekStartsOn)[props.index]
				};
			},
			attrs: (state, { props }) => ({ "aria-label": weekdayNames(localeOf(state), "long", weekStartOf(state))[props.index] })
		}),
		week: slot({ role: "row" }),
		day: slot({
			role: "gridcell",
			focus: (state, { props }) => dayState(state, props).outside ? { none: "Days of the months around show here, but focus moves through each grid's own." } : "roving",
			props: {
				value: "string",
				offset: {
					kind: "number",
					from: "grid"
				}
			},
			selects: selects({ focused: ({ key }) => [key, null] }),
			state: (state, { props }) => dayState(state, props),
			attrs: (state, part) => {
				const { props, api } = part;
				const day = dayState(state, props);
				const range = shownRange(state);
				return {
					tabindex: isDisabled(state) || day.outside || outOfBounds(state, props.value) ? void 0 : api.internal.roving.tabIndex(state, part),
					"aria-label": formatDate(props.value, localeOf(state)),
					"aria-selected": day.outside ? void 0 : String(day.selected),
					"aria-disabled": day.disabled ? "true" : void 0,
					"aria-current": day.today ? "date" : void 0,
					"data-value": props.value,
					"data-selected": day.selected ? "" : void 0,
					"data-today": day.today ? "" : void 0,
					"data-outside": day.outside ? "" : void 0,
					"data-disabled": day.disabled ? "" : void 0,
					"data-unavailable": day.unavailable ? "" : void 0,
					"data-range-start": day.rangeStart ? "" : void 0,
					"data-range-end": day.rangeEnd ? "" : void 0,
					"data-range-middle": day.inRange && !day.rangeStart && !day.rangeEnd ? "" : void 0,
					"data-preview": range && state.anchor !== null && day.inRange ? "" : void 0
				};
			},
			press: ({ api, props, el }, event) => api.internal.press(props, event, el),
			on: {
				keydown: (event, { api, el, props }) => api.internal.keydown(event, el, props),
				pointerdown: (event, { api }) => api.internal.pointerdown(event),
				mousedown: (event, { api, props }) => api.internal.mousedown(event, props),
				pointerenter: (_event, { api, props }) => api.internal.hover(props.value)
			},
			bind: (el, part) => {
				const landed = (event) => part.api.internal.focusLanded(part.props.value, event);
				el.addEventListener("focus", landed);
				const cleanups = [
					part.api.internal.roving.bind(el, part),
					part.api.internal.recovery.bind(el, part),
					() => el.removeEventListener("focus", landed)
				];
				return () => cleanups.forEach((cleanup) => cleanup());
			}
		})
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/calendar/calendar.js
function createCalendarController() {
	return createController();
}
var calendarPrimitiveApi = (context) => calendarApi(context);
var calendar = /* @__PURE__ */ definePrimitive({
	name: "calendar",
	options: {
		mode: "string",
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		onMonthChange: "callback",
		month: "string",
		defaultMonth: "string",
		min: "string",
		max: "string",
		unavailable: "list",
		disabled: "boolean",
		readOnly: "boolean",
		deselectable: "boolean",
		onFocusedChange: "callback",
		onAnchorChange: "callback",
		months: "number",
		pageBy: "string",
		locale: "string",
		weekStartsOn: "number",
		weekdayFormat: "string",
		monthFormat: "string",
		fixedWeeks: "boolean",
		showOutsideDays: "boolean",
		today: "string",
		timeZone: "string",
		minDays: "number",
		maxDays: "number",
		allowUnavailable: "boolean",
		controller: "value"
	},
	state: calendarState,
	controlled: ["value", "month"],
	sync: calendarSync,
	api: calendarPrimitiveApi,
	slots: (slot) => ({
		root: slot({
			state: (state) => ({
				value: state.value,
				month: state.month,
				mode: state.mode,
				disabled: isDisabled(state),
				readOnly: state.readOnly,
				focused: state.focused,
				anchor: state.anchor
			}),
			attrs: (state) => ({
				"data-mode": state.mode,
				"data-disabled": isDisabled(state) ? "" : void 0,
				"data-readonly": state.readOnly ? "" : void 0
			}),
			bind(el, { api, store }) {
				const cleanups = [watchFormDisabled(el, store), api.internal.bindRoot(el)];
				return () => cleanups.forEach((cleanup) => cleanup?.());
			}
		}),
		...calendarSlots(slot)
	}),
	agent: { actions: [
		"setValue",
		"setMonth",
		"previous",
		"next"
	] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/calendar-context.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CalendarContext = import_react.createContext(null);
var GridContext = import_react.createContext(null);
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/calendar.js
var import_jsx_runtime = require_jsx_runtime();
function useCalendar(part) {
	const context = import_react.useContext(CalendarContext);
	if (!context) throw new Error(`${part} must be used inside <Calendar> or <DatePickerContent>.`);
	return context;
}
function useGrid(part) {
	const context = import_react.useContext(GridContext);
	if (!context) throw new Error(`${part} must be used inside <CalendarGrid>.`);
	return context;
}
function Calendar({ mode, value, defaultValue, onValueChange, month, defaultMonth, onMonthChange, min, max, unavailable, disabled, readOnly, deselectable, onFocusedChange, onAnchorChange, months, pageBy, locale, weekStartsOn, weekdayFormat, monthFormat, fixedWeeks, showOutsideDays, today, timeZone, minDays, maxDays, allowUnavailable, controller, debug, children, ...props }) {
	const calendar$1 = usePrimitive(calendar, {
		mode,
		value,
		defaultValue,
		onValueChange,
		month,
		defaultMonth,
		onMonthChange,
		min,
		max,
		unavailable,
		disabled,
		readOnly,
		deselectable,
		onFocusedChange,
		onAnchorChange,
		months,
		pageBy,
		locale,
		weekStartsOn,
		weekdayFormat,
		monthFormat,
		fixedWeeks,
		showOutsideDays,
		today,
		timeZone,
		minDays,
		maxDays,
		allowUnavailable,
		controller,
		debug
	});
	const content = children === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPrevious, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarHeading, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarNext, {})
	] }), Array.from({ length: Math.max(1, Math.floor(months ?? 1) || 1) }, (_, offset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarGrid, { offset }, offset))] }) : children;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarContext.Provider, {
		value: calendar$1,
		children: usePart(calendar$1, "root", {}, {
			...props,
			children: content
		})
	});
}
function CalendarHeading({ children = label, ...props }) {
	return usePart(useCalendar("CalendarHeading"), "heading", {}, {
		...props,
		children
	}, "h2");
}
var label = (state) => state.label;
function useStep(name, part, { children, ...props }) {
	const content = children ?? (name === "previous" ? "‹" : "›");
	return usePart(useCalendar(part), name, {}, {
		...props,
		children: content
	}, "button");
}
function CalendarPrevious(props) {
	return useStep("previous", "CalendarPrevious", props);
}
function CalendarNext(props) {
	return useStep("next", "CalendarNext", props);
}
function CalendarGrid({ offset = 0, children = defaultGrid, ...props }) {
	const content = (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridScope, {
		offset,
		state,
		children: typeof children === "function" ? children(state) : children
	});
	return usePart(useCalendar("CalendarGrid"), "grid", {
		offset,
		id: String(offset)
	}, {
		...props,
		children: content
	}, "table");
}
var defaultGrid = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarWeekdays, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarWeeks, {})] });
function GridScope({ offset, state, children }) {
	const grid = import_react.useMemo(() => ({
		offset,
		state
	}), [
		offset,
		state.month,
		state.weeks
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GridContext.Provider, {
		value: grid,
		children
	});
}
function CalendarWeekdays({ children, ...props }) {
	const calendar = useCalendar("CalendarWeekdays");
	const { offset, state } = useGrid("CalendarWeekdays");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
			...slotIn(calendar, "weekdays", { id: String(offset) }),
			children: state.weekdays.map((weekday, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: children ? children(index) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarWeekday, { index }) }, weekday))
		})
	});
}
function CalendarWeekday({ index, children = label, ...props }) {
	const { offset } = useGrid("CalendarWeekday");
	const part = {
		index,
		id: `${offset}-${index}`
	};
	return usePart(useCalendar("CalendarWeekday"), "weekday", part, {
		scope: "col",
		...props,
		children
	}, "th");
}
function CalendarWeeks({ children, ...props }) {
	const calendar = useCalendar("CalendarWeeks");
	const { offset, state } = useGrid("CalendarWeeks");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
		...props,
		children: state.weeks.map((week, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
			...slotIn(calendar, "week", { id: `${offset}-${index}` }),
			children: week.map((cell) => cell.hidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {}, cell.date) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Fragment, { children: children ? children(cell) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDay, { value: cell.date }) }, cell.date))
		}, week[0].date))
	});
}
function CalendarDay({ value, children = label, ...props }) {
	const part = {
		value,
		offset: import_react.useContext(GridContext)?.offset ?? 0
	};
	return usePart(useCalendar("CalendarDay"), "day", part, {
		...props,
		children
	}, "td");
}
//#endregion
//#region src/components/liquid-glass/glass-calendar.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-calendar.tsx";
/**
* A day is 40 px, 44 on a phone (as large as fits on a narrow one), and the weeks stand 4 px apart.
* `--week` is the column of their numbers, `--page` the names of the days and six weeks (with no space after the last), `--way` the way the days go.
*/
var SIZE = "[--day:min(2.75rem,calc((100vw-5rem-var(--week))/7))] [--page:calc(1.25rem+(var(--day)+0.25rem)*6)] [--way:1] sm:[--day:2.5rem] rtl:[--way:-1]";
/** How the disc and the band go from day to day: the spring of Tabs' lens (`SPRINGS.slide` in engine.ts) as a CSS timing function. */
var TRAVEL = "transition-[translate,scale,opacity] duration-[600ms] ease-[linear(0,0.071,0.229,0.412,0.586,0.732,0.844,0.924,0.976,1.007,1.023,1.028,1.027,1.023,1.018,1.013,1.009,1.005,1.003,1.001,1)] motion-reduce:transition-none";
/** How a month goes by and the next one comes (ms): a little way, out of a blur. */
var TURN = {
	in: 200,
	out: 150,
	by: 24,
	scale: .06,
	blur: 4,
	easing: "cubic-bezier(0.2,0.8,0.2,1)"
};
/** What moves when one month takes another's place: the weeks, not the names of the days over them. */
var weeksOf = (page) => {
	const weeks = [...page.querySelectorAll("[data-glass-weeks]")];
	return weeks.length ? weeks : [page];
};
/** As it stands at this moment, half way through a turn too. */
var looks = (part) => {
	const { opacity, translate, scale, filter } = getComputedStyle(part);
	return {
		opacity,
		translate,
		scale,
		filter
	};
};
/**
* One page (a month of days, a year of months, twelve years), made anew for each. As it goes it leaves
* a copy of itself, which slides out the way time goes while the next one comes in; a page of another
* scale comes and goes by growing. Turned again half way, it leaves from where it is.
*/
function Page({ place, left, children }) {
	const el = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const page = el.current;
		if (!page) return;
		const last = left.current;
		left.current = null;
		if (last && (last.far !== place.far || last.when !== place.when)) turn(page, last, place);
		return () => {
			const copy = page.cloneNode(true);
			for (const one of copy.querySelectorAll("[id]")) one.removeAttribute("id");
			copy.dataset.glassLeft = "";
			copy.inert = true;
			copy.setAttribute("aria-hidden", "true");
			left.current = {
				...place,
				copy,
				from: {
					page: [looks(page)],
					weeks: weeksOf(page).map(looks)
				}
			};
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: el,
		className: "absolute inset-0",
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 154,
		columnNumber: 5
	}, this);
}
function turn(page, last, place) {
	const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
	const whole = last.far !== place.far;
	const way = Math.sign(place.when - last.when) * (getComputedStyle(page).direction === "rtl" ? -1 : 1);
	const grown = place.far > last.far ? 1 : -1;
	const off = (side) => still ? { opacity: 0 } : {
		opacity: 0,
		filter: `blur(${TURN.blur}px)`,
		...whole ? { scale: String(1 + side * grown * TURN.scale) } : { translate: `${side * way * TURN.by}px` }
	};
	const parts = (one) => whole ? [one] : weeksOf(one);
	const { copy, from } = last;
	page.parentElement?.append(copy);
	if (!whole) for (const names of copy.querySelectorAll("thead")) names.style.visibility = "hidden";
	parts(copy).forEach((part, i) => {
		const leaving = part.animate([from[whole ? "page" : "weeks"][i], off(-1)], {
			duration: TURN.out,
			easing: TURN.easing,
			fill: "forwards"
		});
		leaving.onfinish = () => copy.remove();
	});
	for (const part of parts(page)) part.animate([off(1), { opacity: 1 }], {
		duration: TURN.in,
		easing: TURN.easing
	});
}
/** What is chosen, for the disc and the band alone: a pointer that stretches a range renders them and no day. */
var Chosen = (0, import_react.createContext)(null);
/**
* The range as it is being chosen, from the first day to the pointer or the focus. UI SDK has it on the
* days it shows (`data-preview`); the day it began on may have gone by with its month, so it is kept.
*/
function useChoosing(root, on, tell) {
	const [range, setRange] = (0, import_react.useState)(null);
	const told = (0, import_react.useRef)(tell);
	told.current = tell;
	const over = (0, import_react.useRef)(() => {});
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		if (!on || !el) return;
		let first = null;
		let was = "";
		const read = () => {
			const days = (what) => [...el.querySelectorAll(what)].filter((day) => !day.closest("[data-glass-left]")).map((day) => day.dataset.value ?? "");
			const shown = days("[data-preview]");
			const [start] = days("[data-preview][data-range-start]");
			const [end] = days("[data-preview][data-range-end]");
			if (shown.length) first = start && start === end ? start : first ?? shown[0];
			else if (first && days(`[data-value="${first}"],[data-selected]`).length) first = null;
			const all = first ? [first, ...shown].sort() : [];
			say(all.length ? [all[0], all[all.length - 1]] : null);
		};
		const say = (now) => {
			if (String(now) === was) return;
			was = String(now);
			setRange(now);
			told.current?.(now);
		};
		over.current = () => {
			first = null;
			say(null);
		};
		const watch = new MutationObserver(read);
		watch.observe(el, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ["data-preview", "data-selected"]
		});
		read();
		let rest = "";
		const onPoint = (event) => {
			const spot = `${event.clientX} ${event.clientY}`;
			if (event.type !== "pointerenter") rest = spot;
			else if (spot === rest) event.stopPropagation();
		};
		el.addEventListener("pointermove", onPoint, {
			capture: true,
			passive: true
		});
		el.addEventListener("pointerdown", onPoint, {
			capture: true,
			passive: true
		});
		el.addEventListener("pointerenter", onPoint, {
			capture: true,
			passive: true
		});
		return () => {
			watch.disconnect();
			for (const type of [
				"pointermove",
				"pointerdown",
				"pointerenter"
			]) el.removeEventListener(type, onPoint, { capture: true });
			over.current = () => {};
			setRange(null);
			told.current?.(null);
		};
	}, [root, on]);
	return [range, over];
}
/** Holds the months, and hands what is chosen to what lies under the days. */
function Choice({ value, range, min = "", max = "9999", onChoosing, className, children }) {
	const root = (0, import_react.useRef)(null);
	const [choosing, over] = useChoosing(root, range, onChoosing);
	const onKeyDown = (event) => {
		if (event.key === "Escape" && event.defaultPrevented && event.target.closest("[data-value]")) over.current();
	};
	const onPress = (event) => {
		const day = choosing && event.target.closest("[data-value][data-disabled]:not([data-unavailable])");
		const date = day ? day.dataset.value : "";
		if (day && date >= min && date <= max) day.dispatchEvent(new KeyboardEvent("keydown", {
			key: "Escape",
			bubbles: true,
			cancelable: true
		}));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		onKeyDown,
		onClickCapture: onPress,
		className,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Chosen.Provider, {
			value: choosing ?? value,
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
var at = (i) => ({ translate: `calc(var(--day) * ${i % 7} * var(--way)) calc((var(--day) + 0.25rem) * ${Math.floor(i / 7)})` });
/** The disc of a chosen day: one element, moved to another day; a new one comes up where it is. */
var Disc = ({ i }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	style: at(i),
	className: `absolute start-0 top-0 size-(--day) rounded-full starting:scale-75 starting:opacity-0 ${PICKED} ${TRAVEL}`
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 269,
	columnNumber: 40
}, void 0);
/**
* What lies under the days of one month: the discs, and a range's band. Each week has its share of the
* band, a window with round ends made of two shutters that slide over each other, so its two ends move
* without a layout; a week the band has not come to has its window shut at the end it will come from.
*/
function Under({ weeks, mode }) {
	const chosen = (0, import_react.useContext)(Chosen);
	const days = weeks.flat();
	const first = days.findIndex((day) => !day.hidden);
	const last = days.length - 1 - [...days].reverse().findIndex((day) => !day.hidden);
	const dates = [chosen ?? []].flat();
	const spots = dates.map((date) => daysBetween(days[0].date, date));
	const shows = (i) => i >= first && i <= last;
	if (mode !== "range") return spots.map((i, n) => shows(i) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Disc, { i }, mode === "multiple" ? dates[n] : "one", false, {
		fileName: _jsxFileName,
		lineNumber: 284,
		columnNumber: 64
	}, this));
	if (spots.length < 2) return null;
	const from = Math.max(first, spots[0]);
	const to = Math.min(last, spots[1]) + 1;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "opacity-100 transition-opacity duration-200 starting:opacity-0",
		children: weeks.map((_, week) => {
			const a = clamp(from - week * 7, 0, 7);
			const b = Math.max(a, clamp(to - week * 7, 0, 7));
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute inset-x-0 h-(--day) overflow-hidden rounded-full ${TRAVEL}`,
				style: {
					top: `calc((var(--day) + 0.25rem) * ${week})`,
					translate: `calc(var(--day) * ${b - 7} * var(--way))`
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `block h-full rounded-full ${TONE.blue.wash} ${FRAMED} ${TRAVEL}`,
					style: { translate: `calc(var(--day) * ${a - b + 7} * var(--way))` }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 296,
					columnNumber: 15
				}, this)
			}, week, false, {
				fileName: _jsxFileName,
				lineNumber: 295,
				columnNumber: 13
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 290,
		columnNumber: 7
	}, this), spots.map((i, n) => shows(i) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Disc, { i }, n, false, {
		fileName: _jsxFileName,
		lineNumber: 301,
		columnNumber: 40
	}, this))] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 289,
		columnNumber: 5
	}, this);
}
var DAY = "group/day relative flex size-(--day) shrink-0 cursor-pointer items-center justify-center rounded-full p-0 text-sm font-medium tabular-nums select-none transition-[background-color,scale] duration-150 hover:bg-current/10 motion-safe:not-data-[disabled]:active:scale-[0.97] focus-visible:z-10 data-[outside]:opacity-60 data-[selected]:opacity-100 data-[selected]:hover:bg-transparent data-[today]:font-semibold data-[today]:text-blue-700 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40! data-[disabled]:hover:bg-transparent data-[unavailable]:line-through dark:data-[today]:text-blue-400 [[data-glass-tone=light]_&[data-today]]:text-blue-700 [[data-glass-tone=dark]_&[data-today]]:text-blue-400";
/** White once the disc has come; ink again at once, with the disc still leaving. */
var ON_DISC = {
	one: "data-[selected]:text-white! data-[selected]:[transition:color_.1s_.1s,scale_.15s] motion-reduce:transition-none!",
	range: "data-[range-start]:text-white! data-[range-start]:[transition:color_.1s_.1s,scale_.15s] data-[range-end]:text-white! data-[range-end]:[transition:color_.1s_.1s,scale_.15s] motion-reduce:transition-none!"
};
var DOT = "size-1 rounded-full";
/** On the disc a dot is as white as the number over it. */
var DOT_ON_DISC = {
	one: "group-data-[selected]/day:bg-current!",
	range: "group-data-[range-start]/day:bg-current! group-data-[range-end]/day:bg-current!"
};
function Days({ grid, table, mode, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		"data-glass-weeks": "",
		className: `pointer-events-none absolute start-(--week) top-6 w-[calc(var(--day)*7)] ${disabled ? "opacity-40" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Under, {
			weeks: grid.weeks,
			mode
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 327,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 326,
		columnNumber: 7
	}, this), table] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 324,
		columnNumber: 5
	}, this);
}
/** The weeks of a month: UI SDK's days in rows of the kit's own, so that a week can have its number. */
function Weeks({ grid, mode, locale, marks, weekNumbers, weekLabel }) {
	const look = mode === "range" ? "range" : "one";
	const digits = new Intl.NumberFormat(locale);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarWeekdays, {
		className: "block [&>tr]:flex",
		children: (index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [weekNumbers && index === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
			"aria-hidden": true,
			className: "w-(--week) p-0"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 344,
			columnNumber: 44
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarWeekday, {
			index,
			className: `h-6 w-(--day) shrink-0 p-0 text-center text-xs leading-5 font-medium ${QUIET_ON_GLASS}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 345,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 343,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 341,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", {
		"data-glass-weeks": "",
		className: "relative flex flex-col gap-1",
		children: grid.weeks.map((week) => {
			const gone = week.every((day) => day.hidden);
			const number = weekNumbers ? weekNumber((week.find((day) => weekday(day.date) === 4) ?? week[0]).date) : 0;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
				role: "row",
				className: "flex",
				children: [weekNumbers && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
					role: "rowheader",
					scope: "row",
					"aria-hidden": gone || void 0,
					"aria-label": weekLabel(number),
					className: `flex w-(--week) items-center p-0 text-xs font-medium tabular-nums opacity-70`,
					children: !gone && digits.format(number)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 356,
					columnNumber: 17
				}, this), week.map((cell) => {
					if (cell.hidden) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
						"aria-hidden": true,
						className: "size-(--day) shrink-0 p-0"
					}, cell.date, false, {
						fileName: _jsxFileName,
						lineNumber: 361,
						columnNumber: 41
					}, this);
					const own = marks.get(cell.date) ?? [];
					const said = own.flatMap((mark) => mark.label ?? []);
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarDay, {
						value: cell.date,
						tabIndex: -1,
						"data-glass-pick": "",
						"aria-label": said.length ? [formatDate(cell.date, locale), ...said].join(", ") : void 0,
						className: `${DAY} ${ON_DISC[look]} ${FOCUS}`,
						children: (day) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [day.label, (day.today || own.length > 0) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: "absolute inset-x-0 bottom-[5px] flex justify-center gap-0.5",
							children: [day.today && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `${DOT} bg-current` }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 379,
								columnNumber: 43
							}, this), own.slice(0, 3).map((mark, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `${DOT} ${TONE[mark.tone ?? "orange"].solid} ${DOT_ON_DISC[look]}` }, i, false, {
								fileName: _jsxFileName,
								lineNumber: 381,
								columnNumber: 31
							}, this))]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 378,
							columnNumber: 27
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 375,
							columnNumber: 23
						}, this)
					}, cell.date, false, {
						fileName: _jsxFileName,
						lineNumber: 365,
						columnNumber: 19
					}, this);
				})]
			}, week[0].date, true, {
				fileName: _jsxFileName,
				lineNumber: 354,
				columnNumber: 13
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 349,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 340,
		columnNumber: 5
	}, this);
}
var yearOf = (month) => Number(month.slice(0, 4));
var pad = (n, digits) => String(n).padStart(digits, "0");
/** A month by its number, counted from the year 0, and back. */
var monthAt = (n) => `${pad(Math.floor(n / 12), 4)}-${pad(n % 12 + 1, 2)}`;
var numberOf = (month) => yearOf(month) * 12 + Number(month.slice(5, 7)) - 1;
/** The page that holds `n`: a year begins with January, and twelve years where the first page of them did. */
var pageWith = (twelve, n) => ({
	...twelve,
	first: twelve.first + Math.floor((n - twelve.first) / 12) * 12,
	on: n
});
/** The arrows: Toast's close, a bare button of the surface. (As classes, for UI SDK's own.) */
var STEP = `${softButton("md", "bare", true)} justify-self-center`;
function Choices({ twelve, name, chosen, least, most, locale, take, onMove, onTake, onBack }) {
	const box = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!take.current) return;
		take.current = false;
		box.current?.querySelector("[tabindex=\"0\"]")?.focus({ preventScroll: true });
	});
	const { first, on, of } = twelve;
	const keys = (event) => {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const way = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
		const row = first + Math.floor((on - first) / 3) * 3;
		const to = {
			ArrowLeft: on - way,
			ArrowRight: on + way,
			ArrowUp: on - 3,
			ArrowDown: on + 3,
			Home: row,
			End: row + 2,
			PageUp: on - 12,
			PageDown: on + 12
		}[event.key];
		if (event.key === "Escape") onBack();
		else if (to !== void 0) {
			take.current = true;
			onMove(clamp(to, least, most));
		} else return;
		event.preventDefault();
	};
	const text = (n, month) => of === "years" ? n > 0 && n < 1e4 ? formatDate(`${pad(n, 4)}-01-01`, locale, { year: "numeric" }) : "" : formatDate(`${monthAt(n)}-01`, locale, month === "short" ? { month } : {
		month,
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: box,
		role: "grid",
		"aria-label": name,
		onKeyDown: keys,
		className: "grid h-(--page) w-full content-stretch pt-2",
		children: [
			0,
			3,
			6,
			9
		].map((row) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "row",
			className: "grid grid-cols-3 items-center gap-1",
			children: [
				0,
				1,
				2
			].map((column) => {
				const n = first + row + column;
				const off = n < least || n > most;
				return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					role: "gridcell",
					"aria-label": text(n, "long"),
					"aria-selected": n === chosen,
					"aria-disabled": off || void 0,
					tabIndex: n === on ? 0 : -1,
					"data-glass-pick": "",
					onClick: () => off || onTake(n),
					className: `h-10 cursor-pointer rounded-full px-1 text-sm font-medium tabular-nums select-none transition-[background-color,color,scale] duration-150 motion-safe:not-aria-disabled:active:scale-[0.97] aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${n === chosen ? PICKED : "hover:bg-current/10 aria-disabled:hover:bg-transparent"} ${FOCUS}`,
					children: text(n, "short")
				}, n, false, {
					fileName: _jsxFileName,
					lineNumber: 447,
					columnNumber: 15
				}, this);
			})
		}, row, false, {
			fileName: _jsxFileName,
			lineNumber: 441,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 439,
		columnNumber: 5
	}, this);
}
/** One month with its head: the title between the two arrows, and under it the days, the months or the years. */
function Month({ grid, table, offset, months, control, value, min, max, locale, disabled, mode, header, previousLabel, nextLabel }) {
	const [twelve, setTwelve] = (0, import_react.useState)(null);
	const left = (0, import_react.useRef)(null);
	const title = (0, import_react.useRef)(null);
	const take = (0, import_react.useRef)(false);
	const month = numberOf(grid.month);
	const year = yearOf(grid.month);
	const years = twelve?.of === "years";
	const least = years ? yearOf(min ?? "0001") : min ? numberOf(min) : 12;
	const most = years ? yearOf(max ?? "9999") : max ? numberOf(max) : 119999;
	const span = (n) => formatDate(`${pad(clamp(n, 1, 9999), 4)}-01-01`, locale, { year: "numeric" });
	const name = !twelve ? grid.label : years ? `${span(twelve.first)} – ${span(twelve.first + 11)}` : span(twelve.first / 12);
	const place = !twelve ? {
		far: 0,
		when: month
	} : {
		far: years ? 2 : 1,
		when: twelve.first
	};
	const open = (next) => {
		take.current = next !== null;
		setTwelve(next);
	};
	const further = () => open(!twelve ? {
		of: "months",
		first: year * 12,
		on: month
	} : !years ? {
		of: "years",
		first: Math.floor(twelve.on / 12) - 4,
		on: Math.floor(twelve.on / 12)
	} : null);
	const choose = (n) => {
		if (years) return open({
			of: "months",
			first: n * 12,
			on: clamp(n * 12 + month % 12, min ? numberOf(min) : 0, max ? numberOf(max) : Infinity)
		});
		open(null);
		const next = monthAt(n);
		control.setMonth(addMonths(`${next}-01`, -offset).slice(0, 7));
		control.focus([value ?? []].flat().find((date) => date.startsWith(next)) ?? `${next}-01`);
	};
	const step = (way) => {
		if (!twelve) return null;
		const label = way < 0 ? previousLabel : nextLabel;
		const off = way < 0 ? twelve.first <= least : twelve.first + 11 >= most;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			variant: "bare",
			iconOnly: true,
			"aria-label": label,
			"aria-disabled": off || void 0,
			onClick: () => off || setTwelve(pageWith(twelve, clamp(twelve.on + way * 12, least, most))),
			className: `justify-self-center ${way < 0 ? "col-start-1" : "col-start-3"}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: way < 0 ? "chevron-left" : "chevron-right" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 505,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 504,
			columnNumber: 7
		}, this);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-[calc(var(--week)+var(--day)*7)]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `mb-1 ${header ? "grid" : "hidden"} h-10 grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center`,
			children: [
				twelve ? step(-1) : offset === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarPrevious, {
					"data-glass-pick": "",
					"aria-label": previousLabel,
					className: `${STEP} col-start-1`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-left" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 515,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 514,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					ref: title,
					variant: "bare",
					"aria-expanded": !!twelve,
					disabled,
					onClick: further,
					className: "group/title col-start-2 row-start-1 gap-1! justify-self-center ps-3! pe-2! text-[15px]! tabular-nums not-disabled:opacity-100!",
					children: [name, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: `opacity-60 transition-[rotate,opacity] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/title:opacity-100 motion-reduce:transition-none ${twelve ? "rotate-180" : ""}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 528,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 519,
					columnNumber: 9
				}, this),
				twelve ? step(1) : (offset === 0 || offset === months - 1) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarNext, {
					"data-glass-pick": "",
					"aria-label": nextLabel,
					className: `${STEP} col-start-3 row-start-1 ${months > 1 ? offset === 0 ? "sm:hidden" : "max-sm:hidden" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-right" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 534,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 533,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 511,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative isolate h-(--page)",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {
				place,
				left,
				children: twelve ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Choices, {
					twelve,
					name,
					chosen: years ? year : month,
					least,
					most,
					locale,
					take,
					onMove: (n) => setTwelve(pageWith(twelve, n)),
					onTake: choose,
					onBack: () => {
						open(null);
						title.current?.focus();
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 542,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Days, {
					grid,
					table,
					mode: mode ?? "single",
					disabled
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 558,
					columnNumber: 13
				}, this)
			}, `${place.far} ${place.when}`, false, {
				fileName: _jsxFileName,
				lineNumber: 540,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 539,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 510,
		columnNumber: 5
	}, this);
}
/** The first of the months shown, where nothing else says which: the one `day` is in, or earlier, so that `max` is in the last of them and not a month with nothing to choose. */
function monthToOpen(day, months, min, max) {
	const latest = max ? addMonths(`${max.slice(0, 7)}-01`, 1 - months).slice(0, 7) : "9999-12";
	const month = day.slice(0, 7) < latest ? day.slice(0, 7) : latest;
	return min && month < min.slice(0, 7) ? min.slice(0, 7) : month;
}
/** The months themselves, in UI SDK's Calendar or Date Picker: what the root is told of `mode`, `months`, `min`, `max` and `locale`, tell it too, and give that root `fixedWeeks`. */
function GlassCalendarMonths({ value, mode = "single", months = 1, onChoosing, marks, weekNumbers = false, header = true, weekLabel = (week) => `Week ${week}`, previousLabel = "Previous", nextLabel = "Next", ...rest }) {
	const dots = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const mark of marks ?? []) map.set(mark.date, [...map.get(mark.date) ?? [], mark]);
		return map;
	}, [marks]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Choice, {
		value,
		range: mode === "range",
		min: rest.min,
		max: rest.max,
		onChoosing,
		className: `relative flex w-fit flex-col gap-6 sm:flex-row ${weekNumbers ? "[--week:1.75rem]" : "[--week:0rem]"} ${SIZE}`,
		children: [header && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarHeading, { className: "sr-only" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 599,
			columnNumber: 18
		}, this), Array.from({ length: months }, (_, offset) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarGrid, {
			offset,
			className: "relative block border-collapse",
			render: (props, grid) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Month, {
				grid,
				table: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", { ...props }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 605,
					columnNumber: 62
				}, this),
				offset,
				months,
				value,
				mode,
				header,
				previousLabel,
				nextLabel,
				...rest
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 605,
				columnNumber: 36
			}, this),
			children: (grid) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Weeks, {
				grid,
				mode,
				locale: rest.locale,
				marks: dots,
				weekNumbers,
				weekLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 607,
				columnNumber: 22
			}, this)
		}, offset, false, {
			fileName: _jsxFileName,
			lineNumber: 601,
			columnNumber: 9
		}, this))]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 597,
		columnNumber: 5
	}, this);
}
function GlassCalendar({ mode, value, defaultValue, onValueChange, variant = "glass", months = 1, marks, weekNumbers, header, weekLabel, previousLabel, nextLabel, locale: ownLocale, today: ownToday, controller, className = "", ...rest }) {
	const [own] = (0, import_react.useState)(createCalendarController);
	const control = controller ?? own;
	const locale = usePageLocale(ownLocale);
	const now = useToday(rest.timeZone);
	const today = ownToday ?? now ?? void 0;
	const day = [value ?? defaultValue ?? []].flat()[0] ?? today;
	const known = !!(rest.month ?? rest.defaultMonth ?? day);
	const options = {
		mode,
		value,
		defaultValue,
		onValueChange
	};
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[32px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Calendar, {
		role: "group",
		weekdayFormat: weekdaysOf(locale),
		...rest,
		...options,
		defaultMonth: rest.month === void 0 ? rest.defaultMonth ?? monthToOpen(day ?? "2000-01-01", months, rest.min, rest.max) : void 0,
		months,
		locale,
		today,
		controller: control,
		fixedWeeks: true,
		className: `w-fit ${known ? "" : "invisible"} ${variant === "glass" ? `group/glass p-3 ${corners}` : ""} ${className}`,
		render: variant === "glass" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, { ...SURFACE_CARD }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 658,
			columnNumber: 37
		}, this) : void 0,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendarMonths, {
			value: state.value,
			mode: state.mode,
			disabled: state.disabled,
			months,
			min: rest.min,
			max: rest.max,
			locale,
			control,
			marks,
			weekNumbers,
			header,
			weekLabel,
			previousLabel,
			nextLabel
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 661,
			columnNumber: 9
		}, this)
	}, known ? "known" : "unknown", false, {
		fileName: _jsxFileName,
		lineNumber: 645,
		columnNumber: 5
	}, this);
}
//#endregion
export { isPickable as _, monthToOpen as a, CalendarNext as c, blockedDate as d, calendarApi as f, calendarSync as g, calendarState as h, TRAVEL as i, CalendarPrevious as l, calendarSlots as m, GlassCalendarMonths as n, CalendarGrid as o, calendarSettings as p, Page as r, CalendarHeading as s, GlassCalendar as t, CalendarContext as u, preferredDate as v, rangeRules as y };
