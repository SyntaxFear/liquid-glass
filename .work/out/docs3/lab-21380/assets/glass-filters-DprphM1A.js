import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { c as matchRanges } from "./typeahead-Beddo79X.js";
import { D as OPENED_ROOM, Et as softButton, Vt as useValue, W as SURFACE_INK, bt as ownWidth, g as Glyph, o as FIELD_BOX, s as FIELD_TEXT, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassListbox } from "./glass-listbox-DnQ1YnyE.js";
import { n as NumberInputControl, t as NumberInput } from "./number-input-B2jwWZhi.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as GlassPopupSurface, l as useGlassPopup, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassMenuItem, c as GlassMenuRadioItem, m as GlassMenuTrigger, r as GlassMenuContent, s as GlassMenuRadioGroup, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { t as useRoving } from "./glass-roving-DuuCRqXK.js";
import { r as useComings, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { a as usePageLocale, u as formatDate, w as isISODate } from "./glass-dates-CewpiWqR.js";
import { a as PopoverTitle, o as PopoverTrigger, r as PopoverContent, t as Popover } from "./popover-Do2Qpl-V.js";
import { t as GlassCalendar } from "./glass-calendar-TVFrLGlN.js";
import { n as GlassContextMenuContent } from "./glass-context-menu-BympPkjT.js";
//#region src/components/liquid-glass/glass-filters.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-filters.tsx";
var LABELS = {
	add: "Filter",
	filters: "Filters",
	clear: "Clear all",
	remove: "Remove",
	and: "and",
	or: "or",
	all: "every condition must be met",
	any: "one condition is enough",
	yes: "Yes",
	no: "No",
	value: "Value",
	from: "From",
	to: "To",
	search: "Search",
	none: "Nothing found",
	operators: {
		contains: "contains",
		"not-contains": "does not contain",
		"starts-with": "starts with",
		is: "is",
		"is-not": "is not",
		over: "is over",
		under: "is under",
		before: "is before",
		after: "is after",
		between: "is between",
		empty: "is empty",
		"not-empty": "is not empty"
	},
	results: (count, total) => total !== void 0 ? `${count} of ${total}` : count === 1 ? "1 result" : `${count} results`
};
var OPERATORS = {
	text: [
		"contains",
		"not-contains",
		"is",
		"is-not",
		"starts-with",
		"empty",
		"not-empty"
	],
	number: [
		"is",
		"is-not",
		"over",
		"under",
		"between",
		"empty",
		"not-empty"
	],
	options: [
		"is",
		"is-not",
		"empty",
		"not-empty"
	],
	date: [
		"is",
		"before",
		"after",
		"between",
		"empty",
		"not-empty"
	],
	boolean: ["is"]
};
var operatorsOf = (field) => field.operators ?? OPERATORS[field.type ?? "text"];
/** These are whole without a value. */
var isBare = (operator) => operator === "empty" || operator === "not-empty";
var isNothing = (value) => value === null || value === void 0 || value === "" || Array.isArray(value) && !value.length || Number.isNaN(value instanceof Date ? value.getTime() : value);
/** Whether it says enough to be used. */
function isWhole({ operator, value }) {
	if (isBare(operator)) return true;
	if (operator === "between") return Array.isArray(value) && value.length === 2 && !value.some(isNothing);
	return !isNothing(typeof value === "string" ? value.trim() : value);
}
/** The value an operator starts with, from the one another had: what can be kept is kept. */
function valueFor(next, { operator, value }) {
	if (isBare(next)) return null;
	if (next === "between") return Array.isArray(value) ? value : [value, null];
	return operator === "between" && Array.isArray(value) ? value[0] ?? value[1] ?? null : value;
}
/** A day as text: a `Date` by UTC, as GlassDataTable shows it, and a text with a time without it. */
var dayOf = (value) => (value instanceof Date ? value.toISOString() : String(value)).slice(0, 10);
function passes(row, field, { operator, value }) {
	if (operator === "is-not") return !passes(row, field, {
		field: field.id,
		operator: "is",
		value
	});
	if (operator === "not-contains") return !passes(row, field, {
		field: field.id,
		operator: "contains",
		value
	});
	const has = field.accessor ? field.accessor(row) : row[field.id];
	if (operator === "empty") return isNothing(has);
	if (operator === "not-empty") return !isNothing(has);
	if (field.type === "boolean") return !!has === value;
	if (isNothing(has)) return false;
	if (field.type === "options") {
		const wanted = [value].flat();
		return [has].flat().some((one) => wanted.includes(String(one)));
	}
	if (field.type === "number" || field.type === "date") {
		const read = (one) => field.type === "number" ? Number(one) : Date.parse(dayOf(one));
		const it = read(has);
		const [from, to] = [value].flat().map(read).sort((a, b) => a - b);
		if (operator === "between") return it >= from && it <= to;
		return operator === "over" || operator === "after" ? it > from : operator === "under" || operator === "before" ? it < from : it === from;
	}
	const text = String(has).trim();
	const [found] = matchRanges(text, String(value), operator === "contains" ? "contains" : "startsWith");
	return !!found && (operator !== "is" || found.end === text.length);
}
/** The rows that pass, in their order. A condition that is not whole, or on a field that is not there, lets every row through; with none, you get `rows` itself back. */
function applyFilters(rows, value, fields, match = "all") {
	const tests = value.flatMap((filter) => {
		const field = fields.find(({ id }) => id === filter.field);
		return field && isWhole(filter) ? [(row) => passes(row, field, filter)] : [];
	});
	if (!tests.length) return rows;
	return rows.filter((row) => match === "all" ? tests.every((test) => test(row)) : tests.some((test) => test(row)));
}
/** A day of a value, or null for what is none: it may come out of an address somebody wrote. */
var dayIn = (value) => typeof value === "string" && isISODate(dayOf(value)) ? dayOf(value) : null;
/** The value as it stands in the chip. */
function wordsOf(field, value, locale, labels) {
	if (field.type === "boolean" && typeof value === "boolean") return value ? labels.yes : labels.no;
	if (field.type === "options") {
		const names = [value].flat().flatMap((one) => isNothing(one) ? [] : [field.options.find((option) => option.value === one)?.label ?? String(one)]);
		return names.length > 2 ? `${names[0]} +${names.length - 1}` : names.join(", ") || "…";
	}
	const write = (one) => {
		const day = field.type === "date" ? dayIn(one) : null;
		if (day) return formatDate(day, locale, {
			day: "numeric",
			month: "short",
			year: "numeric"
		});
		return isNothing(one) ? "…" : field.type === "number" && !Number.isNaN(Number(one)) ? new Intl.NumberFormat(locale, field.format).format(Number(one)) : String(one);
	};
	return Array.isArray(value) ? value.map(write).join(" – ") : write(value);
}
/** A field in the pane. (Its element is a `label`: a press beside the input, on the icon too, leads into it.) */
var FIELD = `${FIELD_BOX} cursor-text`;
/** Past this many options there is a search field over them. */
var MANY = 8;
/** GlassListbox without its panel: the pane is its ground, 12 px round the rows. */
var LIST = "-m-1.5 w-auto max-h-66 rounded-none border-0! bg-transparent! text-current! before:hidden";
function Options({ field, value, onValue, labels }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const pane = (0, import_react.useRef)(null);
	const chosen = [value].flat().filter((one) => typeof one === "string");
	const found = query.trim() ? field.options.filter(({ label }) => matchRanges(label, query, "contains").length) : field.options;
	const keys = (event) => {
		if (isComposing(event) || event.key !== "Enter" && event.key !== "ArrowDown") return;
		event.preventDefault();
		if (event.key === "ArrowDown") return pane.current?.querySelector("[role=option]")?.focus();
		const first = query.trim() ? found.find((option) => !option.disabled)?.value : void 0;
		if (first) onValue(chosen.includes(first) ? chosen.filter((one) => one !== first) : [...chosen, first]);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: pane,
		className: "flex flex-col gap-2",
		children: [field.options.length > MANY && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
			className: `${FIELD} ps-3.5`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "search",
				className: "opacity-60"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 325,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
				type: "text",
				"aria-label": labels.search,
				placeholder: labels.search,
				value: query,
				onChange: (event) => setQuery(event.target.value),
				onKeyDown: keys,
				autoComplete: "off",
				autoCorrect: "off",
				autoCapitalize: "off",
				spellCheck: false,
				enterKeyHint: "done",
				className: "min-w-0 flex-1 bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-sm autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 326,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 324,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
			multiple: true,
			activation: "manual",
			"aria-label": field.label,
			options: found,
			value: chosen,
			onValueChange: onValue,
			empty: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				kind: "search",
				title: labels.none,
				className: "m-auto"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 329,
				columnNumber: 137
			}, this),
			marks: "check",
			className: LIST
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 329,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 322,
		columnNumber: 5
	}, this);
}
/** What a field is compared with, by its type. */
function Editor({ field, operator, locale, ...props }) {
	const { value, onValue, onDone, labels } = props;
	const between = operator === "between";
	if (field.type === "options") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Options, {
		field,
		...props
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 338,
		columnNumber: 40
	}, this);
	if (field.type === "boolean") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
		activation: "manual",
		"aria-label": field.label,
		options: [{
			value: "yes",
			label: labels.yes
		}, {
			value: "no",
			label: labels.no
		}],
		value: typeof value === "boolean" ? value ? "yes" : "no" : null,
		onValueChange: (next) => {
			if (!next) return;
			onValue(next === "yes");
			onDone();
		},
		marks: "check",
		className: LIST
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 341,
		columnNumber: 7
	}, this);
	if (field.type === "date") {
		const shared = {
			variant: "plain",
			locale,
			min: field.min,
			max: field.max,
			"aria-label": field.label
		};
		const take = (next) => {
			if (isNothing(next)) return;
			onValue(next);
			onDone();
		};
		const [from, to] = [value].flat().map(dayIn);
		if (!between) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendar, {
			...shared,
			value: from ?? null,
			onValueChange: take
		}, "day", false, {
			fileName: _jsxFileName,
			lineNumber: 367,
			columnNumber: 26
		}, this);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendar, {
			...shared,
			mode: "range",
			value: from && to ? [from, to] : null,
			defaultMonth: from ?? void 0,
			onValueChange: take
		}, "range", false, {
			fileName: _jsxFileName,
			lineNumber: 369,
			columnNumber: 12
		}, this);
	}
	if (field.type === "number") {
		const ends = Array.isArray(value) ? value : [value];
		const input = (i, label) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NumberInput, {
			value: ends[i] ?? null,
			onValueChange: (next) => onValue(!between ? next : i ? [ends[0] ?? null, next] : [next, ends[1] ?? null]),
			step: field.step,
			format: field.format,
			locale,
			className: "min-w-0 flex-1",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
				className: FIELD,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(NumberInputControl, {
					"aria-label": `${field.label}, ${label}`,
					placeholder: label,
					onFocus: (event) => event.currentTarget.select(),
					enterKeyHint: "done",
					autoComplete: "off",
					className: `${FIELD_TEXT} tabular-nums`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 384,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 383,
				columnNumber: 9
			}, this)
		}, i, false, {
			fileName: _jsxFileName,
			lineNumber: 374,
			columnNumber: 7
		}, this);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex gap-2",
			children: between ? [input(0, labels.from), input(1, labels.to)] : input(0, labels.value)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 388,
			columnNumber: 12
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
		className: FIELD,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
			type: "text",
			"aria-label": `${field.label}, ${labels.value}`,
			placeholder: labels.value,
			value: typeof value === "string" ? value : "",
			onChange: (event) => onValue(event.target.value),
			onFocus: (event) => event.target.select(),
			enterKeyHint: "done",
			autoComplete: "off",
			className: FIELD_TEXT
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 392,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 391,
		columnNumber: 5
	}, this);
}
/** The ways to compare, in a menu that grows out of the word that names the one there is. */
function OperatorMenu({ field, operator, labels, onOperator, finalFocus }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassContextMenuContent, {
		"aria-label": field.label,
		finalFocus,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
			value: operator,
			onValueChange: (next) => onOperator(next),
			children: operatorsOf(field).map((one) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
				value: one,
				closeOnSelect: true,
				children: labels.operators[one]
			}, one, false, {
				fileName: _jsxFileName,
				lineNumber: 403,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 401,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 400,
		columnNumber: 5
	}, this);
}
/** One height for the row: the button, the chips (`lg` is a chip a little larger than Chip's own), and the words. */
var SIZE = {
	sm: {
		chip: "md",
		box: "",
		part: "h-6!",
		add: "h-7! gap-1! ps-2.5! pe-3! text-[13px]! [&_svg]:size-3.5!",
		soft: "sm",
		word: "h-7 text-[13px]"
	},
	md: {
		chip: "lg",
		box: "",
		part: "h-6!",
		add: "h-8! gap-1.5! ps-3! pe-3.5! text-sm! [&_svg]:size-3.5!",
		soft: "md",
		word: "h-8 text-[13px]"
	},
	lg: {
		chip: "lg",
		box: "h-10! text-[15px]!",
		part: "h-7!",
		add: "h-10! gap-1.5! ps-3.5! pe-4.5!",
		soft: "lg",
		word: "h-10 text-sm"
	}
};
/** A part of a chip that is pressed to change it, in the chip's own type: its fill, under the pointer and while what it opened is there, reaches 6 px past its word, over the space beside it. (Its ring is inside, or the chip would cut it. The chip dims both when it is off.) */
var PART = "-ms-1 px-1.5! text-[length:inherit]! enabled:hover:bg-current/10 data-[open]:bg-current/10 focus-visible:-outline-offset-2!";
/**
* Where a chip has less room than its words, each ends in dots, the way of comparing first, then the value, the name last;
* and each keeps room for a letter or two before them, or a browser cuts the letter and shows no dots. What is that short stays whole.
* (The shares are that far apart because a word that gives way by a hundredth of a px has its dots, too.)
*/
var CUT = {
	how: (words, last) => last ? "min-w-0 shrink!" : words.length > 3 ? "min-w-[min(3.25rem,32%)] shrink-[1e10]!" : "",
	what: (words) => words.length > 3 ? "min-w-10 shrink-[1e5]!" : ""
};
function Condition({ field, filter, draft, was, open, onOpen, onFilter, onRemove, onBack, add, size, disabled, locale, labels }) {
	const popup = useGlassPopup({ opening: "grow" });
	const how = (0, import_react.useRef)(null);
	const what = (0, import_react.useRef)(null);
	const pane = (0, import_react.useRef)(null);
	/** The first field that has nothing in it yet, or the first. */
	const input = () => {
		const all = [...pane.current?.querySelectorAll("[data-glass-filter-value] :is(input,[tabindex=\"0\"])") ?? []];
		return all.find((one) => one instanceof HTMLInputElement && !one.value) ?? all[0];
	};
	const s = SIZE[size];
	const { operator, value } = filter;
	const several = operatorsOf(field).length > 1;
	const [compares, says] = [labels.operators[operator], isBare(operator) ? "" : wordsOf(field, value, locale, labels)];
	const change = (next) => {
		const now = {
			...filter,
			operator: next,
			value: valueFor(next, filter)
		};
		onFilter(now);
		if (isBare(next)) onOpen(false);
		else if (!isWhole(now)) onOpen(true);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		open,
		onOpenChange: onOpen,
		onOpenChangeComplete: (isOpen) => {
			if (isOpen || !draft) return;
			if (was) onBack();
			else onRemove();
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			size: s.chip,
			icon: field.icon,
			onRemove,
			removeLabel: labels.remove,
			disabled,
			className: `min-w-0 shrink! ${s.box}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex min-w-0 items-center gap-[7px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-7 truncate",
						children: field.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 488,
						columnNumber: 13
					}, this),
					several ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							ref: how,
							size: "sm",
							variant: "bare",
							disabled,
							className: `font-normal! data-[open]:opacity-100 disabled:opacity-70! block! truncate ${isBare(operator) ? "" : "-me-1.5"} ${CUT.how(compares, isBare(operator))} ${s.part} ${PART}`,
							children: compares
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 491,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 490,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `truncate font-normal opacity-70 ${CUT.how(compares, isBare(operator))}`,
						children: compares
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 496,
						columnNumber: 15
					}, this),
					!isBare(operator) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
						ref: what,
						"data-glass-pick": "",
						disabled,
						className: `${softButton("sm", "bare")} ${CUT.what(says)} opacity-100! ${s.part} ${PART}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "max-w-48 truncate",
							children: says
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 500,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 499,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 487,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 486,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OperatorMenu, {
			field,
			operator,
			labels,
			onOperator: change
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 505,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 485,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			ref: pane,
			"data-glass-popup": "",
			"data-glass-skip": "",
			align: "start",
			sideOffset: 8,
			collisionPadding: 8,
			initialFocus: input,
			finalFocus: () => (draft && !was ? add : what.current && !(was && isBare(was.operator)) ? what : how).current,
			className: `group/glass flex ${OPENED_ROOM} flex-col ${SURFACE_INK} ${field.type === "date" ? "" : "w-72 max-w-[calc(100vw-1rem)]"} ${field.type === "options" || field.type === "boolean" ? "rounded-[26px]" : "rounded-[32px]"}`,
			onKeyDown: (event) => {
				if (event.key !== "Enter" || event.defaultPrevented || isComposing(event) || !(event.target instanceof HTMLInputElement)) return;
				event.preventDefault();
				onOpen(false);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupSurface, { popup }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 524,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "pointer-events-none absolute -top-6 -left-6 size-12 [translate:var(--transform-origin)]",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
						popup,
						bare: true
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 527,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 526,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-list": "",
					className: `flex min-h-0 flex-col gap-2 overflow-y-auto overscroll-contain rounded-[inherit] p-3 ${NO_BARS}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex h-8 shrink-0 items-center gap-2 ps-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTitle, {
							className: "truncate text-base font-semibold tracking-tight",
							children: field.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 531,
							columnNumber: 13
						}, this), several ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
								className: "gap-1! pe-2.5!",
								children: [labels.operators[operator], /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
									name: "chevron-down",
									className: "size-4! opacity-60"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 537,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 535,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 534,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OperatorMenu, {
							field,
							operator,
							labels,
							onOperator: change,
							finalFocus: input
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 540,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 533,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-[13px] opacity-70",
							children: labels.operators[operator]
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 543,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 530,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-glass-filter-value": "",
						className: "min-h-0",
						children: !isBare(operator) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Editor, {
							field,
							operator,
							value,
							onValue: (next) => onFilter({
								...filter,
								value: next
							}),
							onDone: () => onOpen(false),
							locale,
							labels
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 547,
							columnNumber: 35
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 546,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 529,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 550,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 507,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 476,
		columnNumber: 5
	}, this);
}
var NONE = [];
/** What was written stays this long (ms) after its pane has shut, for a `value` of yours that comes later. */
var LATE = 500;
/** What the arrow keys go along: the row's own controls, not those of a pane that is open. */
var STOPS = ":is([data-glass-filter],[data-glass-chip] button):enabled:not([inert] *)";
/**
* A key for each condition, which it keeps while others come and go and while its own value is
* written; also where you read them from the address of the page, new objects every time.
*/
function useKeys(list) {
	const last = (0, import_react.useRef)([]);
	const count = (0, import_react.useRef)(0);
	const left = [...last.current];
	const take = (field, said) => {
		const i = left.findIndex((one) => one.field === field && (said === void 0 || one.said === said));
		return i < 0 ? void 0 : left.splice(i, 1)[0].key;
	};
	const said = list.map((filter) => JSON.stringify(filter));
	const same = list.map(({ field }, i) => take(field, said[i]));
	const keys = list.map(({ field }, i) => ({
		said: said[i],
		field,
		key: same[i] ?? take(field) ?? ++count.current
	}));
	(0, import_react.useLayoutEffect)(() => {
		last.current = keys;
	});
	return keys.map(({ key }) => key);
}
function GlassFilters({ fields, value: given, defaultValue = NONE, onValueChange, match: givenMatch, defaultMatch = "all", onMatchChange, results, total, size = "md", disabled = false, labels: own, locale: ownLocale, className = "", ...rest }) {
	const [held, setHeld] = useValue(given, defaultValue, onValueChange);
	const [ahead, setAhead] = (0, import_react.useState)(null);
	if (ahead) {
		const now = JSON.stringify(held);
		if (now === JSON.stringify(ahead.list) || !ahead.told.includes(now)) setAhead(null);
	}
	const value = ahead?.list ?? held;
	const [match, setMatch] = useValue(givenMatch, defaultMatch, onMatchChange);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const standing = (0, import_react.useRef)(draft);
	standing.current = draft;
	/** The key of the one whose pane is open: its place changes when one before it goes. */
	const [open, setOpen] = (0, import_react.useState)(null);
	const locale = usePageLocale(ownLocale);
	const row = (0, import_react.useRef)(null);
	const add = (0, import_react.useRef)(null);
	useRoving(row, STOPS);
	useComings(row, {
		folds: true,
		ends: true
	});
	const labels = {
		...LABELS,
		...own,
		operators: {
			...LABELS.operators,
			...own?.operators
		}
	};
	const s = SIZE[size];
	const plain = fields;
	const list = draft ? [
		...value.slice(0, draft.at),
		draft.filter,
		...value.slice(draft.at)
	] : value;
	const keys = useKeys(list);
	const opened = open !== null && keys.includes(open);
	const setValue = (next) => {
		if (opened || ahead) setAhead({
			list: next,
			told: [...ahead?.told ?? [JSON.stringify(held)], JSON.stringify(next)]
		});
		setHeld(next);
	};
	(0, import_react.useEffect)(() => {
		if (!ahead || opened) return;
		const late = setTimeout(() => setAhead(null), LATE);
		return () => clearTimeout(late);
	}, [ahead, opened]);
	/** The one at `i`, changed, or taken away. */
	const change = (i, filter) => {
		const others = list.filter((one, at) => at !== i && one !== draft?.filter);
		const whole = filter && isWhole(filter);
		const at = draft && draft.at < i ? i - 1 : i;
		const was = draft?.at === i ? draft.was : filter && filter.operator !== list[i].operator ? list[i] : void 0;
		if (filter && !whole) setDraft({
			at,
			filter,
			was
		});
		else if (draft?.at === i) setDraft(null);
		else if (draft && !filter && i < draft.at) setDraft({
			...draft,
			at: draft.at - 1
		});
		if (whole || draft?.at !== i) setValue(whole ? [
			...others.slice(0, at),
			filter,
			...others.slice(at)
		] : others);
	};
	const start = (field) => {
		const [operator] = operatorsOf(field);
		const filter = {
			field: field.id,
			operator,
			value: null
		};
		if (isWhole(filter)) return setValue([...value, filter]);
		setDraft({
			at: value.length,
			filter,
			fresh: true
		});
	};
	(0, import_react.useEffect)(() => {
		if (draft?.fresh) setOpen(keys[draft.at]);
	}, [draft]);
	(0, import_react.useEffect)(() => {
		if (disabled) setOpen(null);
	}, [disabled]);
	const known = list.flatMap((filter, i) => {
		const field = plain.find(({ id }) => id === filter.field);
		return field ? [{
			field,
			filter,
			i
		}] : [];
	});
	const word = match === "all" ? labels.and : labels.or;
	const width = ownWidth(className) ? "" : "w-full";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex min-w-0 items-start gap-3 ${width} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: row,
			role: "toolbar",
			"aria-label": labels.filters,
			className: `relative flex min-w-0 flex-1 flex-wrap gap-2 ${size === "sm" ? "pointer-coarse:gap-y-4" : "pointer-coarse:gap-y-3"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "inline-flex",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
						ref: add,
						"data-glass-filter": "",
						disabled,
						className: `${s.add} pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 683,
							columnNumber: 15
						}, this), labels.add]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 682,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, { children: plain.map((field) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
						onSelect: () => start(field),
						children: [field.icon, field.label]
					}, field.id, true, {
						fileName: _jsxFileName,
						lineNumber: 688,
						columnNumber: 17
					}, this)) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 686,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 681,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 680,
					columnNumber: 9
				}, this),
				known.map(({ field, filter, i }, n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative inline-flex max-w-full min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						size: s.soft,
						variant: "bare",
						"data-glass-filter": n ? "" : void 0,
						inert: !n,
						disabled,
						"aria-label": `${word}, ${match === "all" ? labels.all : labels.any}`,
						onClick: () => setMatch(match === "all" ? "any" : "all"),
						className: `px-2! font-normal! ${INK} ${n ? "-mx-1" : "absolute! end-full me-1 opacity-0! motion-reduce:transition-none!"}`,
						children: word
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 699,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Condition, {
						field,
						filter,
						draft: draft?.at === i,
						was: draft?.at === i ? draft.was : void 0,
						open: open === keys[i],
						onOpen: (next) => setOpen((was) => next ? keys[i] : was === keys[i] ? null : was),
						onFilter: (next) => change(i, next),
						onRemove: () => change(i, null),
						onBack: () => standing.current?.was && change(i, standing.current.was),
						add,
						size,
						disabled,
						locale,
						labels
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 711,
						columnNumber: 13
					}, this)]
				}, keys[i], true, {
					fileName: _jsxFileName,
					lineNumber: 697,
					columnNumber: 11
				}, this)),
				list.length > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: s.soft,
					variant: "bare",
					"data-glass-filter": "",
					disabled,
					onClick: () => {
						setDraft(null);
						setValue(NONE);
					},
					className: `px-2.5! text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
					children: labels.clear
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 731,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 679,
			columnNumber: 7
		}, this), results !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			role: "status",
			className: `flex shrink-0 items-center tabular-nums ${s.word} text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
			children: labels.results(results, total)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 747,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 677,
		columnNumber: 5
	}, this);
}
//#endregion
export { applyFilters as n, GlassFilters as t };
