import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { At as upTo, Rt as useOpenAlong, Vt as useValue, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { i as useReset } from "./shared-DukVHxrL.js";
import { i as GlassPopupSurface, l as useGlassPopup, n as GlassPopupContext } from "./glass-popup-BHLW51OH.js";
import { t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as usePageLocale, b as daysBetween, c as weekdaysOf, d as formatDateRange, n as inFullYear, p as todayDate } from "./glass-dates-CewpiWqR.js";
import { i as DateInput, o as createDateInputController } from "./time-input-DAFffA7I.js";
import { a as monthToOpen, n as GlassCalendarMonths } from "./glass-calendar-TVFrLGlN.js";
import { n as GlassInputGroupButton, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { a as INSIDE, c as SEGMENTS, d as turn, f as DatePicker, g as createDatePickerController, h as DatePickerTrigger, l as tellOf, m as DatePickerContent, n as DateSegments, o as LINES, p as DatePickerClear, r as FOOT, s as PANE, t as DatePresets, u as toNearest } from "./glass-date-picker-Bc-eQwFm.js";
import { i as GlassSheetContent, s as GlassSheetTitle, t as GlassSheet } from "./glass-sheet-7kiybLDJ.js";
//#region src/components/liquid-glass/glass-date-range-picker.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-date-range-picker.tsx";
var useMedia = (query) => (0, import_react.useSyncExternalStore)((change) => {
	const media = matchMedia(query);
	media.addEventListener("change", change);
	return () => media.removeEventListener("change", change);
}, () => matchMedia(query).matches, () => false);
var NONE = [null, null];
var nightsOf = (count) => count === 1 ? "1 night" : `${count} nights`;
/**
* The typing goes on from the last part of the first date to the last date, as UI SDK has it from part to
* part (they are two inputs to it), and Backspace in the empty last date goes back.
*/
function useTypedOn(root) {
	(0, import_react.useEffect)(() => {
		const el = root.current;
		if (!el) return;
		const life = new AbortController();
		const how = {
			signal: life.signal,
			capture: true
		};
		const parts = (end) => [...el.querySelectorAll(`[data-date-end="${end}"] input:not([type=hidden])`)];
		let come = null;
		let written = null;
		const before = (event) => {
			if (come === event.target && /^[\s/.,:\-–]$/.test(event.data ?? "")) event.preventDefault();
			else come = null;
		};
		const after = (event) => {
			const part = event.target;
			const first = parts(0);
			if (/\d$/.test(event.data ?? "")) written = part;
			else if (written !== part || !/[\s/.,:\-–]$/.test(event.data ?? "")) return;
			if (part !== first.at(-1)) return;
			queueMicrotask(() => {
				if (document.activeElement !== part || first.some(({ value, dataset }) => value.length < (dataset.type === "year" ? 4 : 2))) return;
				const [next] = parts(1);
				next?.focus({ preventScroll: true });
				come = next ?? null;
			});
		};
		const back = (event) => {
			const part = event.target;
			if (event.key !== "Backspace" || event.altKey || event.ctrlKey || event.metaKey || part !== parts(1)[0] || part.value) return;
			event.preventDefault();
			parts(0).at(-1)?.focus({ preventScroll: true });
		};
		el.addEventListener("beforeinput", before, how);
		el.addEventListener("focusout", () => come = written = null, how);
		el.addEventListener("keydown", back, how);
		el.addEventListener("beforeinput", after, { signal: life.signal });
		el.addEventListener("input", after, { signal: life.signal });
		el.addEventListener("compositionend", after, { signal: life.signal });
		return () => life.abort();
	}, [root]);
}
function GlassDateRangePicker({ value: given, defaultValue, onValueChange, presets, min, max, minDays, maxDays, allowUnavailable, nights = false, months = 2, size = "md", disabled, readOnly, required, name, startName, endName, form, chooseLabel = "Choose the dates", startLabel = "First day", endLabel = "Last day", clearLabel = "Clear", surface, tempo, marks, weekNumbers, weekLabel, previousLabel, nextLabel, locale: ownLocale, unavailable, today, open: givenOpen, defaultOpen = false, onOpenChange, className = "", "aria-label": label, "aria-labelledby": labelledBy, onKeyDown, ...options }) {
	const id = (0, import_react.useId)();
	const root = (0, import_react.useRef)(null);
	const locale = usePageLocale(ownLocale);
	const popup = useGlassPopup({
		surface,
		tempo
	});
	const around = useFieldControl();
	const narrow = useMedia("(max-width: 639px)");
	const phone = useMedia("(max-width: 639px) and (pointer: coarse)");
	const shows = narrow ? 1 : months;
	const [picker] = (0, import_react.useState)(createDatePickerController);
	const [fields] = (0, import_react.useState)(() => [createDateInputController(), createDateInputController()]);
	const [value, setValue] = useValue(given, defaultValue ?? null, onValueChange);
	const [asked, setOpen] = useValue(givenOpen, defaultOpen, onOpenChange);
	const open = useOpenAlong(asked, () => turnOpen(false));
	const [typed, setTyped] = (0, import_react.useState)(NONE);
	const [choosing, setChoosing] = (0, import_react.useState)(null);
	const ends = choosing ? [choosing[0], choosing[1] === choosing[0] ? null : choosing[1]] : value ?? typed;
	const latest = (0, import_react.useRef)(ends);
	latest.current = ends;
	const refused = !value && typed[0] && typed[1];
	const change = (next) => {
		setTyped(NONE);
		if (String(next) !== String(value)) setValue(next);
	};
	const type = (end, next) => {
		const both = [...latest.current];
		both[end] = next;
		latest.current = both;
		if (String(both) === String(value)) return;
		if (both[0] && both[1] && both[0] <= both[1] && picker.setValue([both[0], both[1]])) return;
		if (value) setValue(null);
		setTyped(both);
	};
	useReset(root, () => {
		fields.forEach((field, end) => ends[end] || field.clear());
		if (given !== void 0 && defaultValue === void 0) setTyped(NONE);
		else change(defaultValue ?? null);
	});
	const turnOpen = (next) => {
		if (!next && choosing) picker.setValue(value);
		setOpen(next);
	};
	useTypedOn(root);
	(0, import_react.useEffect)(() => {
		const begun = typed[0] ?? typed[1];
		if (!open || value || !begun) return;
		picker.setMonth(monthToOpen(begun, shows, min, max));
		picker.focus(begun);
	}, [open]);
	const input = (end) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateInput, {
		controller: fields[end],
		value: ends[end],
		onValueChange: (next, details) => {
			type(end, next && details.reason === "input-change" ? inFullYear(next, end === 1 && ends[0] || min, max) : next);
			tellOf(root, details);
		},
		min: end === 1 && ends[0] || min,
		max,
		unavailable: end === 1 && refused ? [...[unavailable ?? []].flat(), refused] : unavailable,
		locale,
		disabled,
		readOnly,
		required: required || !value && !!(typed[0] || typed[1]) || void 0,
		name: "",
		form,
		id: `${id}-${end}`,
		"data-date-end": end,
		"aria-labelledby": `${id}-${end}-name`,
		onClick: toNearest,
		className: `${end === 0 ? "" : "flex-auto"} ${SEGMENTS}`,
		children: ({ segments }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateSegments, {
			segments,
			locale,
			min: end === 1 && ends[0] || min,
			max
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 273,
			columnNumber: 26
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 249,
		columnNumber: 5
	}, this);
	const shown = choosing ?? value;
	const count = shown ? daysBetween(...shown) : 0;
	const now = today ?? todayDate(options.timeZone);
	const inside = (0, import_react.useMemo)(() => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendarMonths, {
		value,
		mode: "range",
		months: shows,
		control: picker,
		min,
		max,
		disabled,
		locale,
		marks,
		weekNumbers,
		weekLabel,
		previousLabel,
		nextLabel,
		onChoosing: setChoosing
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 282,
		columnNumber: 7
	}, this), [
		value,
		shows,
		picker,
		min,
		max,
		disabled,
		locale,
		marks,
		weekNumbers,
		weekLabel,
		previousLabel,
		nextLabel
	]);
	const parts = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		presets && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...turn(0),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePresets, { presets: presets.map((preset) => ({
				label: preset.label,
				value: typeof preset.value === "function" ? preset.value(now) : preset.value
			})) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 305,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 304,
			columnNumber: 9
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...turn(presets ? 1 : 0),
			children: inside
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 308,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			...turn(presets ? 2 : 1),
			className: "flex items-center justify-between gap-2 pt-2 text-sm font-medium",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-live": "polite",
				className: "ps-2 tabular-nums",
				children: [shown && formatDateRange(shown[0], shown[1], locale, {
					month: "short",
					day: "numeric"
				}), shown && nights && (count > 0 || !choosing) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `font-normal opacity-70`,
					children: [" · ", (nights === true ? nightsOf : nights)(count)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 313,
					columnNumber: 59
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 310,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerClear, {
				"data-glass-pick": "",
				className: `${FOOT} flex-none!`,
				onClick: () => {
					if (value) return;
					setChoosing(null);
					fields.forEach((field) => field.clear());
				},
				children: clearLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 315,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 309,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 302,
		columnNumber: 5
	}, this);
	const names = {
		"aria-label": label,
		"aria-labelledby": labelledBy
	};
	const width = upTo(className, "w-80");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePicker, {
		...options,
		ref: root,
		mode: "range",
		controller: picker,
		value,
		onValueChange: (next, details) => {
			change(next);
			tellOf(root, details);
		},
		open,
		onOpenChange: turnOpen,
		min,
		max,
		minDays,
		maxDays,
		allowUnavailable,
		unavailable,
		months: shows,
		defaultMonth: monthToOpen(value?.[0] ?? now, shows, min, max),
		disabled,
		readOnly,
		name,
		startName,
		endName,
		form,
		locale,
		weekdayFormat: weekdaysOf(locale),
		today,
		fixedWeeks: true,
		className: `${width} ${className}`,
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || !event.altKey || event.key !== "ArrowDown" || open || disabled || readOnly) return;
			event.preventDefault();
			turnOpen(true);
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupContext.Provider, {
			value: popup,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				size,
				surface,
				"data-date-field": id,
				className: "w-full",
				role: "group",
				...around ? around.props(names) : names,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						id: `${id}-0-name`,
						className: "hidden",
						children: startLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 375,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						id: `${id}-1-name`,
						className: "hidden",
						children: endLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 378,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-input-group-lines": "",
						className: "@container min-w-0 flex-1 [contain-intrinsic-inline-size:16rem]",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `-ms-0.5 flex items-center gap-x-2 @max-[14.75rem]:ms-0 @max-[14.75rem]:[--glass-date-gap:0px] ${LINES[size]}`,
							children: [
								input(0),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
									name: "arrow-right",
									className: "opacity-60 @max-[14.75rem]:hidden"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 385,
									columnNumber: 15
								}, this),
								input(1)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 383,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 382,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerTrigger, {
						"aria-label": value ? `${chooseLabel}, ${formatDateRange(value[0], value[1], locale)}` : chooseLabel,
						disabled: disabled || readOnly,
						render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, { className: "px-0" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 389,
							columnNumber: 170
						}, this),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "calendar" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 390,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 389,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 374,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 373,
			columnNumber: 7
		}, this), phone ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheet, {
			open,
			onOpenChange: turnOpen,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetContent, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTitle, {
				className: "text-center",
				children: chooseLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 397,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto w-min",
				children: parts
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 398,
				columnNumber: 13
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 396,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 395,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DatePickerContent, {
			...PANE,
			anchor: `[data-date-field="${id}"]`,
			"aria-label": chooseLabel,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 403,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-list": "",
					className: INSIDE,
					children: parts
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 404,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 407,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 402,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 334,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassDateRangePicker as t };
