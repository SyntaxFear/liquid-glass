import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { O as onProps, U as createController, _ as renderElement, c as slotIn, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, r as extendHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { T as keepsValueOnReset, a as bindValueInput, b as takeTypedText, p as isDisabled, r as bindInternals, u as formInternals, v as setComponentValidity } from "./form-BsPiX7lj.js";
import { r as openAttrs } from "./attrs-0kpTBztJ.js";
import { c as initialApple } from "./platform-CvsGJywT.js";
import { n as localeOf, r as pageLocale } from "./locale-yyy-qnH_.js";
import { n as ownsEvent, r as registerPopupElement } from "./popup-elements-DW4kuBu6.js";
import { c as popupTriggerAttrs, o as openerOf, r as deriveOpen, s as popupContentAttrs } from "./popup-DhXuE45d.js";
import { t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { m as popupState, n as contentAnchor, o as placementOptions, p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { r as datePickerPreset } from "./popup-presets-0_HLoJfR.js";
import { a as FieldLabel, t as Field } from "./field-uSuf9HCA.js";
import { i as useFieldControl, r as ownDescription } from "./field-context-CjGgO5IE.js";
import { At as upTo, Et as softButton, Pt as useGoesAlong, Vt as useValue, W as SURFACE_INK, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { i as useReset, n as tellForm } from "./shared-DukVHxrL.js";
import { i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext } from "./glass-popup-BHLW51OH.js";
import { c as usePopupContainer, i as renderPopup, o as sheetViewport, s as useOwnContainer } from "./popup-2_P_2ocO.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as usePageLocale, c as weekdaysOf, i as timeOf, n as inFullYear, p as todayDate, r as readDayHours, t as dayOf, u as formatDate, v as clampDate, w as isISODate } from "./glass-dates-CewpiWqR.js";
import { a as DateInputSegment, c as parseDate, i as DateInput, n as TimeInputSegment, o as createDateInputController, s as datePattern, t as TimeInput } from "./time-input-DAFffA7I.js";
import { f as selectedDates, l as normalizeValue, r as isAllowedRange } from "./calendar-model-DCsxS0du.js";
import { _ as isPickable, c as CalendarNext, d as blockedDate, f as calendarApi, g as calendarSync, h as calendarState, l as CalendarPrevious, m as calendarSlots, n as GlassCalendarMonths, o as CalendarGrid, p as calendarSettings, s as CalendarHeading, u as CalendarContext, v as preferredDate, y as rangeRules } from "./glass-calendar-TVFrLGlN.js";
import { n as GlassInputGroupButton, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-picker/date-picker-api.js
var valueKey = (value) => JSON.stringify(value ?? null);
var shortDate = (date, locale) => formatDate(date, locale, {
	year: "numeric",
	month: "2-digit",
	day: "2-digit"
}).replace(/[‎‏]/g, "");
function dateAt(state, index) {
	if (state.mode !== "range") return index ? null : state.value;
	if (state.anchor !== null) return index ? null : state.anchor;
	return state.value?.[index] ?? null;
}
function textOf(state, index) {
	const draft = state.draftFor === valueKey(state.value) ? state.drafts[index] : null;
	if (draft !== null) return draft;
	const date = dateAt(state, index);
	return date ? shortDate(date, localeOf(state)) : "";
}
var invalidAt = (state, index) => state.draftFor === valueKey(state.value) && state.invalid[index];
var settings = (options) => ({
	closeOnSelect: options.closeOnSelect ?? true,
	name: options.name,
	startName: options.startName,
	endName: options.endName,
	form: options.form,
	required: !!options.required
});
function nameAt(state, index) {
	if (state.mode !== "range") return index ? void 0 : state.name;
	return (index ? state.endName : state.startName) ?? state.name;
}
function submitted(state) {
	const start = dateAt(state, 0);
	if (state.mode !== "range") return start ?? "";
	const data = new FormData();
	const value = state.value;
	for (const index of [0, 1]) {
		const name = nameAt(state, index);
		if (name) data.append(name, value?.[index] ?? "");
	}
	return data;
}
function datePickerApiBody(context) {
	const { store, element } = context;
	deriveOpen(context, ["focused"], (open) => open ? { focused: null } : void 0);
	const calendar = calendarApi(context, { picked(event) {
		if (store.get().closeOnSelect) control.hide({
			reason: "item-press",
			event
		});
	} });
	const { setValue, setMonth, reveal } = calendar.internal;
	function showValue() {
		const [first] = selectedDates(store.get().value);
		if (first) reveal(first, "imperative");
	}
	let awaited = false;
	let last = store.get().value;
	let opened = store.get().open;
	const firstMonth = store.get().month;
	store.subscribe(() => {
		const state = store.get();
		if (state.open !== opened) {
			opened = state.open;
			const [date] = selectedDates(state.value);
			if (opened && date) reveal(clampDate(date, state.min, state.max), "imperative");
			else if (opened && state.month !== firstMonth) setMonth(firstMonth, "imperative");
		}
		if (state.value === last) return;
		last = state.value;
		if (awaited) {
			awaited = false;
			showValue();
		}
	});
	const triggerElement = () => element("trigger") ?? element("input", "start") ?? element("input");
	const inputElement = () => element("input", "start") ?? element("input");
	const invalidInput = () => {
		const state = store.get();
		return elements(context, "input").find(({ props }) => invalidAt(state, props.end ? 1 : 0))?.el;
	};
	const kit = createPopup(context, {
		preset: datePickerPreset,
		rules: () => ({
			trigger: triggerElement,
			contains: (target) => elements(context, "trigger").some(({ el }) => el.contains(target)),
			onOpenChange(open) {
				if (open) store.set({ focused: null });
			}
		})
	});
	const { control, popup } = kit.internal;
	const presentation = kit.internal.presentation;
	const contentProps = () => kit.internal.contentProps();
	function clearDrafts() {
		store.set({
			drafts: [null, null],
			invalid: [false, false]
		});
	}
	function setText(index, text) {
		const state = store.get();
		const key = valueKey(state.value);
		const fresh = state.draftFor === key;
		const drafts = fresh ? [...state.drafts] : [null, null];
		drafts[index] = text;
		store.set({
			drafts,
			draftFor: key,
			invalid: fresh ? state.invalid : [false, false]
		});
	}
	function markInvalid(index) {
		const invalid = [...store.get().invalid];
		invalid[index] = true;
		store.set({ invalid });
	}
	function read(text) {
		const state = store.get();
		if (text.trim() === "") return null;
		return parseDate(text, localeOf(state), { referenceDate: state.today ?? void 0 });
	}
	function commit(index, event) {
		const state = store.get();
		if (state.draftFor !== valueKey(state.value)) return;
		const text = state.drafts[index];
		if (text === null) return;
		const parsed = read(text);
		if (parsed === void 0 || parsed !== null && blockedDate(state, parsed)) return markInvalid(index);
		if (state.mode !== "range") {
			setValue(parsed, "input-commit", event);
			clearDrafts();
			if (parsed) reveal(parsed, "input-commit", event);
			return;
		}
		const ends = [0, 1].map((at) => {
			if (at === index) return parsed;
			const draft = state.drafts[at];
			return draft === null ? dateAt(state, at) : read(draft);
		});
		const [start, end] = ends;
		if (start && end) {
			if (start > end || !isAllowedRange(start, end, rangeRules(state))) return markInvalid(index);
			setValue([start, end], "input-commit", event);
			store.set({
				anchor: null,
				hover: null
			});
			clearDrafts();
			if (parsed) reveal(parsed, "input-commit", event);
			return;
		}
		if (start === null && end === null) {
			setValue(null, "input-commit", event);
			store.set({
				anchor: null,
				hover: null
			});
			clearDrafts();
			return;
		}
		setValue(null, "input-commit", event);
		const drafts = ends.map((date, at) => date ? shortDate(date, localeOf(state)) : date === null ? "" : state.drafts[at]);
		const invalid = [false, false];
		invalid[1 - index] = state.invalid[1 - index];
		store.set({
			anchor: start ?? null,
			hover: start ?? null,
			drafts,
			draftFor: valueKey(store.get().value),
			invalid
		});
		if (parsed) reveal(parsed, "input-commit", event);
	}
	function pickValue(value, reason, event) {
		const state = store.get();
		if (!isPickable(state, value)) return false;
		const normalized = normalizeValue(state.mode, value);
		store.set({
			anchor: null,
			hover: null
		});
		clearDrafts();
		const changed = setValue(normalized, reason, event);
		const first = Array.isArray(normalized) ? normalized[0] : normalized;
		if (first && isISODate(first) && reason === "preset-press") reveal(first, reason, event);
		return changed;
	}
	function reset() {
		const { value, defaultValue } = context.options();
		if (keepsValueOnReset(value, defaultValue)) return;
		store.set({
			anchor: null,
			hover: null
		});
		clearDrafts();
		setValue(store.get().initial, "reset");
	}
	function restore(saved) {
		try {
			setValue(normalizeValue(store.get().mode, JSON.parse(saved)), "restore");
		} catch {}
	}
	return {
		isOpen: kit.isOpen,
		setOpen: kit.setOpen,
		open: kit.open,
		close: kit.close,
		toggle: kit.toggle,
		getValue: () => store.get().value,
		setValue: (value, { reason = "imperative", event } = {}) => {
			if (!isPickable(store.get(), value)) return false;
			store.set({
				anchor: null,
				hover: null
			});
			const before = store.get().value;
			const result = setValue(value, reason, event);
			const held = store.get().value;
			const asked = normalizeValue(store.get().mode, value);
			if (held !== before || valueKey(held) === valueKey(asked)) showValue();
			else if (result && context.options().value !== void 0) awaited = true;
			return result;
		},
		clear: ({ reason = "imperative", event } = {}) => pickValue(null, reason, event),
		getMonth: calendar.getMonth,
		setMonth: (month, { reason = "imperative", event } = {}) => setMonth(month, reason, event),
		previous: (options) => calendar.previous(options),
		next: (options) => calendar.next(options),
		focus: calendar.focus,
		internal: {
			...calendar.internal,
			show: control.show,
			hide: control.hide,
			popup,
			presentation,
			commit,
			setText,
			pickValue,
			reset,
			restore,
			submitted: () => submitted(store.get()),
			setFormDisabled: (formDisabled) => store.set({ formDisabled }),
			focusInput: () => (invalidInput() ?? inputElement())?.focus(),
			invalidInput,
			rootValidates: () => !!formInternals(element("root")),
			contentProps,
			anchorElement: () => inputElement() ?? element("trigger"),
			initialFocus() {
				const state = store.get();
				const content = popup.element();
				return element("day", state.focused ?? preferredDate(state)) ?? content;
			},
			inputKeydown(event, index) {
				if (event.key === "Enter") commit(index, event);
				else if (event.key === "ArrowDown" && event.altKey && !store.get().open) {
					event.preventDefault();
					control.show({
						event,
						by: "keyboard"
					});
				}
			}
		}
	};
}
var datePickerApi = datePickerApiBody;
var initialDatePickerState = (options) => {
	const calendar = calendarState(options);
	return {
		...calendar,
		...settings(options),
		...popupState(options),
		presentation: "popover",
		apple: initialApple(),
		drafts: [null, null],
		draftFor: "",
		invalid: [false, false],
		initial: normalizeValue(calendar.mode, options.defaultValue ?? null),
		hinted: false
	};
};
var syncDatePickerState = (options) => ({
	...calendarSync(options),
	...settings(options),
	...options.defaultValue === void 0 ? {} : { initial: normalizeValue(calendarSettings(options).mode, options.defaultValue) },
	...options.open === void 0 ? {} : { open: options.open }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-picker/date-picker-parts.js
var indexOf = (props) => props.end ? 1 : 0;
var invalidDateMessage = "Enter a valid date.";
function triggerLabel(state) {
	const label = state.mode === "range" ? "Choose dates" : "Choose date";
	const locale = localeOf(state);
	if (state.value === null) return label;
	if (state.mode === "range") {
		const [start, end] = state.value;
		return `${label}, ${formatDate(start, locale)} to ${formatDate(end, locale)}`;
	}
	return `${label}, ${formatDate(state.value, locale)}`;
}
var presetDisabled = (state, value) => !isPickable(state, value);
var datePickerSlots = (slot) => ({
	root: slot({
		state: (state) => ({
			value: state.value,
			mode: state.mode,
			open: state.open,
			disabled: isDisabled(state),
			readOnly: state.readOnly,
			invalid: invalidAt(state, 0) || invalidAt(state, 1)
		}),
		attrs: (state) => ({
			"data-mode": state.mode,
			...openAttrs(state.open),
			"data-disabled": isDisabled(state) ? "" : void 0,
			"data-readonly": state.readOnly ? "" : void 0,
			"data-invalid": invalidAt(state, 0) || invalidAt(state, 1) ? "" : void 0
		}),
		bind(el, { api, store }) {
			const cleanups = [api.internal.bindRoot(el), bindInternals(el, {
				value: () => isDisabled(store.get()) ? null : api.internal.submitted(),
				state: () => valueKey(store.get().value),
				restore: api.internal.restore,
				valueMissing: () => false,
				message: () => "",
				invalid: () => {
					const state = store.get();
					if (isDisabled(state) || !invalidAt(state, 0) && !invalidAt(state, 1)) return;
					return {
						flags: { badInput: true },
						message: invalidDateMessage,
						anchor: api.internal.invalidInput()
					};
				},
				focus: api.internal.focusInput,
				reset: api.internal.reset,
				disabled: api.internal.setFormDisabled,
				subscribe: store.subscribe
			})];
			return () => cleanups.forEach((cleanup) => cleanup?.());
		}
	}),
	input: slot({
		props: { end: "boolean" },
		state: (state, { props }) => ({
			invalid: invalidAt(state, indexOf(props)),
			disabled: isDisabled(state),
			readOnly: state.readOnly
		}),
		attrs: (state, { id, props }) => {
			const index = indexOf(props);
			const invalid = invalidAt(state, index);
			return {
				type: "text",
				value: textOf(state, index),
				autocomplete: "off",
				autocorrect: "off",
				spellcheck: "false",
				required: state.required ? "" : void 0,
				disabled: isDisabled(state) ? "" : void 0,
				readonly: state.readOnly ? "" : void 0,
				"aria-invalid": invalid ? "true" : void 0,
				"aria-describedby": state.hinted ? `${id}-hint` : void 0,
				"data-invalid": invalid ? "" : void 0,
				"data-disabled": isDisabled(state) ? "" : void 0
			};
		},
		on: {
			input: (event, { api, el, props }) => el && api.internal.setText(indexOf(props), el.value),
			keydown: (event, { api, props }) => api.internal.inputKeydown(event, indexOf(props)),
			focusout: (event, { api, props }) => api.internal.commit(indexOf(props), event)
		},
		bind(el, { api, store, props }) {
			const input = el;
			const write = () => {
				const state = store.get();
				const text = textOf(state, indexOf(props));
				if (input.value !== text) input.value = text;
				if (api.internal.rootValidates()) return;
				setComponentValidity(input, invalidAt(state, indexOf(props)) ? invalidDateMessage : "");
			};
			takeTypedText(input, () => {
				const state = store.get();
				return [textOf(state, indexOf(props)), textOf({
					...state,
					pageLocale: null
				}, indexOf(props))];
			}, () => {
				if (store.get().pageLocale === null) store.set({ pageLocale: pageLocale(input) ?? null });
				api.internal.setText(indexOf(props), input.value);
				if (!input.matches(":focus")) api.internal.commit(indexOf(props));
			});
			write();
			const unsubscribe = store.subscribe(write);
			return () => {
				unsubscribe();
				if (!input.isConnected) setComponentValidity(input, "");
			};
		}
	}),
	"hidden-input": slot({
		props: { end: "boolean" },
		attrs: (state, { props }) => ({
			type: "hidden",
			name: nameAt(state, indexOf(props)),
			value: dateAt(state, indexOf(props)) ?? "",
			form: state.form,
			disabled: isDisabled(state) ? "" : void 0
		}),
		bind: (el, { api, store, props }) => bindValueInput(el, {
			value: () => {
				const state = store.get();
				return state.mode === "range" ? state.value?.[indexOf(props)] ?? "" : state.value ?? "";
			},
			subscribe: store.subscribe,
			focus: api.internal.focusInput,
			reset: api.internal.reset,
			disabled: api.internal.setFormDisabled
		})
	}),
	trigger: slot({
		state: (state) => ({
			open: state.open,
			disabled: isDisabled(state)
		}),
		attrs: (state, { id }) => ({
			...popupTriggerAttrs(state, id, "dialog"),
			type: "button",
			"aria-label": triggerLabel(state),
			disabled: isDisabled(state) ? "" : void 0,
			"data-disabled": isDisabled(state) ? "" : void 0
		}),
		on: { keydown: (event, { api }) => api.internal.popup.triggerKeydown(event) },
		press({ api, store }, event) {
			if (isDisabled(store.get())) return;
			if (api.isOpen()) return api.internal.hide({
				reason: "trigger-press",
				event
			});
			api.internal.show({
				event,
				by: openerOf(event),
				reason: "trigger-press"
			});
		}
	}),
	content: slot({
		role: "dialog",
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			arrowPadding: "number",
			container: "value",
			anchor: "string",
			finalFocus: "string",
			keepMounted: "boolean"
		},
		connect: registerPopupElement,
		state: (state) => ({
			open: state.open,
			presentation: state.presentation
		}),
		present: (state, { props }) => state.mounted || !!props.keepMounted,
		attrs: (state, { id }) => ({
			...popupContentAttrs(state, id),
			"aria-label": state.mode === "range" ? "Choose dates" : "Choose date",
			"data-presentation": state.presentation
		}),
		on: { keydown(event, { api, el }) {
			if (ownsEvent(el, event)) api.internal.popup.keydown(event);
		} },
		bind(el, part) {
			const { internal } = part.api;
			return internal.presentation.bind(el, {
				anchor: () => contentAnchor(el, internal.contentProps().anchor, internal.anchorElement),
				position: () => placementOptions(internal.contentProps(), { align: "start" }),
				rendered: (listener) => onProps(part, listener),
				initialFocus: internal.initialFocus
			});
		}
	}),
	viewport: slot({ present: (state) => state.presentation === "sheet" }),
	hint: slot({
		state: (state) => {
			const { placeholder, example } = datePattern(localeOf(state));
			return {
				placeholder,
				example
			};
		},
		attrs: (state, { id }) => ({ id: `${id}-hint` }),
		bind: (el, { store }) => flagWhileBound(store, "hinted")
	}),
	clear: slot({
		state: (state) => ({
			empty: state.value === null && state.anchor === null,
			disabled: isDisabled(state) || state.readOnly
		}),
		attrs: (state) => ({
			type: "button",
			disabled: isDisabled(state) || state.readOnly ? "" : void 0,
			"data-empty": state.value === null && state.anchor === null ? "" : void 0
		}),
		press({ api }, event) {
			api.internal.pickValue(null, "clear-press", event);
			api.internal.focusInput();
		}
	}),
	preset: slot({
		props: { value: "list" },
		state: (state, { props }) => ({
			selected: valueKey(state.value) === valueKey(normalizeValue(state.mode, props.value)),
			disabled: presetDisabled(state, props.value)
		}),
		attrs: (state, { props }) => {
			const selected = valueKey(state.value) === valueKey(normalizeValue(state.mode, props.value));
			return {
				type: "button",
				disabled: presetDisabled(state, props.value) ? "" : void 0,
				"aria-pressed": String(selected),
				"data-selected": selected ? "" : void 0
			};
		},
		press({ api, props, store }, event) {
			if (presetDisabled(store.get(), props.value)) return;
			api.internal.pickValue(props.value, "preset-press", event);
			if (store.get().closeOnSelect) api.internal.hide({
				reason: "preset-press",
				event
			});
		}
	}),
	...asCalendar(calendarSlots(slot))
});
function asCalendar(slots) {
	for (const key in slots) {
		const attrs = slots[key].attrs;
		slots[key] = {
			...slots[key],
			attrs: (...args) => ({
				"data-slot": `calendar-${key}`,
				...attrs?.(...args)
			})
		};
	}
	return slots;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-picker/date-picker.js
function createDatePickerController() {
	return createController();
}
var datePicker = /* @__PURE__ */ definePrimitive({
	name: "date-picker",
	options: {
		month: "string",
		defaultMonth: "string",
		min: "string",
		max: "string",
		unavailable: "list",
		disabled: "boolean",
		readOnly: "boolean",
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
		container: "value",
		mode: "string",
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		onMonthChange: "callback",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		closeOnSelect: "boolean",
		presentation: "string",
		name: "string",
		startName: "string",
		endName: "string",
		form: "string",
		required: "boolean",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: initialDatePickerState,
	controlled: [
		"value",
		"month",
		"open"
	],
	sync: syncDatePickerState,
	api: datePickerApi,
	slots: (slot) => datePickerSlots(slot),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setMonth",
			"previous",
			"next"
		],
		items: () => []
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/date-picker.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(datePicker, { clear: "button" });
var DatePickerContext = import_react.createContext(null);
var ContainerContext = import_react.createContext(void 0);
function useDatePicker(part) {
	const context = import_react.useContext(DatePickerContext);
	if (!context) throw new Error(`${part} must be used inside <DatePicker>.`);
	return context;
}
function DatePicker({ mode, value, defaultValue, onValueChange, month, defaultMonth, onMonthChange, open, defaultOpen, onOpenChange, onOpenChangeComplete, closeOnSelect, presentation, dismissible, onDismissAttempt, min, max, unavailable, disabled, readOnly, months, pageBy, locale, weekStartsOn, weekdayFormat, monthFormat, fixedWeeks, showOutsideDays, today, timeZone, minDays, maxDays, allowUnavailable, name, startName, endName, form, required, container, controller, debug, children, ...props }) {
	const field = useFieldControl();
	const picker = usePrimitive(datePicker, {
		mode,
		value,
		defaultValue,
		onValueChange,
		month,
		defaultMonth,
		onMonthChange,
		open,
		defaultOpen,
		onOpenChange,
		onOpenChangeComplete,
		closeOnSelect,
		presentation,
		dismissible,
		onDismissAttempt,
		min,
		max,
		unavailable,
		disabled: disabled || field?.disabled,
		readOnly,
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
		name: name ?? field?.name,
		startName,
		endName,
		form,
		required,
		controller,
		debug
	});
	const context = import_react.useMemo(() => extendHandle(picker, { field }), [picker, field]);
	const content = (state) => {
		const range = state.mode === "range";
		const submitsStart = range ? startName ?? name ?? field?.name : name ?? field?.name;
		const submitsEnd = range && (endName ?? name ?? field?.name);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			children === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerInput, {}),
				range && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerInput, { end: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerTrigger, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerContent, {})
			] }) : typeof children === "function" ? children(state) : children,
			submitsStart && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ...slotIn(picker, "hidden-input", { id: "start" }) }),
			submitsEnd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ...slotIn(picker, "hidden-input", {
				end: true,
				id: "end"
			}) })
		] });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DatePickerContext.Provider, {
		value: context,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarContext.Provider, {
			value: picker,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContainerContext.Provider, {
				value: container,
				children: usePart(picker, "root", {}, {
					...props,
					children: content
				})
			})
		})
	});
}
function DatePickerInput({ end, render, ...props }) {
	const picker = useDatePicker("DatePickerInput");
	const input = (merged, state) => {
		const field = picker.field && !end ? picker.field : void 0;
		const [own, element] = field ? ownDescription(merged, render) : [merged, render];
		const { value, ...rest } = field ? field.props(own) : own;
		return renderElement("input", {
			...rest,
			defaultValue: value
		}, element, state);
	};
	return usePart(picker, "input", {
		end,
		id: end ? "end" : "start"
	}, {
		...props,
		render: input
	}, "input");
}
var calendarIcon = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	width: "16",
	height: "16",
	viewBox: "0 0 16 16",
	fill: "none",
	stroke: "currentColor",
	"aria-hidden": "true",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
		x: "2",
		y: "3",
		width: "12",
		height: "11",
		rx: "1.5"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 6.5h12M5.5 1.5v3M10.5 1.5v3" })]
});
function DatePickerTrigger({ children = calendarIcon, ...props }) {
	return usePart(useDatePicker("DatePickerTrigger"), "trigger", {}, {
		...props,
		children
	}, "button");
}
function DatePickerContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, finalFocus, keepMounted, container, render, children, ...props }) {
	const picker = useDatePicker("DatePickerContent");
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const content = {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		finalFocus,
		keepMounted
	};
	const { months } = picker.state;
	const body = children === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarPrevious, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarHeading, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarNext, {})
	] }), Array.from({ length: months }, (_, offset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarGrid, { offset }, offset))] }) : children;
	const element = usePart(picker, "content", content, {
		...props,
		children: body,
		render: sheetViewport(picker, render)
	});
	return element && renderPopup(element, target);
}
var DatePickerClear = parts.Clear;
function DatePickerPreset({ value, ...props }) {
	return usePart(datePicker, "preset", {
		value,
		id: JSON.stringify(value)
	}, props, "button");
}
//#endregion
//#region src/components/liquid-glass/glass-date-picker.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-date-picker.tsx";
/**
* The parts of a date or a time, as UI SDK's Date Input and Time Input hand them to their children. Each
* is a field as wide as its digits, so nothing moves while it is typed. Empty, the parts of a date say what
* goes in them, in the letters of the language, at 12 px or three quarters of the digits, and are as wide as
* those letters, or the room between them would not be even. (The field itself lies over that room and
* asks for none: Firefox would give it the width of its `size`, twice as much.) A year of two digits that
* stands before other parts, as in Swedish, is written out as it is left; `min` and `max` say which it is.
* 14:30 is taken where the clock goes to twelve (`readDayHours`).
*/
function DateSegments({ segments, locale, time = false, min, max }) {
	const { fields, placeholder } = datePattern(locale);
	const letters = placeholder.match(/\p{L}+/gu) ?? [];
	const Segment = time ? TimeInputSegment : DateInputSegment;
	const writeOut = ({ currentTarget: input, relatedTarget }) => {
		const parts = [...input.closest("[role=group]")?.querySelectorAll("input:not([type=hidden])") ?? []];
		if (!/^00\d\d$/.test(input.value) || !relatedTarget || parts[parts.indexOf(input) + 1] !== relatedTarget) return;
		input.value = inFullYear(input.value, min, max);
		input.dispatchEvent(new Event("input"));
	};
	const part = (segment) => {
		if (!segment.editable) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Segment, {
			segment,
			className: "whitespace-pre opacity-60 select-none"
		}, segment.key, false, {
			fileName: _jsxFileName,
			lineNumber: 126,
			columnNumber: 35
		}, this);
		const hint = letters[fields.indexOf(segment.type)];
		const cell = "rounded-md px-(--glass-date-gap,2px) text-center [grid-area:1/1]";
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: segment.type === "hour" ? readDayHours : void 0,
			className: "relative inline-grid shrink-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `invisible whitespace-pre ${cell} ${hint && segment.empty ? "w-0 overflow-hidden px-0!" : ""}`,
					children: segment.type === "dayPeriod" ? segment.text || "––" : segment.type === "year" ? "0000" : "00"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 133,
					columnNumber: 9
				}, this),
				segment.empty && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `invisible text-[max(0.75em,12px)] font-normal whitespace-pre ${cell}`,
					children: hint
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 137,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Segment, {
					segment,
					render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
						...props,
						placeholder: hint ?? props.placeholder,
						onBlur: (event) => {
							props.onBlur?.(event);
							if (segment.type === "year") writeOut(event);
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 144,
						columnNumber: 13
					}, this),
					className: `absolute inset-0 w-full min-w-0 bg-transparent caret-transparent outline-none selection:bg-transparent focus:bg-[#1e6ef4] forced-colors:focus:bg-[Highlight] focus:text-white focus:placeholder:text-white/80 disabled:cursor-not-allowed ${hint ? "placeholder:text-[max(0.75em,12px)]" : ""} placeholder:font-normal placeholder:text-current/50 ${cell}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 141,
					columnNumber: 9
				}, this)
			]
		}, segment.key, true, {
			fileName: _jsxFileName,
			lineNumber: 131,
			columnNumber: 7
		}, this);
	};
	const past = (types) => segments.reduce((end, { type }, i) => types.includes(type) ? i + 1 : end, 0);
	const date = past("year month day");
	const from = Math.max(date, segments.findIndex(({ type }) => type === "hour"));
	const to = Math.max(from, past("hour minute second"));
	const clock = date && segments[date]?.type === "literal" ? date + 1 : date;
	const run = (some) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		dir: "ltr",
		className: "inline-flex items-center",
		children: some.map(part)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 166,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		run(segments.slice(0, date)),
		segments.slice(date, clock).map(part),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center",
			children: [
				segments.slice(clock, from).map(part),
				run(segments.slice(from, to)),
				segments.slice(to).map(part)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 174,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 171,
		columnNumber: 5
	}, this);
}
/** What a field of DateSegments has around them: a row as tall as the field, in digits of one width. */
var SEGMENTS = "flex h-full min-w-0 items-center font-medium tabular-nums";
/**
* Two of them, or a date and a time, in a field too narrow for both: they go one under the other and the glass is
* as tall as they are (GlassInputGroup's `data-input-group-lines`). Each is as tall as the field, so that one line is
* pressed as ever, and lies over the next by what brings the figures of two lines together.
*/
var LINES = {
	sm: "flex-wrap py-[5px] *:-my-[5px] *:min-h-[30px]",
	md: "flex-wrap py-[7px] *:-my-[7px] *:min-h-[38px]",
	lg: "flex-wrap py-[9px] *:-my-[9px] *:min-h-[46px]"
};
/** A press beside the parts goes to the nearest one, which UI SDK's Date Input sees to; the group around it would send it to the first. */
var toNearest = (event) => event.stopPropagation();
/** Buttons that choose at once, over the calendar. The one that is chosen is blue. */
function DatePresets({ presets }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap gap-x-1.5 gap-y-3 pb-2",
		children: presets.map(({ label, value }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerPreset, {
			value,
			"data-glass-pick": "",
			className: ({ selected }) => softButton("md", selected ? "solid" : "quiet"),
			children: label
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 204,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 202,
		columnNumber: 5
	}, this);
}
/** A button under the calendar: Popover's, 40 px, round in the pane's round corner. (As classes, for UI SDK's own.) */
var FOOT = `${softButton("lg")} flex-1`;
/** The pane the calendar opens on, with its glass: DatePickerContent's props. */
var PANE = {
	"data-glass-popup": "",
	"data-glass-skip": "",
	sideOffset: 12,
	className: `group/glass flex max-h-[max(var(--available-height),min(15rem,50dvh-4rem))] max-w-[calc(100vw-1rem)] flex-col rounded-[32px] ${SURFACE_INK}`
};
/** What stands on it: as wide as the calendar (more presets than fit go on a second line), and it scrolls where the window has less room than it is tall, as on a phone in a dialog. */
var INSIDE = `min-h-0 w-min max-w-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-[inherit] p-3 ${NO_BARS}`;
/**
* UI SDK's date parts tell the form around them nothing of a change: it is told here, of what the
* visitor types or chooses. (Not of what your code sets or a reset puts back, as with every control.)
*/
var tellOf = (root, { reason }) => {
	if (![
		"imperative",
		"reset",
		"restore"
	].includes(reason)) tellForm(root.current?.querySelector("input[type=\"hidden\"]:not([name=\"\"])") ?? root.current, "input", "change");
};
/** The turn a part of it arrives in. */
var turn = (i) => ({
	"data-glass-part": "",
	style: { "--glass-i": i }
});
function GlassDatePicker({ value: given, defaultValue, onValueChange, withTime = false, defaultTime = "09:00", hourCycle, presets, min, max, size = "md", disabled, readOnly, required, name, form, chooseLabel = "Choose a date", todayLabel = "Today", clearLabel = "Clear", timeLabel = "Time", surface, tempo, marks, weekNumbers, weekLabel, previousLabel, nextLabel, locale: ownLocale, unavailable, today, className = "", "aria-label": label, "aria-labelledby": labelledBy, onKeyDown, ...own }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const locale = usePageLocale(ownLocale);
	const popup = useGlassPopup({
		surface,
		tempo
	});
	const [field] = (0, import_react.useState)(createDateInputController);
	const { controller: picker, ...options } = useGoesAlong(own, createDatePickerController);
	const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange);
	const [clock, setClock] = (0, import_react.useState)(defaultTime);
	const time = value ? timeOf(value) ?? "00:00" : clock;
	const day = dayOf(value);
	const timeOn = (date) => {
		const [first, last] = [min, max].map((end) => dayOf(end) === date ? timeOf(end) : null);
		return first && time < first ? first : last && time > last ? last : time;
	};
	const change = (asked, details) => {
		const next = asked && details.reason === "input-change" ? inFullYear(asked, min, max) : asked;
		if (next === value) return;
		setClock(timeOf(next) ?? time);
		setValue(next);
		tellOf(root, details);
	};
	(0, import_react.useLayoutEffect)(() => void (value && field.setValue(value)), [hourCycle, locale]);
	const first = defaultValue ?? null;
	useReset(root, () => {
		if (!value) field.clear();
		if (value === first || given !== void 0 && defaultValue === void 0) return;
		setClock(timeOf(first) ?? time);
		setValue(first);
	});
	const now = today ?? todayDate(options.timeZone);
	const width = upTo(className, "w-72");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePicker, {
		...options,
		ref: root,
		controller: picker,
		value: day,
		onValueChange: (next, details) => change(next && withTime ? `${next}T${timeOn(next)}` : next, details),
		name: "",
		min: dayOf(min) ?? void 0,
		max: dayOf(max) ?? void 0,
		unavailable,
		disabled,
		readOnly,
		locale,
		weekdayFormat: weekdaysOf(locale),
		today,
		closeOnSelect: !withTime,
		fixedWeeks: true,
		className: `${width} ${className}`,
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || !event.altKey || event.key !== "ArrowDown" || picker.isOpen() || disabled || readOnly) return;
			event.preventDefault();
			picker.open();
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
			value: popup,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				size,
				surface,
				"data-date-field": id,
				className: "w-full",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateInput, {
					controller: field,
					value,
					onValueChange: change,
					granularity: withTime ? "minute" : "day",
					hourCycle,
					min,
					max,
					unavailable,
					locale,
					disabled,
					readOnly,
					required,
					name,
					form,
					"aria-label": label,
					"aria-labelledby": labelledBy,
					onClick: toNearest,
					"data-input-group-lines": withTime ? "" : void 0,
					className: `-ms-0.5 flex-1 ${SEGMENTS} ${withTime ? `*:inline-flex *:items-center ${LINES[size]}` : ""}`,
					children: ({ segments }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateSegments, {
						segments,
						locale,
						min,
						max
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 361,
						columnNumber: 32
					}, this)
				}, withTime ? "time" : "day", false, {
					fileName: _jsxFileName,
					lineNumber: 338,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerTrigger, {
					"aria-label": day ? `${chooseLabel}, ${formatDate(day, locale)}` : chooseLabel,
					disabled: disabled || readOnly,
					render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, { className: "px-0" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 363,
						columnNumber: 148
					}, this),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "calendar" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 364,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 363,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 337,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 336,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerContent, {
			...PANE,
			anchor: `[data-date-field="${id}"]`,
			"aria-label": chooseLabel,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 369,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-list": "",
					className: INSIDE,
					children: [
						presets && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							...turn(0),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePresets, { presets: presets.map((preset) => ({
								label: preset.label,
								value: typeof preset.value === "function" ? preset.value(now) : preset.value
							})) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 373,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 372,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							...turn(presets ? 1 : 0),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendarMonths, {
								value: day,
								control: picker,
								min,
								max,
								disabled,
								locale,
								marks,
								weekNumbers,
								weekLabel,
								previousLabel,
								nextLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 377,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 376,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							...turn(presets ? 2 : 1),
							className: "flex flex-col gap-2 pt-2",
							children: [withTime && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
								className: `flex h-10 w-full min-w-0 items-center gap-2 rounded-full bg-current/5 px-4 justify-between text-[16px] sm:text-sm`,
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
									className: "font-medium",
									children: timeLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 383,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimeInput, {
									value: time,
									onValueChange: (next, details) => next && (day ? change(`${day}T${next}`, details) : setClock(next)),
									hourCycle,
									locale,
									disabled,
									readOnly,
									name: "",
									className: "flex h-full min-w-0 items-center font-medium tabular-nums",
									children: ({ segments }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateSegments, {
										time: true,
										segments,
										locale
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 394,
										columnNumber: 38
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 384,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 382,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerClear, {
									"data-glass-pick": "",
									className: FOOT,
									onClick: () => {
										if (!value) field.clear();
										picker.close();
									},
									children: clearLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 399,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerPreset, {
									value: now,
									"data-glass-pick": "",
									className: FOOT,
									children: todayLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 410,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 398,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 379,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 370,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 416,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 368,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 309,
		columnNumber: 5
	}, this);
}
//#endregion
export { INSIDE as a, SEGMENTS as c, turn as d, DatePicker as f, createDatePickerController as g, DatePickerTrigger as h, GlassDatePicker as i, tellOf as l, DatePickerContent as m, DateSegments as n, LINES as o, DatePickerClear as p, FOOT as r, PANE as s, DatePresets as t, toNearest as u };
