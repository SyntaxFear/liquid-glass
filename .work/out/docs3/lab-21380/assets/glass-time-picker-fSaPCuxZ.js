import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as ListCheck, o as placed, r as LIST_ROW } from "./glass-field-list-DybdXOCI.js";
import { t as Field } from "./field-uSuf9HCA.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { At as upTo, D as OPENED_ROOM, Pt as useGoesAlong, T as LIST_SURFACE, Vt as useValue, d as FOCUS_INSIDE, g as Glyph, k as PICKED } from "./glass-parts-DyUxHPok.js";
import { i as useReset } from "./shared-DukVHxrL.js";
import { a as ListboxItem, i as Listbox, n as glide, o as createListboxController } from "./glass-listbox-DnQ1YnyE.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { r as createTimeInputController, t as TimeInput } from "./time-input-DAFffA7I.js";
import { o as PopoverTrigger, r as PopoverContent, s as createPopoverController, t as Popover } from "./popover-Do2Qpl-V.js";
import { n as GlassInputGroupButton, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { c as SEGMENTS, d as turn, l as tellOf, n as DateSegments, s as PANE, u as toNearest } from "./glass-date-picker-Bc-eQwFm.js";
//#region src/components/liquid-glass/glass-time-picker.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-time-picker.tsx";
var two = (n) => String(n).padStart(2, "0");
var minutesOf = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
var timeAt = (minutes) => `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`;
var full = (time) => `${time}:00`.slice(0, 8);
var never = () => () => {};
var timeNow = () => (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5);
/** The time it is, on the visitor's own wall. `null` on the server and while hydrating. */
var useNow = () => (0, import_react.useSyncExternalStore)(never, timeNow, () => null);
/** Every `step` minutes from `min` to `max`. */
function timesOf(step, min = "00:00", max = "23:59") {
	const times = [];
	for (let at = minutesOf(min); at <= Math.min(minutesOf(max), 1439); at += Math.max(1, Math.round(step))) times.push(timeAt(at));
	return times;
}
/** A time as the field shows it, in Latin digits as there; `short` is what is typed to find it. */
function clockFormat(locale, hourCycle) {
	const cycle = hourCycle && { hourCycle: hourCycle === 12 ? "h12" : "h23" };
	const format = (hour) => new Intl.DateTimeFormat(locale, {
		hour,
		minute: "2-digit",
		timeZone: "UTC",
		numberingSystem: "latn",
		...cycle
	});
	const [long, short] = [format("2-digit"), format("numeric")];
	const at = (time) => Date.UTC(2001, 0, 1, 0, minutesOf(time));
	const text = (format) => (time) => format.format(at(time)).replace(/\s/g, " ");
	return {
		twelve: /h1[12]/.test(long.resolvedOptions().hourCycle ?? ""),
		text: text(long),
		short: text(short),
		period: (time) => long.formatToParts(at(time)).find((part) => part.type === "dayPeriod")?.value ?? "",
		/** AM and PM stand before the hour (Korean, Chinese). */
		leads: long.formatToParts(0).findIndex((part) => part.type === "dayPeriod") === 0
	};
}
/** The row a list opens on carries this mark: it is what takes the focus, too. */
var FIRST = "data-time-first";
/** The list opens with that row in its middle, and goes there again when `value` moves it out of sight. */
function useMiddle(list, value) {
	const put = (0, import_react.useRef)(null);
	const middle = (el, row) => row.offsetTop - Math.floor((el.clientHeight / row.offsetHeight - 1) / 2) * row.offsetHeight;
	const rowOf = (el) => el.querySelector(`[${FIRST}]`);
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		if (!el) return;
		const size = new ResizeObserver(() => {
			const row = rowOf(el);
			if (!el.clientHeight || !row || put.current !== null && Math.abs(put.current - el.scrollTop) > 1) return;
			el.scrollTop = middle(el, row);
			put.current = el.scrollTop;
		});
		size.observe(el);
		return () => size.disconnect();
	}, [list]);
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		const row = el && rowOf(el);
		if (!el || !row || put.current === null) return;
		if (!(row.offsetTop >= el.scrollTop && row.offsetTop + row.offsetHeight <= el.scrollTop + el.clientHeight)) el.scrollTo({
			top: middle(el, row),
			behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
		});
	}, [list, value]);
}
/** A time every so often: Select's rows. */
function Times({ value, now, times, clock, label, onTake }) {
	const list = (0, import_react.useRef)(null);
	useMiddle(list, value);
	const chosen = value?.slice(0, 5) ?? null;
	const first = chosen ? times.filter((time) => time <= chosen).length - 1 : times.findIndex((time) => now !== null && time >= now);
	const start = Math.max(0, first);
	const [control] = (0, import_react.useState)(() => createListboxController());
	const digits = useDigits(times.map((time) => ({
		value: time,
		text: clock.text(time),
		disabled: false
	})), (next) => control.highlight(next));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Listbox, {
		ref: list,
		controller: control,
		onKeyDown: digits,
		"aria-label": label,
		activation: "manual",
		deselectable: true,
		value: chosen !== null && times.includes(chosen) ? chosen : null,
		onValueChange: (next) => onTake(next ?? chosen ?? times[start]),
		className: `relative max-h-72 min-h-0 overflow-y-auto overscroll-contain rounded-[18px] outline-none [overflow-anchor:none] ${NO_BARS}`,
		children: times.map((time, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListboxItem, {
			value: time,
			label: clock.short(time),
			[FIRST]: i === start ? "" : void 0,
			style: placed(Math.max(0, i - start + 3)),
			onPointerMove: (event) => event.pointerType === "mouse" && (event.movementX || event.movementY) && event.currentTarget.focus({ preventScroll: true }),
			className: `${LIST_ROW} tabular-nums`,
			children: [clock.text(time), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListCheck, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 228,
				columnNumber: 13
			}, this)]
		}, time, true, {
			fileName: _jsxFileName,
			lineNumber: 216,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 202,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 201,
		columnNumber: 5
	}, this);
}
/** A row of a column (px). */
var TALL = 40;
/** The blue under the chosen row of a column travels to the next one as Listbox's highlight does, and hurries where it is sent on before it has come. (The rows are all as tall, so its place is a sum.) */
function useMark(at) {
	const mark = (0, import_react.useRef)(null);
	const was = (0, import_react.useRef)(-1);
	(0, import_react.useLayoutEffect)(() => {
		const el = mark.current;
		if (!el) return;
		if (was.current >= 0 && at >= 0 && at !== was.current) el.style.transition = el.getAnimations().length ? "translate .15s cubic-bezier(0.23,1,0.32,1)" : `translate .6s ${glide((at - was.current) * TALL)}`;
		else if (was.current !== at) el.style.transition = "none";
		if (at >= 0) el.style.translate = `0 ${at * TALL}px`;
		el.style.visibility = at < 0 ? "hidden" : "";
		was.current = at;
	}, [at]);
	return mark;
}
/** The row a typed number means: 9 is 09, 09 is too, and 3 is 30 where there is no 03. What follows joins it while the typing goes on. (Letters are UI SDK's.) */
function useDigits(rows, go) {
	const typed = (0, import_react.useRef)({
		digits: "",
		at: -Infinity
	});
	return (event) => {
		if (!/^[\d:.]$/.test(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
		if (/\D/.test(event.key)) return event.preventDefault();
		const before = event.timeStamp - typed.current.at < 800 ? typed.current.digits : "";
		const at = [...event.currentTarget.querySelectorAll("[role=option]")].indexOf(event.target);
		for (const digits of [before + event.key, event.key]) {
			const from = digits.length > 1 ? Math.max(0, at) : at + 1;
			const open = [...rows.slice(from), ...rows.slice(0, from)].filter((row) => !row.disabled);
			const says = (of) => {
				const all = open.map((row) => [row, row[of].replace(/\D/g, "")]);
				return (all.find(([, said]) => said === digits || said === `0${digits}`) ?? all.find(([, said]) => said.startsWith(digits) || said.startsWith(`0${digits}`)))?.[0];
			};
			const row = says("text") ?? (digits.length > 1 ? says("value") : void 0);
			if (!row) continue;
			event.preventDefault();
			typed.current = {
				digits,
				at: event.timeStamp
			};
			return go(row.value);
		}
	};
}
/** One part of the time: a press or an arrow key chooses, and the rows come to rest whole. */
function Column({ label, rows, value, first, order, onTake }) {
	const list = (0, import_react.useRef)(null);
	const [control] = (0, import_react.useState)(() => createListboxController());
	useMiddle(list, value);
	const at = value ?? first;
	const here = rows.findIndex((row) => row.value === at);
	const open = rows.filter((row) => !row.disabled);
	const start = here >= 0 ? here : rows.indexOf(open.filter((row) => row.value < at).at(-1) ?? open[0] ?? rows[0]);
	const begin = rows[start].value;
	const none = value === null || here < 0;
	const mark = useMark(none ? -1 : here);
	const digits = useDigits(rows, (next) => {
		control.highlight(next);
		onTake(next);
	});
	(0, import_react.useLayoutEffect)(() => {
		if (none) control.highlight(begin);
	}, [
		control,
		none,
		begin
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Listbox, {
		ref: list,
		controller: control,
		"aria-label": label,
		value,
		onValueChange: (next) => next !== null && onTake(next),
		onKeyDown: digits,
		className: "relative max-h-[220px] w-14 snap-y snap-mandatory overflow-y-auto overscroll-contain pb-5 outline-none [overflow-anchor:none] [scrollbar-width:none]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			"data-glass-part": "",
			style: placed(Math.max(0, here - start + 3) + order),
			className: "pointer-events-none absolute inset-x-0 top-0",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: mark,
				"data-time-mark": "",
				className: `block h-10 rounded-full motion-reduce:transition-none! ${PICKED}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 319,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 318,
			columnNumber: 7
		}, this), rows.map(({ value, text, disabled }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListboxItem, {
			value,
			disabled,
			[FIRST]: i === start ? "" : void 0,
			style: placed(Math.max(0, i - start + 3) + order),
			className: `relative flex h-10 cursor-pointer snap-start items-center justify-center rounded-full font-medium whitespace-nowrap tabular-nums select-none transition-[background-color] duration-150 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 not-data-[selected]:not-data-[disabled]:hover:bg-current/10 data-[selected]:font-semibold data-[selected]:text-white data-[selected]:[transition:color_.1s_.1s] motion-reduce:transition-none! ${FOCUS_INSIDE} data-[selected]:-outline-offset-4! data-[selected]:outline-white!`,
			children: text
		}, value, false, {
			fileName: _jsxFileName,
			lineNumber: 322,
			columnNumber: 9
		}, this))]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 307,
		columnNumber: 5
	}, this);
}
var every = (from, to, step = 1) => Array.from({ length: Math.ceil((to - from) / step) }, (_, i) => from + i * step);
/** Hours, minutes, seconds, and the half of the day: any time, part by part. */
function Columns({ value, now, min, max, clock, step, withSeconds, labels, onTake }) {
	const [from, to] = [full(min ?? "00:00"), full(max ?? "23:59:59")];
	const within = (time) => time < from ? from : time > to ? to : time;
	/** Whether some time that begins so can be chosen. */
	const reach = (part) => `${part}${":59:59".slice(part.length - 2)}` >= from && `${part}${":00:00".slice(part.length - 2)}` <= to;
	const near = within(full(value ?? now ?? "09:00"));
	const [hour, minute, second] = [
		near.slice(0, 2),
		near.slice(3, 5),
		near.slice(6, 8)
	];
	const half = Number(hour) >= 12 ? 12 : 0;
	const take = (time) => onTake(within(time));
	const chosen = (part) => value === null ? null : part;
	const rows = (parts, time) => parts.map((part) => ({
		value: two(part),
		text: two(part),
		disabled: !reach(time(part))
	}));
	const spaced = Math.max(1, Math.round(step));
	const keys = (event) => {
		const way = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
		if (!way) return;
		const lists = [...event.currentTarget.querySelectorAll("[role=listbox]")].sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
		const next = lists[lists.findIndex((list) => list.contains(event.target)) + way];
		if (!next) return;
		event.preventDefault();
		next.querySelector("[role=option][tabindex=\"0\"]")?.focus();
	};
	const period = clock.twelve && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Column, {
		label: labels.period,
		rows: [0, 12].map((part) => ({
			value: two(part),
			text: clock.period(`${two(part)}:00`),
			disabled: !every(part, part + 12).some((hour) => reach(two(hour)))
		})),
		value: chosen(two(half)),
		first: two(half),
		order: withSeconds ? 3 : 2,
		onTake: (part) => take(`${two(Number(hour) % 12 + Number(part))}:${minute}:${second}`)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 365,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		onKeyDown: keys,
		className: "flex min-h-0 gap-1",
		children: [
			clock.leads && period,
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				dir: "ltr",
				className: "flex gap-1",
				children: [
					clock.twelve ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Column, {
						label: labels.hour,
						rows: every(0, 12).map((part) => ({
							value: two(part),
							text: two(part || 12),
							disabled: !reach(two(part + half))
						})),
						value: chosen(two(Number(hour) % 12)),
						first: two(Number(hour) % 12),
						order: 0,
						onTake: (part) => take(`${two(Number(part) + half)}:${value === null ? "00" : minute}:${second}`)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 380,
						columnNumber: 11
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Column, {
						label: labels.hour,
						rows: rows(every(0, 24), two),
						value: chosen(hour),
						first: hour,
						order: 0,
						onTake: (part) => take(`${part}:${value === null ? "00" : minute}:${second}`)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 390,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Column, {
						label: labels.minute,
						rows: rows(every(0, 60, spaced), (part) => `${hour}:${two(part)}`),
						value: chosen(minute),
						first: minute,
						order: 1,
						onTake: (part) => take(`${hour}:${part}:${second}`)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 392,
						columnNumber: 9
					}, this),
					withSeconds && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Column, {
						label: labels.second,
						rows: rows(every(0, 60, 5), (part) => `${hour}:${minute}:${two(part)}`),
						value: chosen(second),
						first: second,
						order: 2,
						onTake: (part) => take(`${hour}:${minute}:${part}`)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 393,
						columnNumber: 25
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 378,
				columnNumber: 7
			}, this),
			!clock.leads && period
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 375,
		columnNumber: 5
	}, this);
}
/** What stands on the glass. (A field of its own: the one around the picker is the typed time's.) */
function Pane({ presets, variant, step, onTake, onDone, clearLabel, onClear, times, label, withSeconds, labels, ...shared }) {
	const now = useNow();
	const done = (time) => {
		onTake(time);
		onDone();
	};
	const columns = variant === "columns";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		"data-glass-list": "",
		className: `flex min-h-0 flex-col ${columns ? "overflow-clip rounded-[inherit] p-3 pb-0" : ""}`,
		children: [
			presets && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				...turn(0),
				className: `flex w-0 min-w-full flex-wrap gap-x-1.5 gap-y-3 ${columns ? "pb-2" : "pb-1.5"}`,
				children: presets.map(({ label, value }, i) => {
					const time = () => typeof value === "function" ? value(now ?? timeNow()) : value;
					const chosen = now !== null && shared.value !== null && full(time()) === full(shared.value);
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						variant: chosen ? "solid" : "quiet",
						"aria-pressed": chosen,
						onClick: () => done(time()),
						children: label
					}, i, false, {
						fileName: _jsxFileName,
						lineNumber: 416,
						columnNumber: 15
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 411,
				columnNumber: 9
			}, this),
			columns ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Columns, {
				...shared,
				now,
				step,
				withSeconds,
				labels,
				onTake
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 423,
				columnNumber: 18
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Times, {
				...shared,
				now,
				times,
				label,
				onTake: done
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 423,
				columnNumber: 124
			}, this),
			onClear && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				...turn(8),
				className: `flex ${columns ? "relative w-0 min-w-full py-3" : "pt-1.5"}`,
				children: [columns && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `absolute inset-x-0 top-0 h-px bg-current/15 forced-colors:bg-[CanvasText]`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 427,
					columnNumber: 23
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "lg",
					className: "flex-1",
					onClick: () => {
						onClear();
						onDone();
					},
					children: clearLabel
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 428,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 425,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 409,
		columnNumber: 5
	}, this);
}
function GlassTimePicker({ value: given, defaultValue, onValueChange, variant = "list", step = variant === "list" ? 30 : 5, min, max, withSeconds = false, hourCycle, presets, size = "md", disabled, readOnly, required, name, form, chooseLabel = "Choose a time", clearLabel = "Clear", hourLabel = "Hour", minuteLabel = "Minute", secondLabel = "Second", periodLabel = "AM/PM", open, defaultOpen, onOpenChange, locale: ownLocale, surface, tempo, className = "", "aria-label": label, "aria-labelledby": labelledBy, onKeyDown, ...rest }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const locale = usePageLocale(ownLocale);
	const clock = clockFormat(locale, hourCycle);
	const columns = variant === "columns";
	const popup = useGlassPopup({
		matchWidth: !columns,
		surface,
		tempo
	});
	const [field] = (0, import_react.useState)(createTimeInputController);
	const pane = useGoesAlong({
		open,
		defaultOpen,
		onOpenChange: (next) => onOpenChange?.(next)
	}, createPopoverController);
	const popover = pane.controller;
	const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange);
	const off = !!useFieldControl()?.disabled || disabled;
	(0, import_react.useLayoutEffect)(() => void (value && field.setValue(value)), [hourCycle, locale]);
	const change = (next, details) => {
		if (next === value) return;
		setValue(next);
		tellOf(root, details);
	};
	const take = (time) => change(withSeconds ? full(time) : time.slice(0, 5), { reason: "item-press" });
	const first = defaultValue ?? null;
	useReset(root, () => {
		if (!value) field.clear();
		if (value !== first && (given === void 0 || defaultValue !== void 0)) setValue(first);
	});
	const width = upTo(className, size === "lg" || withSeconds ? "w-52" : "w-44");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...rest,
		ref: root,
		className: `flex ${width} ${className}`,
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || !event.altKey || event.key !== "ArrowDown" || popover.isOpen() || off || readOnly) return;
			event.preventDefault();
			popover.open();
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
			...pane,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
				value: popup,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
					size,
					surface,
					disabled,
					"data-time-field": id,
					className: "w-full",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimeInput, {
						controller: field,
						value,
						onValueChange: change,
						granularity: withSeconds ? "second" : "minute",
						hourCycle,
						min,
						max,
						locale,
						disabled,
						readOnly,
						required,
						name,
						form,
						"aria-label": label,
						"aria-labelledby": labelledBy,
						onClick: toNearest,
						className: `-ms-0.5 flex-1 ${SEGMENTS}`,
						children: ({ segments }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateSegments, {
							time: true,
							segments,
							locale
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 547,
							columnNumber: 34
						}, this)
					}, withSeconds ? "seconds" : "minutes", false, {
						fileName: _jsxFileName,
						lineNumber: 526,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
						disabled: off || readOnly,
						"aria-label": value ? `${chooseLabel}, ${clock.text(value)}` : chooseLabel,
						render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, { className: "px-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 549,
							columnNumber: 138
						}, this),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "clock" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 550,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 549,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 525,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 524,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
				...PANE,
				align: "start",
				anchor: `[data-time-field="${id}"]`,
				"aria-label": chooseLabel,
				initialFocus: `[${FIRST}]`,
				onKeyDown: (event) => {
					if (!columns || event.key !== "Enter" || event.target.closest("button")) return;
					event.preventDefault();
					popover.close();
				},
				className: columns ? `${PANE.className} text-[15px]` : `${LIST_SURFACE} flex ${OPENED_ROOM} w-(--anchor-width) max-w-[calc(100vw-1rem)] flex-col`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 569,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pane, {
					value,
					min,
					max,
					clock,
					presets,
					variant,
					step,
					withSeconds,
					times: columns ? [] : timesOf(step, min, max),
					label: label ?? chooseLabel,
					labels: {
						hour: hourLabel,
						minute: minuteLabel,
						second: secondLabel,
						period: periodLabel
					},
					onTake: take,
					clearLabel,
					onClear: required ? void 0 : () => {
						if (!value) field.clear();
						change(null, { reason: "item-press" });
					},
					onDone: () => popover.close()
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 570,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 554,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 523,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 510,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTimePicker as t };
