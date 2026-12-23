import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/date/plain-date.js
var firstDay = toDays(1, 1, 1);
var lastDay = toDays(9999, 12, 31);
function isISODate(value) {
	return typeof value === "string" && dateParts(value) !== void 0;
}
function dateParts(date) {
	const match = date ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(date) : null;
	if (!match) return;
	const parts = {
		year: Number(match[1]),
		month: Number(match[2]),
		day: Number(match[3])
	};
	return isRealDate(parts) ? parts : void 0;
}
function isoDate(year, month, day) {
	const parts = {
		year,
		month,
		day
	};
	return isRealDate(parts) ? format(parts) : void 0;
}
function daysInMonth(year, month) {
	return month === 2 && isLeapYear(year) ? 29 : monthLengths[month - 1] ?? 0;
}
var monthLengths = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
];
function addDays(date, days) {
	return fromDays(clampDays(daysOf(date) + days));
}
function addMonths(date, months) {
	const { year, month, day } = partsOf(date);
	const index = year * 12 + month - 1 + months;
	const nextYear = Math.floor(index / 12);
	if (nextYear < 1) return format(fromDayNumber(firstDay));
	if (nextYear > 9999) return format(fromDayNumber(lastDay));
	const nextMonth = index - nextYear * 12 + 1;
	return format({
		year: nextYear,
		month: nextMonth,
		day: Math.min(day, daysInMonth(nextYear, nextMonth))
	});
}
function addYears(date, years) {
	return addMonths(date, years * 12);
}
function daysBetween(from, to) {
	return daysOf(to) - daysOf(from);
}
function weekday(date) {
	return ((daysOf(date) + 4) % 7 + 7) % 7;
}
function startOfWeek(date, weekStartsOn = 0) {
	return addDays(date, -((weekday(date) - weekStartsOn + 7) % 7));
}
function endOfWeek(date, weekStartsOn = 0) {
	return addDays(startOfWeek(date, weekStartsOn), 6);
}
function startOfMonth(date) {
	return `${date.slice(0, 8)}01`;
}
function endOfMonth(date) {
	const { year, month } = partsOf(date);
	return format({
		year,
		month,
		day: daysInMonth(year, month)
	});
}
function clampDate(date, min, max) {
	if (min && date < min) return min;
	if (max && date > max) return max;
	return date;
}
function monthGrid(month, options = {}) {
	const first = startOfMonth(month);
	const start = daysOf(startOfWeek(first, options.weekStartsOn ?? 0));
	const end = daysOf(endOfMonth(first));
	const count = options.fixedWeeks === false ? Math.ceil((end - start + 1) / 7) : 6;
	const weeks = [];
	for (let row = 0; row < count; row++) {
		const week = [];
		for (let column = 0; column < 7; column++) week.push(fromDays(clampDays(start + row * 7 + column)));
		weeks.push(week);
	}
	return weeks;
}
function toDays(year, month, day) {
	const shifted = month <= 2 ? year - 1 : year;
	const era = Math.floor(shifted / 400);
	const yearOfEra = shifted - era * 400;
	const dayOfYear = Math.floor((153 * ((month + 9) % 12) + 2) / 5) + day - 1;
	const dayOfEra = yearOfEra * 365 + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + dayOfYear;
	return era * 146097 + dayOfEra - 719468;
}
function fromDayNumber(days) {
	const shifted = days + 719468;
	const era = Math.floor(shifted / 146097);
	const dayOfEra = shifted - era * 146097;
	const yearOfEra = Math.floor((dayOfEra - Math.floor(dayOfEra / 1460) + Math.floor(dayOfEra / 36524) - Math.floor(dayOfEra / 146096)) / 365);
	const dayOfYear = dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100));
	const shiftedMonth = Math.floor((5 * dayOfYear + 2) / 153);
	const month = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9;
	const day = dayOfYear - Math.floor((153 * shiftedMonth + 2) / 5) + 1;
	return {
		year: yearOfEra + era * 400 + (month <= 2 ? 1 : 0),
		month,
		day
	};
}
var fromDays = (days) => format(fromDayNumber(days));
var clampDays = (days) => Math.min(Math.max(days, firstDay), lastDay);
function partsOf(date) {
	const parts = dateParts(date);
	if (!parts) throw new RangeError(`"${date}" is not an ISO date (YYYY-MM-DD).`);
	return parts;
}
function daysOf(date) {
	const { year, month, day } = partsOf(date);
	return toDays(year, month, day);
}
var isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
function isRealDate({ year, month, day }) {
	return Number.isInteger(year) && Number.isInteger(month) && Number.isInteger(day) && year >= 1 && year <= 9999 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);
}
var pad = (value, length) => String(value).padStart(length, "0");
function format({ year, month, day }) {
	return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/date/format.js
var gregorianMonths = /* @__PURE__ */ new Set([
	"gregory",
	"iso8601",
	"buddhist",
	"japanese",
	"roc"
]);
var formatters = /* @__PURE__ */ new Map();
function dateFormatter(locale, options = {}) {
	const key = `${locale ?? ""}|${JSON.stringify(options)}`;
	let formatter = formatters.get(key);
	if (!formatter) {
		formatter = new Intl.DateTimeFormat(locale, {
			...options,
			timeZone: "UTC"
		});
		if (!gregorianMonths.has(formatter.resolvedOptions().calendar)) formatter = new Intl.DateTimeFormat(locale, {
			...options,
			calendar: "gregory",
			timeZone: "UTC"
		});
		formatters.set(key, formatter);
	}
	return formatter;
}
function utc(date) {
	const parts = dateParts(date);
	if (!parts) throw new RangeError(`"${date}" is not an ISO date (YYYY-MM-DD).`);
	const time = /* @__PURE__ */ new Date(0);
	time.setUTCFullYear(parts.year, parts.month - 1, parts.day);
	return time;
}
function formatDate(date, locale, options = longDate) {
	return dateFormatter(locale, options).format(utc(date));
}
function formatDateRange(start, end, locale, options = mediumDate) {
	return dateFormatter(locale, options).formatRange(utc(start), utc(end)).replace(thinSpaces, " ");
}
function monthNames(locale, width = "long") {
	const formatter = dateFormatter(locale, { month: width });
	return Array.from({ length: 12 }, (_, index) => formatter.format(Date.UTC(2026, index, 1)));
}
function weekdayNames(locale, width = "short", weekStartsOn = 0) {
	const formatter = dateFormatter(locale, { weekday: width });
	return Array.from({ length: 7 }, (_, index) => formatter.format(Date.UTC(2026, 0, 4 + (weekStartsOn + index) % 7)));
}
function todayDate(timeZone) {
	const parts = todayFormatter(timeZone).formatToParts(Date.now());
	const read = (type) => parts.find((part) => part.type === type).value;
	return `${read("year").padStart(4, "0")}-${read("month")}-${read("day")}`;
}
var todayFormatters = /* @__PURE__ */ new Map();
function todayFormatter(timeZone) {
	const key = timeZone ?? "";
	let formatter = todayFormatters.get(key);
	if (!formatter) {
		formatter = new Intl.DateTimeFormat("en-US-u-ca-gregory-nu-latn", {
			timeZone,
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		});
		todayFormatters.set(key, formatter);
	}
	return formatter;
}
var longDate = {
	weekday: "long",
	year: "numeric",
	month: "long",
	day: "numeric"
};
var mediumDate = {
	year: "numeric",
	month: "short",
	day: "numeric"
};
var thinSpaces = /[\u2009\u202F]/g;
//#endregion
//#region src/components/liquid-glass/glass-dates.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var onPageLang = (change) => {
	const watch = new MutationObserver(change);
	watch.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["lang"]
	});
	return () => watch.disconnect();
};
/** The language to write dates in: yours, else the page's (`<html lang>`, followed as it changes), else the browser's. English on the server and while hydrating. */
function usePageLocale(locale) {
	return (0, import_react.useSyncExternalStore)(onPageLang, () => (locale ?? (document.documentElement.lang || navigator.language)).replaceAll("_", "-"), () => (locale ?? "en-US").replaceAll("_", "-"));
}
var onReturn = (change) => {
	document.addEventListener("visibilitychange", change);
	return () => document.removeEventListener("visibilitychange", change);
};
/** Today, looked at again when the visitor comes back to the page. `null` on the server and while hydrating: its clock may be a day behind, and a page built last month a month. */
function useToday(timeZone) {
	return (0, import_react.useSyncExternalStore)(onReturn, () => todayDate(timeZone), () => null);
}
/** The ISO number of the week a day is in: weeks begin on Monday, and belong to the year their Thursday is in. */
function weekNumber(date) {
	const thursday = addDays(startOfWeek(date, 1), 3);
	return Math.floor(daysBetween(`${thursday.slice(0, 4)}-01-01`, thursday) / 7) + 1;
}
/** How the names of the days stand over their columns: short, or by their letter where the short ones are whole words (Arabic, Persian, Thai). A column holds six letters. */
var weekdaysOf = (locale) => weekdayNames(locale, "short", 0).some((name) => name.length > 6) ? "narrow" : "short";
/**
* On a clock of twice twelve hours, a time typed as on one of twenty-four: 14:30 or 1430 is 02:30 PM, 00:30 is
* 12:30 AM. (UI SDK's own typing takes the 4 of 14 for the hour, and four in the morning is what is sent.)
* After a 2 it is already at the minutes, because no hour here has it for its first digit; that it was twenty-
* something is said by a colon after two digits (21:), or by a fourth digit (2130), which with seconds is already
* at those. `part` is an element in the field: a `ref`.
*/
function readDayHours(part) {
	const root = part?.closest("[role=group]");
	if (!root) return;
	const field = (type) => root.querySelector(`input[data-type="${type}"]`);
	let writing = false;
	const send = (type, event) => {
		writing = true;
		try {
			(0, import_react_dom.flushSync)(() => void field(type)?.dispatchEvent(event));
		} finally {
			writing = false;
		}
	};
	const write = (type, data) => send(type, new InputEvent("beforeinput", {
		data,
		inputType: data ? "insertText" : "deleteContentForward",
		bubbles: true,
		cancelable: true
	}));
	let run = "";
	const turn = (event, minute) => {
		event.preventDefault();
		const hour = Number(run.slice(0, 2));
		send("dayPeriod", new KeyboardEvent("keydown", {
			key: hour < 12 ? "Home" : "End",
			bubbles: true,
			cancelable: true
		}));
		write("hour", String(hour % 12 || 12).padStart(2, "0"));
		if (minute !== "") write("minute", minute);
		run = "";
	};
	const onType = (event) => {
		const { data, inputType, isComposing, target } = event;
		if (writing || isComposing || !inputType.startsWith("insert") || !(target instanceof HTMLInputElement)) return;
		if (target.readOnly || !field("dayPeriod")) return;
		const { type } = target.dataset;
		const digit = /^\d$/.test(data ?? "");
		if (digit && type === "hour") {
			run = (target.value.length === 1 ? target.value : "") + data;
			if (/^(1[3-9]|00)$/.test(run)) turn(event, "");
		} else if (digit && type === "minute" && /^2\d?$/.test(run)) run += data;
		else if (digit && (type === "dayPeriod" || type === "minute" || type === "second") && /^2[0-3][0-5]$/.test(run)) turn(event, run[2] + data);
		else if (/^[:.\s]$/.test(data ?? "") && type === "minute" && /^2[0-3]$/.test(run) && target.value.length === 1) turn(event, null);
		else run = "";
	};
	const onKey = ({ key }) => {
		if (!writing && key.length > 1 && !/^(Shift|Unidentified|Process)$/.test(key)) run = "";
	};
	const onPress = () => {
		run = "";
	};
	const life = new AbortController();
	const { signal } = life;
	root.addEventListener("beforeinput", onType, {
		capture: true,
		signal
	});
	root.addEventListener("keydown", onKey, {
		capture: true,
		signal
	});
	root.addEventListener("pointerdown", onPress, {
		capture: true,
		signal
	});
	return () => life.abort();
}
/**
* A year typed as two digits, 27, reaches us as the year 27 (`0027-01-05`), and 2027 is meant: from 79 years
* back to 20 ahead, as UI SDK reads a pasted date; or the hundred years before or after those, where only
* they lie within `min` and `max` (a birthday in 30 is 1930).
*/
function inFullYear(date, min, max) {
	const typed = Number(date.slice(0, 4));
	if (typed > 99) return date;
	const last = (/* @__PURE__ */ new Date()).getFullYear() + 20;
	const [from, to] = [min, max].map((end) => end ? Number(end.slice(0, 4)) : null);
	let year = last - ((last - typed) % 100 + 100) % 100;
	if (to && year > to && year - 100 >= (from ?? 0)) year -= 100;
	else if (from && year < from && year + 100 <= last + 40 && year + 100 <= (to ?? Infinity)) year += 100;
	return `${year}${date.slice(4)}`;
}
/** The day of "2026-10-16T09:00". */
var dayOf = (value) => value?.slice(0, 10) || null;
/** Its time, "09:00" (without the seconds, if it has them). */
var timeOf = (value) => value?.slice(11, 16) || null;
//#endregion
export { endOfWeek as C, startOfMonth as D, monthGrid as E, startOfWeek as O, endOfMonth as S, isoDate as T, addYears as _, usePageLocale as a, daysBetween as b, weekdaysOf as c, formatDateRange as d, monthNames as f, addMonths as g, addDays as h, timeOf as i, weekday as k, dateFormatter as l, weekdayNames as m, inFullYear as n, useToday as o, todayDate as p, readDayHours as r, weekNumber as s, dayOf as t, formatDate as u, clampDate as v, isISODate as w, daysInMonth as x, dateParts as y };
