import { n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { U as createController, _ as renderElement, f as usePart, m as require_jsx_runtime, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { S as watchFieldsets, T as keepsValueOnReset, a as bindValueInput, i as bindSegmentSubmit, p as isDisabled, r as bindInternals, u as formInternals, v as setComponentValidity, x as valueMissingMessage } from "./form-BsPiX7lj.js";
import { n as createChange } from "./input-source-DasRPhVJ.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { n as localeOf, t as bindPageLocale } from "./locale-yyy-qnH_.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { T as isoDate, f as monthNames, l as dateFormatter, m as weekdayNames, x as daysInMonth, y as dateParts } from "./glass-dates-CewpiWqR.js";
import { a as matchesDate } from "./calendar-model-DCsxS0du.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/date/parse.js
var directionMarks = /[‎‏؜]/g;
var fieldLetters = {
	year: "Y",
	month: "M",
	day: "D"
};
var numericDate = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit"
};
var patterns = /* @__PURE__ */ new Map();
function datePattern$1(locale) {
	const key = locale ?? "";
	let pattern = patterns.get(key);
	if (!pattern) patterns.set(key, pattern = readPattern(locale));
	return pattern;
}
function readPattern(locale) {
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const parts = dateFormatter(locale, numericDate).formatToParts(Date.UTC(year, 11, 31));
	const names = fieldNames$1(locale);
	const fields = [];
	let separator = "";
	let placeholder = "";
	for (const part of parts) {
		const value = part.value.replace(directionMarks, "");
		if (part.type === "year" || part.type === "month" || part.type === "day") {
			fields.push(part.type);
			placeholder += names[part.type].repeat(part.type === "year" ? 4 : 2);
		} else {
			if (fields.length === 1 && !separator) separator = value;
			placeholder += value;
		}
	}
	const example = parts.map((part) => part.value.replace(directionMarks, "")).join("");
	return {
		fields,
		separator,
		placeholder,
		example
	};
}
function fieldNames$1(locale) {
	try {
		const names = new Intl.DisplayNames(locale, { type: "dateTimeField" });
		const letter = (field) => {
			const first = names.of(field)?.[0]?.toLocaleUpperCase(locale);
			return first && first !== first.toLocaleLowerCase(locale) ? first : fieldLetters[field];
		};
		return {
			year: letter("year"),
			month: letter("month"),
			day: letter("day")
		};
	} catch {
		return fieldLetters;
	}
}
function parseDate(text, locale, options = {}) {
	const normalized = toLatinDigits(text.replace(directionMarks, "").trim(), locale);
	if (!normalized) return;
	const { fields, separator } = datePattern$1(locale);
	if (!(separator === "-" && fields[0] === "year" && fields[1] !== "month") && dateParts(normalized)) return normalized;
	const referenceYear = Number((options.referenceDate ?? "").slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear();
	let namedMonth;
	let words = normalized.toLocaleLowerCase(locale);
	for (const [name, month] of months(locale).spaced) {
		const at = wordIndex(words, name);
		if (at >= 0) {
			namedMonth = month;
			words = `${words.slice(0, at)} ${words.slice(at + name.length)}`;
			break;
		}
	}
	const numbers = [];
	for (const token of words.match(/\p{N}+|[\p{L}\p{M}]+/gu) ?? []) {
		if (/^\d+$/.test(token)) {
			numbers.push(token);
			continue;
		}
		const month = monthFromName(token, locale);
		if (month !== void 0 && namedMonth === void 0) namedMonth = month;
		else if (!isPatternWord(token, locale)) return;
	}
	const values = {};
	if (namedMonth !== void 0) {
		if (numbers.length > 2 || numbers.length === 0) return;
		const orders = numbers.length === 1 ? [["day"]] : [namedOrder(locale), fields];
		for (const order of orders) {
			const named = { month: String(namedMonth) };
			order.filter((field) => field !== "month").forEach((field, index) => named[field] = numbers[index]);
			const date = dateOf$1(named, locale, referenceYear);
			if (date) return date;
		}
		return;
	} else if (numbers.length === 1) {
		const digits = numbers[0];
		if (digits.length !== 8 && digits.length !== 6) return;
		const yearLength = digits.length - 4;
		let offset = 0;
		for (const field of fields) {
			const length = field === "year" ? yearLength : 2;
			values[field] = digits.slice(offset, offset += length);
		}
	} else if (numbers.length === 2 || numbers.length === 3) {
		const short = shortPattern(locale);
		const all = normalized.match(/\d(\D+)\d/)?.[1]?.trim() === short.separator && short.separator !== separator.trim() ? short.fields : fields;
		(numbers.length === 3 ? all : all.filter((field) => field !== "year")).forEach((field, index) => values[field] = numbers[index]);
	} else return;
	return dateOf$1(values, locale, referenceYear);
}
function dateOf$1(values, locale, referenceYear) {
	const offset = yearOffset(locale);
	const year = values.year === void 0 ? referenceYear : fullYear(values.year, referenceYear + offset) - offset;
	return isoDate(year, Number(values.month), Number(values.day));
}
var yearOffsets = /* @__PURE__ */ new Map();
function yearOffset(locale) {
	const key = locale ?? "";
	let offset = yearOffsets.get(key);
	if (offset === void 0) yearOffsets.set(key, offset = readYearOffset(locale));
	return offset;
}
function readYearOffset(locale) {
	const formatter = dateFormatter(locale, numericDate);
	const parts = formatter.formatToParts(Date.UTC(2026, 11, 31));
	const year = Number(toLatinDigits(parts.find((part) => part.type === "year")?.value ?? "", locale));
	if (!year || formatter.resolvedOptions().calendar === "japanese") return 0;
	return year - 2026;
}
function fullYear(text, referenceYear) {
	const year = Number(text);
	if (text.length > 2) return year;
	const century = Math.floor((referenceYear + 20) / 100) * 100;
	return century + year > referenceYear + 20 ? century - 100 + year : century + year;
}
var fieldOrders = /* @__PURE__ */ new Map();
function fieldOrdersOf(locale) {
	const key = locale ?? "";
	let orders = fieldOrders.get(key);
	if (!orders) {
		const fieldsOf = (options) => dateFormatter(locale, options).formatToParts(Date.UTC(2026, 9, 16)).filter((part) => [
			"year",
			"month",
			"day"
		].includes(part.type));
		const shortParts = dateFormatter(locale, { dateStyle: "short" }).formatToParts(Date.UTC(2026, 9, 16));
		const firstField = shortParts.findIndex((part) => [
			"year",
			"month",
			"day"
		].includes(part.type));
		orders = {
			named: fieldsOf({
				year: "numeric",
				month: "long",
				day: "numeric"
			}).map((part) => part.type),
			short: {
				...datePattern$1(locale),
				fields: fieldsOf({ dateStyle: "short" }).map((part) => part.type),
				separator: shortParts[firstField + 1]?.value.replace(directionMarks, "").trim() ?? ""
			}
		};
		fieldOrders.set(key, orders);
	}
	return orders;
}
var namedOrder = (locale) => fieldOrdersOf(locale).named;
var shortPattern = (locale) => fieldOrdersOf(locale).short;
function wordIndex(text, name) {
	for (let at = text.indexOf(name); at >= 0; at = text.indexOf(name, at + 1)) {
		const after = text[at + name.length] ?? "";
		if (!/[\p{L}\p{M}\p{N}]/u.test(after) && !/[\p{L}\p{M}]/u.test(text[at - 1] ?? "")) return at;
	}
	return -1;
}
var monthLookups = /* @__PURE__ */ new Map();
function months(locale) {
	const key = locale ?? "";
	let found = monthLookups.get(key);
	if (!found) {
		const lookup = monthLookup(locale);
		const spaced = [...lookup].filter(([name]) => /\p{L}/u.test(name) && /[^\p{L}\p{M}]/u.test(name)).sort(([a], [b]) => b.length - a.length);
		monthLookups.set(key, found = {
			lookup,
			spaced
		});
	}
	return found;
}
function monthFromName(word, locale) {
	const { lookup } = months(locale);
	const exact = lookup.get(word);
	if (exact !== void 0) return exact;
	for (let index = 1; index < word.length - 2; index++) {
		const month = lookup.get(word.slice(index));
		if (month !== void 0 && isPatternWord(word.slice(0, index), locale)) return month;
	}
	if (word.length < 3) return;
	let found;
	for (const [name, month] of lookup) if (name.startsWith(word)) {
		if (found !== void 0 && found !== month) return;
		found = month;
	}
	return found;
}
function monthLookup(locale) {
	const lookup = /* @__PURE__ */ new Map();
	const add = (name, month) => lookup.set(name.toLocaleLowerCase(locale).replace(/\.$/, ""), month);
	for (const width of ["long", "short"]) {
		monthNames(locale, width).forEach((name, index) => add(name, index + 1));
		const inDate = dateFormatter(locale, {
			day: "numeric",
			month: width
		});
		for (let index = 0; index < 12; index++) {
			const name = inDate.formatToParts(Date.UTC(2026, index, 16)).find((part) => part.type === "month");
			if (name) add(name.value, index + 1);
		}
	}
	return lookup;
}
var patternWords = /* @__PURE__ */ new Map();
function isPatternWord(word, locale) {
	const key = locale ?? "";
	let words = patternWords.get(key);
	if (!words) {
		words = /* @__PURE__ */ new Set();
		for (const options of [
			{ dateStyle: "short" },
			{ dateStyle: "medium" },
			{ dateStyle: "long" },
			{ dateStyle: "full" }
		]) for (const part of dateFormatter(locale, options).formatToParts(Date.UTC(2026, 9, 16))) if (part.type === "literal") for (const literal of part.value.toLocaleLowerCase(locale).match(/[\p{L}\p{M}]+/gu) ?? []) words.add(literal);
		for (const width of ["long", "short"]) for (const name of weekdayNames(locale, width)) words.add(name.toLocaleLowerCase(locale).replace(/\.$/, ""));
		patternWords.set(key, words);
	}
	return words.has(word);
}
var digitMaps = /* @__PURE__ */ new Map();
function toLatinDigits(text, locale) {
	const key = locale ?? "";
	let digits = digitMaps.get(key);
	if (!digits) {
		const native = new Intl.NumberFormat(locale, { useGrouping: false }).format(9876543210);
		digits = new Map([...native].map((digit, index) => [digit, String(9 - index)]));
		digitMaps.set(key, digits);
	}
	const latin = digits;
	return text.replace(/\p{Nd}/gu, (digit) => latin.get(digit) ?? digit.normalize("NFKC"));
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-input/date-input-model.js
var emptyFields = () => ({
	year: null,
	month: null,
	day: null,
	hour: null,
	minute: null,
	second: null,
	dayPeriod: null
});
var pad = (value, length) => String(value).padStart(length, "0");
var bidiMarks = /[‎‏؜]/g;
function typesOf({ kind, granularity, hourCycle }) {
	const unit = kind === "time" && granularity === "day" ? "minute" : granularity;
	const types = kind === "date" ? [
		"year",
		"month",
		"day"
	] : [];
	if (unit === "day") return types;
	types.push("hour");
	if (unit !== "hour") types.push("minute");
	if (unit === "second") types.push("second");
	if (hourCycle === 12) types.push("dayPeriod");
	return types;
}
var hourCycles = /* @__PURE__ */ new Map();
function hourCycleOf(locale) {
	let cycle = hourCycles.get(locale);
	if (!cycle) {
		const { hourCycle } = new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions();
		cycle = hourCycle === "h11" || hourCycle === "h12" ? 12 : 24;
		hourCycles.set(locale, cycle);
	}
	return cycle;
}
var layouts = /* @__PURE__ */ new Map();
function layoutOf(format) {
	const key = JSON.stringify(format);
	let layout = layouts.get(key);
	if (layout) return layout;
	const types = typesOf(format);
	const has = (type) => types.includes(type);
	const formatter = new Intl.DateTimeFormat(format.locale, {
		timeZone: "UTC",
		calendar: "gregory",
		numberingSystem: "latn",
		...has("year") && {
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		},
		...has("hour") && {
			hour: "2-digit",
			hourCycle: format.hourCycle === 12 ? "h12" : "h23"
		},
		...has("minute") && { minute: "2-digit" },
		...has("second") && { second: "2-digit" }
	});
	layout = [];
	for (const part of formatter.formatToParts(Date.UTC(2001, 1, 3, 16, 5, 6))) if (part.type === "literal") {
		const text = part.value.replace(bidiMarks, "").replace(/\s/g, " ");
		const last = layout[layout.length - 1];
		if (last?.type === "literal") last.text += text;
		else if (text) layout.push({
			type: "literal",
			text
		});
	} else if (has(part.type)) layout.push({
		type: part.type,
		text: ""
	});
	while (layout[0]?.type === "literal") layout.shift();
	while (layout[layout.length - 1]?.type === "literal") layout.pop();
	layouts.set(key, layout);
	return layout;
}
var periodNames = /* @__PURE__ */ new Map();
function dayPeriodsOf(locale) {
	let names = periodNames.get(locale);
	if (!names) {
		const formatter = new Intl.DateTimeFormat(locale, {
			hour: "numeric",
			hourCycle: "h12",
			timeZone: "UTC"
		});
		const name = (hour) => formatter.formatToParts(Date.UTC(2001, 0, 1, hour)).find((part) => part.type === "dayPeriod")?.value;
		names = [name(0) ?? "AM", name(12) ?? "PM"];
		periodNames.set(locale, names);
	}
	return names;
}
var fieldNames = /* @__PURE__ */ new Map();
var englishNames = {
	year: "year",
	month: "month",
	day: "day",
	hour: "hour",
	minute: "minute",
	second: "second",
	dayPeriod: "AM/PM"
};
function labelOf(type, locale) {
	const key = `${locale}|${type}`;
	let name = fieldNames.get(key);
	if (name === void 0) {
		try {
			name = new Intl.DisplayNames(locale, { type: "dateTimeField" }).of(type) ?? englishNames[type];
		} catch {
			name = englishNames[type];
		}
		fieldNames.set(key, name);
	}
	return name;
}
function boundsOf(type, fields, hourCycle) {
	switch (type) {
		case "year": return [1, 9999];
		case "month": return [1, 12];
		case "day": return [1, fields.month === null ? 31 : daysInMonth(fields.year ?? 2e3, fields.month)];
		case "hour": return hourCycle === 12 ? [1, 12] : [0, 23];
		case "dayPeriod": return [0, 1];
		default: return [0, 59];
	}
}
var digitsOf = (type) => type === "year" ? 4 : 2;
function clampDay(fields) {
	if (fields.day === null || fields.month === null) return fields;
	const last = daysInMonth(fields.year ?? 2e3, fields.month);
	return fields.day > last ? {
		...fields,
		day: last
	} : fields;
}
function textOf(type, value, locale) {
	if (value === null) return "";
	if (type === "dayPeriod") return dayPeriodsOf(locale)[value];
	return pad(value, digitsOf(type));
}
function segmentsOf(format, fields, buffer) {
	let literals = 0;
	return layoutOf(format).map(({ type, text }) => {
		if (type === "literal") return {
			key: `literal-${literals++}`,
			type,
			text,
			value: null,
			min: 0,
			max: 0,
			empty: false,
			editable: false,
			label: ""
		};
		const value = fields[type];
		const [min, max] = boundsOf(type, fields, format.hourCycle);
		const typing = buffer?.type === type ? buffer.text : null;
		return {
			key: type,
			type,
			text: typing ?? textOf(type, value, format.locale),
			value,
			min,
			max,
			empty: value === null && !typing,
			editable: true,
			label: labelOf(type, format.locale)
		};
	});
}
function typeDigit(fields, buffer, type, digit, hourCycle) {
	const [min, max] = boundsOf(type, fields, hourCycle);
	const digits = digitsOf(type);
	let text = buffer?.type === type ? buffer.text + digit : digit;
	if (text.length > digits || Number(text) > max) text = digit;
	const number = Number(text);
	const done = text.length >= digits || number * 10 > max;
	const value = number >= min && number <= max ? number : null;
	const next = {
		...fields,
		[type]: value
	};
	return {
		fields: type === "year" && !done ? next : clampDay(next),
		buffer: done ? null : {
			type,
			text
		},
		done
	};
}
function typePeriod(fields, letter, locale) {
	const lower = letter.toLowerCase();
	const index = [...dayPeriodsOf(locale)].findIndex((name, at) => [name, at ? "pm" : "am"].some((candidate) => candidate.toLowerCase().startsWith(lower)));
	return index === -1 ? void 0 : {
		...fields,
		dayPeriod: index
	};
}
function stepField(fields, type, delta, hourCycle, start) {
	const [min, max] = boundsOf(type, fields, hourCycle);
	const current = fields[type];
	const span = max - min + 1;
	const value = current === null ? start : min + ((current - min + delta) % span + span) % span;
	return clampDay({
		...fields,
		[type]: value
	});
}
function stepToEnd(fields, type, end, hourCycle) {
	const [min, max] = boundsOf(type, fields, hourCycle);
	return clampDay({
		...fields,
		[type]: end === "min" ? min : max
	});
}
var pageSteps = {
	year: 5,
	month: 3,
	day: 7,
	hour: 3,
	minute: 15,
	second: 15,
	dayPeriod: 1
};
var pageStepOf = (type) => pageSteps[type];
function valueOf(fields, format) {
	const types = typesOf(format);
	if (types.some((type) => fields[type] === null)) return null;
	let date = "";
	if (format.kind === "date") {
		date = isoDate(fields.year, fields.month, fields.day) ?? "";
		if (!date) return null;
		if (!types.includes("hour")) return date;
	}
	let time = `${pad(format.hourCycle === 12 ? fields.hour % 12 + (fields.dayPeriod === 1 ? 12 : 0) : fields.hour, 2)}:${pad(fields.minute ?? 0, 2)}`;
	if (types.includes("second")) time += `:${pad(fields.second, 2)}`;
	return format.kind === "date" ? `${date}T${time}` : time;
}
var datePattern = /^(\d{4})-(\d{2})-(\d{2})$/;
var timePattern = /^(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?$/;
function partsOf(value) {
	if (typeof value !== "string") return;
	const [datePart, timePart] = value.includes("T") ? value.split("T") : timePattern.test(value) ? ["", value] : [value, ""];
	const parts = {};
	if (datePart) {
		const match = datePattern.exec(datePart);
		if (!match) return;
		const [year, month, day] = [
			Number(match[1]),
			Number(match[2]),
			Number(match[3])
		];
		if (!isoDate(year, month, day)) return;
		parts.date = {
			year,
			month,
			day
		};
	}
	if (timePart) {
		const match = timePattern.exec(timePart);
		if (!match) return;
		const [hour, minute, second] = [
			Number(match[1]),
			Number(match[2]),
			Number(match[3] ?? 0)
		];
		if (hour > 23 || minute > 59 || second > 59) return;
		Object.assign(parts, {
			hour,
			minute,
			second
		});
	}
	return parts.date || parts.hour !== void 0 ? parts : void 0;
}
function fieldsOf(value, format) {
	const fields = emptyFields();
	const parts = partsOf(value);
	if (!parts) return fields;
	const types = typesOf(format);
	if (format.kind === "date") {
		if (!parts.date) return fields;
		Object.assign(fields, parts.date);
	}
	if (types.includes("hour")) {
		if (parts.hour === void 0) {
			if (format.kind === "time") return fields;
			Object.assign(parts, {
				hour: 0,
				minute: 0,
				second: 0
			});
		}
		const hour = parts.hour;
		fields.hour = format.hourCycle === 12 ? hour % 12 || 12 : hour;
		if (format.hourCycle === 12) fields.dayPeriod = hour >= 12 ? 1 : 0;
		if (types.includes("minute")) fields.minute = parts.minute;
		if (types.includes("second")) fields.second = parts.second;
	}
	return fields;
}
function normalizeValue(value, format) {
	return valueOf(fieldsOf(typeof value === "string" ? value : null, format), format);
}
function sortKey(parts) {
	const time = parts.hour === void 0 ? "" : `${pad(parts.hour, 2)}:${pad(parts.minute, 2)}:${pad(parts.second, 2)}`;
	if (!parts.date) return time;
	const { year, month, day } = parts.date;
	return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}${time ? `T${time}` : ""}`;
}
function compareTo(value, bound) {
	const a = partsOf(value);
	const b = partsOf(bound);
	if (!a || !b) return 0;
	let left = sortKey(a);
	let right = sortKey(b);
	if (a.date && b.date && (b.hour === void 0 || a.hour === void 0)) {
		left = left.slice(0, 10);
		right = right.slice(0, 10);
	}
	return left < right ? -1 : left > right ? 1 : 0;
}
var dateOf = (value) => datePattern.test(value.slice(0, 10)) ? value.slice(0, 10) : void 0;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-input/date-input-api.js
var keyOf = (value) => String(value);
var formatOf = (state) => {
	const locale = localeOf(state);
	return {
		kind: state.kind,
		granularity: state.granularity,
		hourCycle: state.hourCycle ?? hourCycleOf(locale),
		locale
	};
};
var editing = (state) => state.fieldsFor === keyOf(state.value);
var shownFields = (state) => editing(state) ? state.fields : fieldsOf(state.value, formatOf(state));
var segmentCache = /* @__PURE__ */ new WeakMap();
function segmentsFor(state) {
	let segments = segmentCache.get(state);
	if (!segments) {
		segments = segmentsOf(formatOf(state), shownFields(state), editing(state) ? state.buffer : null);
		segmentCache.set(state, segments);
	}
	return segments;
}
var segmentFor = (state, key) => segmentsFor(state).find((segment) => segment.key === key);
function isPartial(state) {
	if (state.value !== null) return false;
	const fields = shownFields(state);
	return typesOf(formatOf(state)).some((type) => fields[type] !== null);
}
function problemOf(state) {
	const { value, min, max } = state;
	if (value === null) return;
	if (min !== null && compareTo(value, min) < 0) return "rangeUnderflow";
	if (max !== null && compareTo(value, max) > 0) return "rangeOverflow";
	const date = dateOf(value);
	if (date && matchesDate(date, state.unavailable)) return "unavailable";
}
var settings = (kind, options) => {
	const granularity = options.granularity ?? (kind === "date" ? "day" : "minute");
	const format = {
		kind,
		granularity,
		hourCycle: 24
	};
	return {
		kind,
		granularity,
		hourCycle: options.hourCycle === 12 || options.hourCycle === 24 ? options.hourCycle : null,
		locale: options.locale ?? null,
		min: normalizeBound(options.min, format),
		max: normalizeBound(options.max, format),
		unavailable: kind === "date" ? options.unavailable ?? null : null,
		disabled: !!options.disabled,
		readOnly: !!options.readOnly,
		required: !!options.required,
		name: options.name,
		form: options.form
	};
};
function normalizeBound(bound, format) {
	if (typeof bound !== "string") return null;
	const dateAlone = format.kind === "date" && /^\d{4}-\d{2}-\d{2}$/.test(bound);
	return normalizeValue(bound, {
		...format,
		granularity: dateAlone ? "day" : "second"
	});
}
var valueFor = (kind, options, value) => normalizeValue(value, {
	kind,
	granularity: options.granularity ?? (kind === "date" ? "day" : "minute"),
	hourCycle: 24
});
function initialDateInputState(kind, options) {
	return {
		...settings(kind, options),
		value: valueFor(kind, options, options.value ?? options.defaultValue ?? null),
		initial: valueFor(kind, options, options.defaultValue ?? null),
		fields: emptyFields(),
		fieldsFor: "",
		buffer: null,
		pageLocale: null,
		formDisabled: false
	};
}
var syncDateInputState = (kind, options) => ({
	...settings(kind, options),
	...options.defaultValue === void 0 ? {} : { initial: valueFor(kind, options, options.defaultValue) },
	...options.value === void 0 ? {} : { value: valueFor(kind, options, options.value) }
});
var optionKinds = {
	value: "string",
	defaultValue: "string",
	onValueChange: "callback",
	granularity: "string",
	hourCycle: "number",
	min: "string",
	max: "string",
	unavailable: "list",
	locale: "string",
	disabled: "boolean",
	readOnly: "boolean",
	required: "boolean",
	name: "string",
	form: "string",
	controller: "value"
};
var separators = /[\s/.,:\-–]/;
function dateInputApiBody(context) {
	const { store, element } = context;
	const change = createChange(context);
	const format = () => formatOf(store.get());
	const segmentElements = () => elements(context, "segment").map(({ el, props }) => ({
		el,
		type: segmentFor(store.get(), props.segment?.key ?? "")?.type
	})).filter((item) => !!item.type && item.type !== "literal");
	const segmentElement = (type) => segmentElements().find((item) => item.type === type)?.el;
	let advancedTo = null;
	function edit(fields, buffer, reason, event) {
		const current = store.get().value;
		if (buffer) return store.set({
			fields,
			buffer,
			fieldsFor: keyOf(current)
		});
		const next = valueOf(fields, format());
		if (next !== current) change("value", next, {
			reason,
			event
		});
		store.set({
			fields,
			buffer,
			fieldsFor: keyOf(next)
		});
	}
	function finish(event) {
		const state = store.get();
		if (!state.buffer) return;
		if (!editing(state)) return store.set({ buffer: null });
		edit(clampDay(state.fields), null, "input-change", event);
	}
	function setValue(value, reason, event) {
		const next = value === null ? null : normalizeValue(value, format());
		if (value !== null && next === null) return false;
		const changed = next === store.get().value || change("value", next, {
			reason,
			event
		});
		store.set({
			fields: emptyFields(),
			fieldsFor: "",
			buffer: null
		});
		return changed;
	}
	const editable = () => {
		const state = store.get();
		return !isDisabled(state) && !state.readOnly;
	};
	function moveFocus(from, offset) {
		const list = segmentElements().map(({ el }) => el);
		const target = list[list.indexOf(from) + offset];
		target?.focus({ preventScroll: true });
		return !!target;
	}
	function startOf(type, direction, fields) {
		const now = /* @__PURE__ */ new Date();
		if (type === "year") return now.getFullYear();
		if (type === "month") return now.getMonth() + 1;
		const [min, max] = boundsOf(type, fields, format().hourCycle);
		if (type === "day") return Math.min(now.getDate(), max);
		return direction === 1 ? min : max;
	}
	function step(type, key, event) {
		const fields = shownFields(store.get());
		const { hourCycle } = format();
		let next;
		if (key === "Home" || key === "End") next = stepToEnd(fields, type, key === "Home" ? "min" : "max", hourCycle);
		else {
			const direction = key === "ArrowUp" || key === "PageUp" ? 1 : -1;
			next = stepField(fields, type, direction * (key.startsWith("Page") ? pageStepOf(type) : 1), hourCycle, startOf(type, direction, fields));
		}
		edit(next, null, "step-key", event);
	}
	function insert(type, el, text, event) {
		const { hourCycle, locale } = format();
		let target = el;
		let current = type;
		for (const char of text) {
			const state = store.get();
			const fields = shownFields(state);
			const buffer = editing(state) ? state.buffer : null;
			const advanced = advancedTo === target;
			advancedTo = null;
			if (/\d/.test(char) && current !== "dayPeriod") {
				const typed = typeDigit(fields, buffer, current, char, hourCycle);
				edit(typed.fields, typed.buffer, "input-change", event);
				if (typed.done && advance()) advancedTo = target;
				else if (typed.done) break;
			} else if (separators.test(char)) {
				if (advanced || buffer?.type !== current && fields[current] === null) continue;
				finish(event);
				if (!advance()) break;
			} else if (/\p{L}/u.test(char)) {
				const period = typePeriod(fields, char, locale);
				if (period && (current === "dayPeriod" || hourCycle === 12)) {
					edit(period, null, "input-change", event);
					if (current === "dayPeriod" && !advance()) break;
				}
			}
		}
		function advance() {
			const next = segmentElements();
			const following = next[next.findIndex((item) => item.el === target) + 1];
			if (!following) {
				finish(event);
				return false;
			}
			following.el.focus({ preventScroll: true });
			target = following.el;
			current = following.type;
			return true;
		}
	}
	function remove(type, el, backward, event) {
		const state = store.get();
		const fields = shownFields(state);
		const buffer = editing(state) ? state.buffer : null;
		if (backward && buffer?.type === type && buffer.text.length > 1) {
			const text = buffer.text.slice(0, -1);
			return edit(typeDigit({
				...fields,
				[type]: null
			}, null, type, text, format().hourCycle).fields, {
				type,
				text
			}, "input-change", event);
		}
		if (fields[type] !== null || buffer?.type === type) return edit({
			...fields,
			[type]: null
		}, null, "input-change", event);
		if (backward) moveFocus(el, -1);
	}
	function paste(event) {
		const text = event.clipboardData?.getData("text/plain")?.trim();
		event.preventDefault();
		if (!text || !editable()) return;
		const state = store.get();
		let value = normalizeValue(text, format());
		if (value === null && state.kind === "date") {
			const date = parseDate(text, localeOf(state));
			if (date) value = normalizeValue(date, format());
		}
		if (value !== null) setValue(value, "paste", event);
	}
	function keydown(event, type, el) {
		if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
		const { key } = event;
		if (key === "ArrowLeft" || key === "ArrowRight") {
			event.preventDefault();
			moveFocus(el, key === "ArrowRight" !== isRTL(el) ? 1 : -1);
		} else if ([
			"ArrowUp",
			"ArrowDown",
			"PageUp",
			"PageDown",
			"Home",
			"End"
		].includes(key)) {
			event.preventDefault();
			if (editable()) step(type, key, event);
		} else if (key === "Backspace" || key === "Delete") {
			event.preventDefault();
			if (editable()) remove(type, el, key === "Backspace", event);
		} else if (key === "Enter") finish(event);
	}
	function beforeinput(event, type, el) {
		if (event.isComposing && !event.cancelable) return;
		if (event.inputType === "insertLineBreak") return finish(event);
		event.preventDefault();
		if (!editable()) return;
		const kind = event.inputType;
		if (kind.startsWith("insert") && kind !== "insertFromPaste" && kind !== "insertFromDrop" && event.data) insert(type, el, event.data, event);
		else if (kind.startsWith("delete")) remove(type, el, kind.includes("Backward"), event);
	}
	function adopt(type, el, typed, event) {
		const shown = segmentFor(store.get(), type)?.text ?? "";
		if (typed === shown) return;
		if (!editable()) return;
		const text = typed.normalize("NFKC");
		const digits = text.replace(/\D/g, "");
		if (type === "dayPeriod" || digits === "") {
			const letter = text.replace(/[^\p{L}]/gu, "").slice(-1);
			if (letter) return insert(type, el, letter, event ?? new Event("input"));
			return edit({
				...shownFields(store.get()),
				[type]: null
			}, null, "input-change", event);
		}
		insert(type, el, (shown && text.startsWith(shown) ? digits.slice(shown.replace(/\D/g, "").length) : digits) || digits.slice(-1), event ?? new Event("input"));
	}
	function focusSegment(type) {
		const list = segmentElements();
		(type ? list.find((item) => item.type === type) : list[0])?.el.focus();
	}
	function nearestSegment(event) {
		const list = segmentElements();
		if (!editable() || list.some(({ el }) => el.contains(event.target))) return;
		const distance = (el) => {
			const { left, right } = el.getBoundingClientRect();
			return Math.max(left - event.clientX, event.clientX - right, 0);
		};
		return list.reduce((best, { el }) => !best || distance(el) < distance(best) ? el : best, void 0);
	}
	function blur(event) {
		advancedTo = null;
		finish(event);
	}
	function reset() {
		const { value, defaultValue } = context.options();
		if (keepsValueOnReset(value, defaultValue)) return;
		setValue(store.get().initial, "reset");
	}
	function restore(saved) {
		setValue(saved || null, "restore");
	}
	return {
		/** The value: an ISO date, date and time, or time, or `null` while empty or partly filled. */
		getValue: () => store.get().value,
		/** Sets the value. Returns false when it isn't one the input can show, or when canceled. */
		setValue: (value, { reason = "imperative", event } = {}) => setValue(value, reason, event),
		/** Empties every segment. */
		clear: ({ reason = "imperative", event } = {}) => setValue(null, reason, event),
		/** Focuses a segment, like `"month"`, or the first one. */
		focus: focusSegment,
		internal: {
			keydown,
			beforeinput,
			adopt,
			paste,
			blur,
			reset,
			restore,
			segmentElement,
			nearestSegment,
			firstSegment: () => segmentElements()[0]?.el,
			setFormDisabled: (formDisabled) => store.set({ formDisabled }),
			bindRoot(el) {
				bindPageLocale(el, (pageLocale) => store.set({ pageLocale }));
				return watchFieldsets(el, (formDisabled) => store.set({ formDisabled }));
			},
			rootElement: () => element("root")
		}
	};
}
var dateInputApi = dateInputApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-input/date-input-parts.js
var empty = {
	key: "",
	type: "literal",
	text: "",
	value: null,
	min: 0,
	max: 0,
	empty: true,
	editable: false,
	label: ""
};
var currentSegment = (state, props) => (props.segment && segmentFor(state, props.segment.key)) ?? props.segment ?? empty;
var badInputMessage = (state) => state.kind === "time" ? "Enter a valid time." : "Enter a valid date.";
var unavailableMessage = "This date isn't available.";
var nativeMessages = /* @__PURE__ */ new Map();
function rangeMessage(state, problem) {
	const bound = (problem === "rangeUnderflow" ? state.min : state.max) ?? "";
	const fallback = problem === "rangeUnderflow" ? `Value must be ${bound} or later.` : `Value must be ${bound} or earlier.`;
	if (typeof document === "undefined") return fallback;
	const type = state.kind === "time" ? "time" : state.granularity === "day" ? "date" : "datetime-local";
	const key = `${type}|${problem}|${bound}`;
	let message = nativeMessages.get(key);
	if (message === void 0) {
		const input = Object.assign(document.createElement("input"), { type });
		const native = type === "datetime-local" && !bound.includes("T") ? `${bound}T${problem === "rangeUnderflow" ? "00:00" : "23:59"}` : bound;
		if (problem === "rangeUnderflow") {
			input.min = native;
			input.value = type === "time" ? "00:00" : type === "date" ? "0001-01-01" : "0001-01-01T00:00";
		} else {
			input.max = native;
			input.value = type === "time" ? "23:59" : type === "date" ? "9999-12-31" : "9999-12-31T23:59";
		}
		message = input.validationMessage || fallback;
		nativeMessages.set(key, message);
	}
	return message;
}
function problemFlag(state) {
	const problem = state.readOnly ? void 0 : isPartial(state) ? "badInput" : problemOf(state);
	return problem === "unavailable" ? "customError" : problem;
}
function problemMessage(state) {
	if (isPartial(state)) return badInputMessage(state);
	const problem = problemOf(state);
	if (problem === "unavailable") return unavailableMessage;
	return problem ? rangeMessage(state, problem) : "";
}
var disabledAttrs = (state) => ({
	"data-disabled": isDisabled(state) ? "" : void 0,
	"data-readonly": state.readOnly ? "" : void 0,
	"data-required": state.required ? "" : void 0,
	"data-invalid": problemOf(state) ? "" : void 0
});
var dateInputSlots = (slot) => ({
	root: slot({
		role: "group",
		state: (state) => ({
			value: state.value,
			segments: segmentsFor(state),
			disabled: isDisabled(state),
			readOnly: state.readOnly,
			invalid: !!problemOf(state)
		}),
		attrs: (state) => ({
			...disabledAttrs(state),
			"data-empty": state.value === null && !isPartial(state) ? "" : void 0
		}),
		on: {
			mousedown(event, { api }) {
				if (api.internal.nearestSegment(event)) event.preventDefault();
			},
			click: (event, { api }) => api.internal.nearestSegment(event)?.focus({ preventScroll: true })
		},
		bind(el, { api, store }) {
			let carrier;
			const validate = () => {
				if (formInternals(el)) return;
				const first = api.internal.firstSegment();
				if (carrier && carrier !== first) setComponentValidity(carrier, "");
				carrier = first;
				if (first) {
					const state = store.get();
					setComponentValidity(first, problemMessage(state), problemFlag(state));
				}
			};
			queueMicrotask(validate);
			const cleanups = [
				api.internal.bindRoot(el),
				store.subscribe(validate),
				() => carrier?.isConnected === false && setComponentValidity(carrier, ""),
				bindInternals(el, {
					value: () => store.get().value ?? "",
					state: () => store.get().value ?? "",
					restore: api.internal.restore,
					valueMissing: () => {
						const state = store.get();
						return state.required && !state.readOnly && state.value === null && !isPartial(state);
					},
					message: () => valueMissingMessage("text"),
					invalid: () => {
						const state = store.get();
						const flag = problemFlag(state);
						if (!flag) return;
						return {
							flags: { [flag]: true },
							message: problemMessage(state),
							anchor: api.internal.firstSegment()
						};
					},
					focus: () => api.focus(),
					reset: api.internal.reset,
					disabled: api.internal.setFormDisabled,
					subscribe: store.subscribe
				})
			];
			return () => cleanups.forEach((cleanup) => cleanup?.());
		}
	}),
	segment: slot({
		props: { segment: "value" },
		role: (state, { props }) => currentSegment(state, props).editable ? "spinbutton" : void 0,
		roles: ["spinbutton"],
		focus: (state, { props }) => currentSegment(state, props).editable ? "native" : { none: "The text between segments is hidden and never focused." },
		keys: [
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"PageUp",
			"PageDown",
			"Home",
			"End"
		],
		state: (state, { props }) => ({
			...currentSegment(state, props),
			disabled: isDisabled(state),
			readOnly: state.readOnly,
			invalid: !!problemOf(state)
		}),
		attrs: (state, { props }) => {
			const segment = currentSegment(state, props);
			if (!segment.editable) return {
				"aria-hidden": "true",
				"data-type": "literal",
				...disabledAttrs(state)
			};
			const invalid = !!problemOf(state);
			return {
				type: "text",
				value: segment.text,
				inputmode: segment.type === "dayPeriod" ? "text" : "numeric",
				"aria-label": segment.label,
				"aria-valuenow": segment.value === null ? void 0 : String(segment.value),
				"aria-valuemin": String(segment.min),
				"aria-valuemax": String(segment.max),
				"aria-valuetext": segment.empty ? "Empty" : segment.text,
				"aria-invalid": invalid ? "true" : void 0,
				placeholder: segment.type === "year" ? "––––" : "––",
				size: String(segment.type === "year" ? 4 : 2),
				autocomplete: "off",
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				required: state.required ? "" : void 0,
				form: state.form,
				disabled: isDisabled(state) ? "" : void 0,
				readonly: state.readOnly ? "" : void 0,
				"data-type": segment.type,
				"data-empty": segment.empty ? "" : void 0,
				...disabledAttrs(state)
			};
		},
		on: {
			keydown(event, { api, el, props, store }) {
				const segment = currentSegment(store.get(), props);
				if (el && segment.editable) api.internal.keydown(event, segment.type, el);
			},
			paste(event, { api, props, store }) {
				if (currentSegment(store.get(), props).editable) api.internal.paste(event);
			},
			focusout: (event, { api }) => api.internal.blur(event)
		},
		bind(el, { api, store, props }) {
			const segment = currentSegment(store.get(), props);
			if (!segment.editable || !(el instanceof HTMLInputElement)) return;
			const type = segment.type;
			const input = el;
			let frame = 0;
			const select = () => {
				cancelAnimationFrame(frame);
				frame = requestAnimationFrame(() => input.matches(":focus") && input.select());
			};
			const write = () => {
				const text = segmentFor(store.get(), type)?.text ?? "";
				if (input.value !== text) input.value = text;
				if (input.matches(":focus")) select();
			};
			api.internal.adopt(type, input, input.value);
			write();
			const onBeforeInput = (event) => {
				if (!event.defaultPrevented) api.internal.beforeinput(event, type, input);
			};
			const onInput = (event) => {
				if (event.isComposing) return;
				api.internal.adopt(type, input, input.value, event);
				write();
			};
			input.addEventListener("beforeinput", onBeforeInput);
			input.addEventListener("input", onInput);
			input.addEventListener("compositionend", onInput);
			input.addEventListener("focus", select);
			const unsubscribe = store.subscribe(write);
			const unbindSubmit = bindSegmentSubmit(input);
			return () => {
				unsubscribe();
				unbindSubmit();
				cancelAnimationFrame(frame);
				input.removeEventListener("beforeinput", onBeforeInput);
				input.removeEventListener("input", onInput);
				input.removeEventListener("compositionend", onInput);
				input.removeEventListener("focus", select);
			};
		}
	}),
	"hidden-input": slot({
		attrs: (state) => ({
			type: "hidden",
			name: state.name,
			value: state.value ?? "",
			form: state.form,
			disabled: isDisabled(state) ? "" : void 0
		}),
		bind: (el, { api, store }) => bindValueInput(el, {
			value: () => store.get().value ?? "",
			subscribe: store.subscribe,
			focus: () => api.focus(),
			reset: api.internal.reset,
			disabled: api.internal.setFormDisabled
		})
	})
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-input/date-input.js
function createDateInputController() {
	return createController();
}
var dateInput = /* @__PURE__ */ definePrimitive({
	name: "date-input",
	options: optionKinds,
	state: (options) => initialDateInputState("date", options),
	sync: (options) => syncDateInputState("date", options),
	api: dateInputApi,
	slots: (slot) => dateInputSlots(slot),
	agent: { actions: ["setValue", "clear"] }
});
require_react();
var import_jsx_runtime = require_jsx_runtime();
function useSegment(primitive, { segment, render, children, ...props }) {
	const own = {
		segment,
		id: segment.key
	};
	const input = (merged, state) => {
		const { value, ...rest } = merged;
		return renderElement("input", {
			...rest,
			defaultValue: value
		}, render, state);
	};
	const part = segment.editable ? {
		...props,
		render: input
	} : {
		...props,
		render,
		children: children ?? segment.text
	};
	return usePart(primitive, "segment", own, part, segment.editable ? "input" : "span");
}
function useSegmentedRoot(primitive, instance, field, { render, children, ...props }, Segment) {
	const content = (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [children === void 0 ? state.segments.map((segment) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segment, { segment }, segment.key)) : typeof children === "function" ? children(state) : children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HiddenInput, { primitive })] });
	return usePart(instance, "root", {}, {
		...props,
		children: content,
		render: controlRender(field, "div", render)
	});
}
function HiddenInput({ primitive }) {
	return usePart(primitive, "hidden-input", {}, {}, "input");
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/date-input.js
function DateInput({ value, defaultValue, onValueChange, granularity, hourCycle, min, max, unavailable, locale, disabled, readOnly, required, name, form, controller, debug, ...props }) {
	const field = useFieldControl();
	return useSegmentedRoot(dateInput, usePrimitive(dateInput, {
		value,
		defaultValue,
		onValueChange,
		granularity,
		hourCycle,
		min,
		max,
		unavailable,
		locale,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		controller,
		debug
	}), field, props, DateInputSegment);
}
function DateInputSegment(props) {
	return useSegment(dateInput, props);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/date-input/time-input.js
function createTimeInputController() {
	return createController();
}
var { unavailable: _, ...timeOptionKinds } = optionKinds;
var timeInput = /* @__PURE__ */ definePrimitive({
	name: "time-input",
	options: timeOptionKinds,
	state: (options) => initialDateInputState("time", options),
	sync: (options) => syncDateInputState("time", options),
	api: dateInputApi,
	slots: (slot) => dateInputSlots(slot),
	agent: { actions: ["setValue", "clear"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/time-input.js
var primitive = timeInput;
function TimeInput({ value, defaultValue, onValueChange, granularity, hourCycle, min, max, locale, disabled, readOnly, required, name, form, controller, debug, ...props }) {
	const field = useFieldControl();
	return useSegmentedRoot(primitive, usePrimitive(timeInput, {
		value,
		defaultValue,
		onValueChange,
		granularity,
		hourCycle,
		min,
		max,
		locale,
		disabled: disabled || field?.disabled,
		readOnly,
		required,
		name: name ?? field?.name,
		form,
		controller,
		debug
	}), field, props, TimeInputSegment);
}
function TimeInputSegment(props) {
	return useSegment(primitive, props);
}
//#endregion
export { DateInputSegment as a, parseDate as c, DateInput as i, TimeInputSegment as n, createDateInputController as o, createTimeInputController as r, datePattern$1 as s, TimeInput as t };
