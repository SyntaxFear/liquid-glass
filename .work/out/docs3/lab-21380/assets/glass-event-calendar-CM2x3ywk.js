import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { Et as softButton, F as QUIET, G as TONE, It as useHoldsFocus, K as TRACED, N as POP, Ot as still, Q as fills, R as ROW_CORNERS, V as SLIDE, Vt as useValue, X as boardHeight, d as FOCUS_INSIDE, g as Glyph, k as PICKED, p as FROST_STUCK, u as FOCUS, v as Holding, w as LIST_ROWS, y as INK } from "./glass-parts-DyUxHPok.js";
import { o as GlassSwap, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { t as useRoving } from "./glass-roving-DuuCRqXK.js";
import { D as startOfMonth, E as monthGrid, O as startOfWeek, S as endOfMonth, a as usePageLocale, b as daysBetween, c as weekdaysOf, d as formatDateRange, g as addMonths, h as addDays, l as dateFormatter, m as weekdayNames, p as todayDate, t as dayOf, u as formatDate, w as isISODate } from "./glass-dates-CewpiWqR.js";
import { t as firstDayOfWeek } from "./week-COz3jgf5.js";
import { a as PopoverTitle, i as PopoverDescription, o as PopoverTrigger, r as PopoverContent, s as createPopoverController, t as Popover } from "./popover-Do2Qpl-V.js";
import { r as Page, t as GlassCalendar } from "./glass-calendar-TVFrLGlN.js";
import { c as raise, i as START, l as scrollersOf, n as SCROLL, o as drive, s as pull, t as RISE, u as toRest } from "./glass-sortable-DidWyn8f.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
import { a as SLACK, t as GLASS } from "./glass-sortable-list-CjEZJ4-I.js";
//#region src/components/liquid-glass/glass-event-days.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var DAY = 1440;
var ZERO = "1970-01-01";
var startOf = (day) => daysBetween(ZERO, day) * DAY;
var dayAt = (at) => addDays(ZERO, Math.floor(at / DAY));
var midnightOf = (at) => Math.floor(at / DAY) * DAY;
var two = (n) => String(n).padStart(2, "0");
var timeAt = (at) => `${two(Math.floor((at - midnightOf(at)) / 60))}:${two((at - midnightOf(at)) % 60)}`;
/** "2026-10-14T09:00". */
var momentAt = (at) => `${dayAt(at)}T${timeAt(at)}`;
/** The minute of the day in "09:30" (or "24:00"), and `null` where there is none. */
function minuteOf(time) {
	const [, hours, minutes] = /^(\d{2}):(\d{2})/.exec(time ?? "") ?? [];
	const minute = Number(hours) * 60 + Number(minutes);
	return hours && Number(minutes) < 60 && minute <= 1440 ? minute : null;
}
/** (What comes after the minutes is not read: seconds, and a "Z" or "+04:00", which would be a time zone.) */
function read(value) {
	const day = value?.slice(0, 10);
	if (!isISODate(day)) return null;
	const minute = minuteOf(value?.slice(11));
	return {
		day: startOf(day),
		minute
	};
}
/**
* When an event is. A start without a time is on whole days, and its end is the last of them. With a time
* and no end it lasts an hour. One that ends before it starts has no length. `null` where the start is no date.
*/
function spanOf({ start, end }) {
	const first = read(start);
	if (!first) return null;
	const last = read(end);
	if (first.minute === null) return {
		from: first.day,
		to: Math.max(first.day, last?.day ?? 0) + DAY,
		whole: true
	};
	const from = first.day + first.minute;
	const to = last ? last.day + (last.minute ?? 1440) : from + 60;
	return {
		from,
		to: Math.max(from, to),
		whole: false
	};
}
/** The two strings of an event. */
var timesOf = ({ from, to, whole }) => whole ? {
	start: dayAt(from),
	end: dayAt(to - DAY)
} : {
	start: momentAt(from),
	end: momentAt(to)
};
/** It has a lane over the hours, not a place among them: whole days, or a day and more. */
var isLong = ({ from, to, whole }) => whole || to - from >= 1440;
/** Whether it is on that day. (One without length is on the day it begins.) */
var isOn = ({ from, to }, day) => from < day + 1440 && (to > day || from === day);
/** The part of it that is on that day. */
var partOn = ({ from, to }, day) => ({
	from: Math.max(0, from - day),
	to: Math.min(DAY, to - day)
});
/** What comes first in a day: by its start, then the longer one. */
var byTime = (a, b) => a.from - b.from || b.to - a.to;
/** The hours that show: those asked for, and as many whole ones more as it takes to hold every part. */
function hoursFor(parts, from, to) {
	const [low, high] = from < to ? [from, to] : [0, DAY];
	return [Math.min(low, ...parts.map((part) => Math.floor(part.from / 60) * 60)), Math.max(high, ...parts.map((part) => Math.min(DAY, Math.max(Math.ceil(part.to / 60) * 60, Math.floor(part.from / 60) * 60 + 60))))];
}
/** As it is drawn: at least `least` minutes tall, and inside the hours that show. */
function drawnIn({ from, to }, [low, high], least) {
	const top = Math.max(low, Math.min(from, high - least));
	return {
		from: top,
		to: Math.min(high, Math.max(to, top + least))
	};
}
/**
* Parts that overlap stand side by side, each in the first column that is free by then; all that hang
* together have the same number of columns, and one with nothing beside it to its end reaches over them.
* (Give the parts as they are drawn. The answers are in the order the parts came in.)
*/
function columnsOf(parts) {
	const placed = [];
	const order = parts.map((_, i) => i).sort((a, b) => parts[a].from - parts[b].from || parts[b].to - parts[a].to || a - b);
	const overlaps = (a, b) => a.from < b.to && b.from < a.to;
	let group = [];
	let ends = [];
	const close = () => {
		for (const i of group) {
			const { column } = placed[i];
			const next = group.filter((other) => placed[other].column > column && overlaps(parts[i], parts[other])).map((other) => placed[other].column);
			placed[i] = {
				column,
				columns: ends.length,
				reach: Math.min(ends.length, ...next) - column
			};
		}
		group = [];
		ends = [];
	};
	for (const i of order) {
		if (parts[i].from >= Math.max(...ends)) close();
		const free = ends.findIndex((end) => end <= parts[i].from);
		const column = free < 0 ? ends.length : free;
		ends[column] = parts[i].to;
		placed[i] = {
			column,
			columns: 0,
			reach: 0
		};
		group.push(i);
	}
	close();
	return placed;
}
/**
* The lanes of the events in a row of days: what begins first is highest, then what is longer, then whole
* days, then the time; the `held` one is over all of them. Each has the highest lane that is free on all of
* its days. `null` for one that is on none of them.
*/
function lanesOf(spans, day, days, held = -1) {
	const lanes = spans.map((span) => {
		if (!(isOn(span, day) || span.from >= day && span.from < day + days * 1440)) return null;
		const from = Math.max(0, Math.floor((span.from - day) / DAY));
		return {
			from,
			to: Math.max(from + 1, Math.min(days, Math.ceil((span.to - day) / DAY))),
			lane: 0
		};
	});
	const order = lanes.flatMap((lane, i) => lane ? i : []);
	const rank = (i) => i === held ? 0 : 1;
	const at = (i) => lanes[i];
	order.sort((a, b) => rank(a) - rank(b) || at(a).from - at(b).from || at(b).to - at(b).from - (at(a).to - at(a).from) || Number(spans[b].whole) - Number(spans[a].whole) || spans[a].from - spans[b].from || a - b);
	const taken = [];
	for (const i of order) {
		const { from, to } = at(i);
		let lane = 0;
		while (taken[lane]?.slice(from, to).some(Boolean)) lane++;
		taken[lane] ??= [];
		for (let on = from; on < to; on++) taken[lane][on] = true;
		at(i).lane = lane;
	}
	return lanes;
}
/** What there is room for: with `room` lanes, which events do not show, and how many of them each day has. (Where some do not, the last lane is for the words that say so.) */
function hiddenIn(lanes, days, room) {
	const hidden = new Set(lanes.flatMap((lane, i) => lane && lane.lane >= room ? i : []));
	const more = Array.from({ length: days }, () => 0);
	for (let was = -1; was !== hidden.size;) {
		was = hidden.size;
		more.fill(0);
		for (const i of hidden) for (let on = lanes[i].from; on < lanes[i].to; on++) more[on]++;
		lanes.forEach((lane, i) => lane && lane.lane === room - 1 && more.slice(lane.from, lane.to).some(Boolean) && hidden.add(i));
	}
	return {
		hidden,
		more
	};
}
var snap = (at, step) => Math.round(at / step) * step;
/** The time it had, for a hand that has hardly gone up or down (09:10 stays 09:10 on another day), else the nearest step. */
var near = (at, was, step) => Math.abs(at - was) * 2 < step ? was : snap(at, step);
/** An event that was taken at one place and is held at another. The hours that show are `low` to `high`. */
function carried(span, grab, to, step, [low, high] = [0, DAY]) {
	const length = span.to - span.from;
	if (to.minute === null || isLong(span) && !span.whole) {
		if (grab.minute !== null) return {
			from: to.day,
			to: to.day + Math.max(1, Math.ceil(length / DAY)) * DAY,
			whole: true
		};
		const by = to.day - grab.day;
		return {
			...span,
			from: span.from + by,
			to: span.to + by
		};
	}
	if (grab.minute === null) {
		const from = to.day + Math.max(low, Math.min(high - step, Math.floor(to.minute / step) * step));
		return {
			from,
			to: Math.min(to.day + DAY, from + 60),
			whole: false
		};
	}
	const at = to.day + to.minute - (grab.day + grab.minute - span.from);
	let from = near(at, span.from + snap(at - span.from, DAY), step);
	if (midnightOf(span.from) === grab.day) from = Math.max(to.day + low, Math.min(to.day + Math.max(high - step, span.from - grab.day), from));
	return {
		from,
		to: from + length,
		whole: false
	};
}
/** The same event with its end taken elsewhere. It keeps one step, or one day, at least. */
function stretched(span, to, step) {
	const last = to.minute === null ? to.day + (span.whole ? DAY : ((span.to - 1) % DAY + DAY) % DAY + 1) : near(to.day + to.minute, span.to, step);
	return {
		...span,
		to: Math.max(last, span.whole ? midnightOf(span.from) + DAY : span.from + step)
	};
}
/** A new one, from the place that was pressed to the one the hand is at, before it or after it. */
function drawnFrom(press, to, step) {
	if (press.minute === null || to.minute === null) return {
		from: Math.min(press.day, to.day),
		to: Math.max(press.day, to.day) + DAY,
		whole: true
	};
	const first = Math.min(DAY - step, Math.floor(press.minute / step) * step);
	const last = snap(to.minute, step);
	return {
		from: press.day + Math.min(first, last),
		to: press.day + Math.max(first + step, last),
		whole: false
	};
}
/** A new one at a place that was only pressed: the day, or an hour from the half hour before. */
function pressedAt({ day, minute }) {
	if (minute === null) return {
		from: day,
		to: day + DAY,
		whole: true
	};
	const from = day + Math.min(1410, Math.floor(minute / 30) * 30);
	return {
		from,
		to: Math.min(day + DAY, from + 60),
		whole: false
	};
}
/** One press of an arrow key on an event that is held: by days, or to the next step of the clock; `end` moves its end alone. */
function nudged(span, by, step) {
	const { days = 0, steps = 0, end = false } = by;
	const to = (at) => at + days * DAY + (steps > 0 ? step * (Math.floor(at / step) + 1) - at : steps < 0 ? step * (Math.ceil(at / step) - 1) - at : 0);
	if (end) return {
		...span,
		to: Math.max(to(span.to), span.from + (span.whole ? DAY : Math.min(step, span.to - span.from || step)))
	};
	return {
		...span,
		from: to(span.from),
		to: to(span.from) + span.to - span.from
	};
}
/** The places of a day the arrow keys go through, from its morning on: its parts (`part` is which), and the half hours nothing is on. */
function stopsIn(parts, [low, high], free) {
	const stops = parts.map(({ from }, part) => ({
		at: from,
		part
	}));
	if (free) {
		for (let at = Math.ceil(low / 30) * 30; at + 30 <= high; at += 30) if (!parts.some(({ from, to }) => from < at + 30 && at < Math.max(to, from + 1))) stops.push({ at });
	}
	return stops.sort((a, b) => a.at - b.at || (a.part ?? 0) - (b.part ?? 0));
}
/** The clock of a language, or the 12 or 24 hours you ask for: a time ("09:30", "9:30 AM"), the same without its half of the day ("9:30"), a whole hour ("09:00", "9 AM"), and from one to another. */
function clockOf(locale, hourCycle) {
	const cycle = hourCycle && { hourCycle: hourCycle === 12 ? "h12" : "h23" };
	const twelve = /h1[12]/.test(dateFormatter(locale, {
		hour: "numeric",
		...cycle
	}).resolvedOptions().hourCycle ?? "");
	const full = dateFormatter(locale, {
		hour: twelve ? "numeric" : "2-digit",
		minute: "2-digit",
		...cycle
	});
	const short = twelve ? dateFormatter(locale, {
		hour: "numeric",
		...cycle
	}) : full;
	const words = (text) => text.replace(/[\s\u2009\u202f]/g, " ");
	const on = (minute) => Date.UTC(2001, 0, 1, 0, minute);
	return {
		time: (minute) => words(full.format(on(minute))),
		bare: (minute) => words(full.formatToParts(on(minute)).map((part) => part.type === "dayPeriod" ? "" : part.value).join("")).trim(),
		hour: (minute) => words((minute % 60 ? full : short).format(on(minute))),
		range: (from, to) => from === to ? words(full.format(on(from))) : from < to && to < 1440 ? words(full.formatRange(on(from), on(to))) : `${words(full.format(on(from)))} – ${words(full.format(on(to)))}`
	};
}
//#endregion
//#region src/components/liquid-glass/glass-event-calendar.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-event-calendar.tsx";
var LABELS = {
	today: "Today",
	previous: "Previous",
	next: "Next",
	view: "View",
	day: "Day",
	week: "Week",
	month: "Month",
	agenda: "Agenda",
	allDay: "All day",
	newEvent: "New event",
	more: (count) => `${count} more`,
	empty: "Nothing planned",
	help: "Space lifts it. Then the arrow keys move it, and with Shift its end; Space again lets it go and Escape puts it back.",
	lifted: (event, when) => `${event} lifted, ${when}`,
	moved: (_, when) => when,
	dropped: (event, when) => `${event} let go, ${when}`,
	cancelled: (event, when) => `${event} put back, ${when}`
};
var VIEWS = [
	"day",
	"week",
	"month",
	"agenda"
];
/** In a place narrower than this (px) seven days do not fit side by side. */
var NARROW = 640;
/** An event is drawn as tall as this many minutes at least: one line of words. */
var LEAST = 30;
/** A lane (px), and what a day of a month has over its lanes: its number. */
var LANE = 24;
var HEAD = 30;
/** The whole days show this many lanes over the hours, at most. */
var LONG_LANES = 3;
/** How the others make room: the kit's plain move. */
var MAKE_ROOM = SLIDE;
/** Where events were changed by hand and are not, a moment later (ms), nobody has taken the change: it goes back. */
var REFUSED = 100;
/** Under an event, light or dark as the pane is: the lines of the hours and the days do not run through its words. */
var GROUND = "bg-[#f7f7f9]/85 dark:bg-[#08090a]/80 [[data-glass-tone=light]_&]:bg-[#f7f7f9]/85 [[data-glass-tone=dark]_&]:bg-[#08090a]/80";
var RULE = "border-current/15";
var GUTTER = "w-13";
/** Half of a lane's bar, which so has the round ends of every control of the kit; an event among the hours has the same corners. */
var CORNERS = "rounded-[11px]";
/** An event, and what the pointer does to it. */
var EVENT = `absolute z-10 cursor-pointer ${CORNERS} p-0 text-start text-xs leading-4 select-none [-webkit-touch-callout:none] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current/10 after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-100 data-[open]:after:opacity-100 disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS} focus-visible:z-20`;
/** Before, or after, everything there is on a day. */
var FAR = 1e6;
var slotId = (day, at) => `${day} ${at}`;
var eventId = (day, value) => `${day}/${value}`;
var moreId = (day) => `${day}+`;
var never = () => () => {};
var onMinute = (change) => {
	let timer = 0;
	const wait = () => timer = window.setTimeout(() => (change(), wait()), 6e4 - Date.now() % 6e4 + 20);
	wait();
	document.addEventListener("visibilitychange", change);
	return () => {
		clearTimeout(timer);
		document.removeEventListener("visibilitychange", change);
	};
};
/** What time it is, "2026-10-14T10:24", minute by minute. `null` on the server and while hydrating. */
var useNow = (now) => (0, import_react.useSyncExternalStore)(now ? never : onMinute, () => now ?? `${todayDate()}T${(/* @__PURE__ */ new Date()).toTimeString().slice(0, 5)}`, () => now ?? null);
/** Whether this is a browser: how wide its place is, and so what shows, no server knows. */
var useHere = () => (0, import_react.useSyncExternalStore)(never, () => true, () => false);
var Shared = (0, import_react.createContext)(null);
/** When an event is, in words: its days, then its time. */
function whenIn(locale, clock, allDay) {
	const day = (at, width) => formatDate(dayAt(at), locale, {
		weekday: width,
		day: "numeric",
		month: width
	});
	return ({ from, to, whole }) => {
		const first = midnightOf(from);
		if (whole) return [to - from > 1440 ? formatDateRange(dayAt(from), dayAt(to - DAY), locale, {
			weekday: "short",
			day: "numeric",
			month: "long"
		}) : day(from, "long"), allDay];
		if (to <= first + 1440) return [day(from, "long"), clock.range(from - first, to - first)];
		return [`${day(from, "short")}, ${clock.time(from - first)} –`, `${day(to, "short")}, ${clock.time(to - midnightOf(to))}`];
	};
}
/** Its time on one of its days: a range, or what there is of it. */
var timeOn = ({ from, to, whole }, day, { clock, labels }) => whole || from <= day && to >= day + 1440 ? labels.allDay : from >= day && to <= day + 1440 ? clock.range(from - day, to - day) : from >= day ? `${clock.time(from - day)} –` : `– ${clock.time(to - day)}`;
/** The time on an event: when it begins, and when it ends where there is room for that. */
var timesIn = (clock, from, to) => [clock.time(from - midnightOf(from)), ...to === void 0 ? [] : [`– ${clock.time(to - midnightOf(to))}`]];
/** What does not fit on the line goes to one that is out of sight, whole. (The first too: something without a width stands before it.) */
var ONE_LINE = "flex h-4 flex-wrap content-start gap-x-1 overflow-hidden whitespace-nowrap before:-me-1 before:h-4 before:w-0 before:content-['']";
/** A name on several lines. No word is broken: one that is longer than its line is cut there with an ellipsis. (Safari sets none on a clamped text: there it is as high as its lines, and only cut below them.) */
var LINES = "line-clamp-(--lines) text-ellipsis supports-[font:-apple-system-body]:block supports-[font:-apple-system-body]:max-h-[calc(var(--lines)*1lh)]";
/** Side by side in a week there is no room for a word: one line of it. And where an ellipsis would take all there is (three and more), the first letters stand instead. */
var CUT = "@max-[36px]/words:[--lines:1]! @max-[36px]/words:whitespace-nowrap @max-[36px]/words:text-clip";
/** The colours of an event on the pane. (Neutral is the pane's own words, whose tone may not be the page's.) */
var washOf = (tone = "blue") => tone === "neutral" ? "bg-current/10" : `${TONE[tone].wash} ${TONE[tone].text}`;
var barOf = (tone = "blue") => tone === "neutral" ? "bg-current" : TONE[tone].solid;
/** What is on an event: the bar and the words, on a wash of its tone. `lines` is what its name may take; without them all is on one line. `full`: both its times, on two lines where one is too short, and none where not even one of them fits. (A finger is on the button, not on words that may change under it: a touch goes with its element.) */
function Face({ event, time = [], lines = 0, snug = false, full = false, plain = false, cut = "" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `pointer-events-none flex size-full gap-1.5 overflow-hidden rounded-[inherit] px-1.5 font-medium ${snug ? "py-0.5" : "py-1"} ${cut} ${plain ? "" : `${washOf(event.tone)} ${TRACED}`}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `w-[3px] shrink-0 rounded-full ${barOf(event.tone)} ${cut.includes("rounded-s") ? "invisible" : ""}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 297,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `@container/words min-w-0 flex-1 overflow-hidden ${lines ? "" : `${ONE_LINE} self-center`}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				dir: "auto",
				className: `w-fit max-w-full ${lines > 1 ? LINES : "block truncate"} ${CUT}`,
				style: { "--lines": lines },
				children: event.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 300,
				columnNumber: 9
			}, this), time.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `font-normal tabular-nums ${full ? "flex flex-wrap gap-x-1 whitespace-nowrap @max-[2.75rem]/words:hidden" : ONE_LINE} ${plain ? "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!" : ""}`,
				children: time.map((part) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: part }, part, false, {
					fileName: _jsxFileName,
					lineNumber: 306,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 304,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 299,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 295,
		columnNumber: 5
	}, this);
}
/** The button an event is: it opens the details, and it is what the hand takes. (A choice on the glass, `data-glass-pick`, is only one that is a line tall: the light of a choice is as wide as it is high, and an event of three hours would light the whole pane.) */
function EventPress({ event, id, span, tab, hidden = false, className, children, ...rest }) {
	const { when, help } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
		payload: `e:${event.value}`,
		"data-event-value": event.value,
		"data-event-locked": event.locked ? "" : void 0,
		"data-event-stop": id,
		"data-event-room": hidden === "lands" ? "" : void 0,
		"aria-hidden": hidden === "source" ? true : void 0,
		tabIndex: tab ? 0 : -1,
		"aria-label": [event.label, ...when(span)].join(", "),
		"aria-describedby": event.locked ? void 0 : help,
		className: `${className} ${hidden ? "opacity-0" : ""} ${hidden === "source" ? "pointer-events-none" : ""}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 323,
		columnNumber: 5
	}, this);
}
/** One among the hours. */
var HourEvent = (0, import_react.memo)(function HourEvent({ event, id, from, to, start, top, height, column, columns, reach, tab, hidden, end }) {
	const { clock } = (0, import_react.useContext)(Shared);
	const span = (0, import_react.useMemo)(() => ({
		from,
		to,
		whole: false
	}), [from, to]);
	const lines = height < 45 ? 0 : Math.max(1, Math.floor(height * 52 / 60 / 16 - .6) - 1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EventPress, {
		"data-glass-pick": lines ? void 0 : "",
		event,
		id,
		span,
		tab,
		hidden,
		style: boxed({
			from: top,
			to: top + height
		}, start, {
			column,
			columns,
			reach
		}),
		className: `${EVENT} ${GROUND}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
			event,
			lines,
			snug: height < 50,
			time: timesIn(clock, from, lines ? to : void 0)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 349,
			columnNumber: 7
		}, this), end && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-event-end": "",
			className: "absolute inset-x-0 bottom-0 z-10 h-2 cursor-ns-resize"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 351,
			columnNumber: 15
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 348,
		columnNumber: 5
	}, this);
});
/** Where a part of an event is in the column of its day. */
var boxed = ({ from, to }, start, { column, columns, reach }) => ({
	top: `calc((${from - start} / 60) * var(--hour) + 1px)`,
	height: `calc((${to - from} / 60) * var(--hour) - 2px)`,
	insetInlineStart: `${column / columns * 100}%`,
	width: `calc(${reach / columns * 100}% - 2px)`
});
/** The box of a bar, in the cell of the first day it shows on: as wide as its days. */
var barred = ({ from, to, lane }, head) => ({
	top: `${head + lane * LANE}px`,
	height: `22px`,
	insetInlineStart: "2px",
	width: `calc(${(to - from) * 100}% - 5px)`
});
/** What has no beginning, or no end, in this row is cut off square there. */
var cutOf = (span, row, days) => `${span.from < row.day ? "rounded-s-none" : ""} ${span.to > row.day + days * 1440 ? "rounded-e-none" : ""}`;
var ROOM = `absolute ${CORNERS} bg-current/10`;
var SIDES = [
	"x",
	"y",
	"w",
	"h"
];
var boxOf = (el) => {
	const { left: x, top: y, width: w, height: h } = el.getBoundingClientRect();
	return {
		x,
		y,
		w,
		h
	};
};
var same = (a, b) => a.from === b.from && a.to === b.to && a.whole === b.whole;
/** (A page that is on its way out leaves a copy: it has no part in this.) */
var all = (root, what) => [...root?.querySelectorAll(what) ?? []].filter((el) => !el.closest("[data-glass-left]"));
/**
* What takes an event, a new one or the end of one, and how it goes after the hand or the keys. The
* calendar shows it at the step it is at, as a room (`data-event-room`), with the others beside it; the
* glass is where the hand is, on the engine's frame, and goes to its room once it is let go.
*/
function useHand(does) {
	const [held, setHeld] = (0, import_react.useState)(null);
	const pane = (0, import_react.useRef)(null);
	const hand = (0, import_react.useRef)(null);
	const holding = (0, import_react.useRef)(null);
	const release = (0, import_react.useRef)(null);
	/** The one that was made: it opens once it is there. */
	const opens = (0, import_react.useRef)(null);
	const latest = (0, import_react.useRef)({
		...does,
		held,
		frame: (_) => false,
		drop: (_) => {}
	});
	const roomOf = (h) => {
		const rooms = all(does.root.current, "[data-event-room]");
		return rooms.length ? rooms[h.part < 0 ? rooms.length - 1 : Math.min(h.part, rooms.length - 1)] : null;
	};
	const run = () => void (release.current ??= drive((dt) => latest.current.frame(dt)));
	/** The day under a point, or nearest to it, and the minute where it has hours. */
	const placeAt = ({ x, y }, only) => {
		const root = latest.current.root.current;
		const top = root?.querySelector("[data-event-top]")?.getBoundingClientRect().bottom ?? -Infinity;
		const box = root?.querySelector("[data-event-scroll]")?.getBoundingClientRect();
		let best = null;
		let least = Infinity;
		for (const cell of all(root, "[data-event-day]")) {
			const hours = cell.dataset.eventHours !== void 0;
			const day = Number(cell.dataset.eventDay);
			if (only && (only.whole === hours || (only.day ?? day) !== day)) continue;
			const r = cell.getBoundingClientRect();
			const [from, to] = hours ? [Math.max(r.top, top), Math.min(r.bottom, box?.bottom ?? Infinity)] : [r.top, r.bottom];
			const far = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(from - y, 0, y - to));
			if (far >= least) continue;
			least = far;
			const [low, high] = latest.current.hours.current;
			best = {
				day,
				minute: hours ? clamp(low + (clamp(y, from, to) - r.top) / r.height * (high - low), low, high) : null
			};
		}
		return best;
	};
	/** Where it would be, by where the pointer is. */
	const aim = (h) => {
		const { held: it, step, hours, say } = latest.current;
		if (!it) return;
		const whole = h.press.minute === null;
		const to = placeAt(h.pointer, h.what === "move" ? void 0 : {
			whole,
			day: whole ? void 0 : h.press.day
		});
		if (!to) return;
		const span = h.what === "move" ? carried(it.was, h.press, to, step, hours.current) : h.what === "end" ? stretched(it.was, to, step) : drawnFrom(h.press, to, step);
		if (same(span, h.span)) return;
		h.span = span;
		h.busy = performance.now() + MAKE_ROOM.duration + 50;
		setHeld({
			...it,
			span
		});
		say("moved", it.event.label, span);
	};
	/** Scrolls what the pointer is at the upper or lower edge of: the innermost box that still can. An event that lies there can be taken and carried sideways, and nothing runs away under it. What is around the calendar only brings the rest of it into sight. */
	const scroll = (h, dt) => {
		const root = latest.current.root.current;
		if (!root || isLong(h.span) && !latest.current.month) return false;
		const top = root.querySelector("[data-event-top]")?.getBoundingClientRect().bottom ?? 0;
		const whole = root.getBoundingClientRect();
		const y = h.pointer.y;
		for (const { box, deep } of h.boxes) {
			const own = root.contains(box);
			const page = box === document.scrollingElement;
			const r = box.getBoundingClientRect();
			const [from, to] = page ? [0, innerHeight] : [Math.max(0, r.top, own ? top : 0), Math.min(innerHeight, r.bottom)];
			if (to <= from) continue;
			deep[0] = Math.min(deep[0], Math.max(0, from + SCROLL.edge - Math.max(y, h.from.y)));
			deep[1] = Math.min(deep[1], Math.max(0, Math.min(y, h.from.y) - to + SCROLL.edge));
			const way = pull(y, from - deep[0], to + deep[1]);
			if (!way || box.scrollHeight <= box.clientHeight || !own && (way < 0 ? whole.top >= from : whole.bottom <= to)) continue;
			h.carry += way * SCROLL.speed * dt;
			const by = Math.trunc(h.carry);
			const was = box.scrollTop;
			if (by) box.scrollTo({
				top: was + by,
				behavior: "instant"
			});
			h.carry -= by;
			if (by && box.scrollTop === was) continue;
			h.busy = performance.now() + 32;
			return true;
		}
		return false;
	};
	const write = (h, gone) => {
		const el = pane.current;
		if (!el) return;
		const lift = clamp(h.lift.x);
		const { x, y, w, h: tall } = h.at;
		Object.assign(el.style, {
			translate: `${x.toFixed(2)}px ${y.toFixed(2)}px`,
			width: `${w.toFixed(2)}px`,
			height: `${tall.toFixed(2)}px`,
			scale: still() ? "" : (1 + RISE * h.lift.x).toFixed(4),
			opacity: gone ? lift.toFixed(3) : ""
		});
		el.firstElementChild.style.opacity = lift.toFixed(3);
		const lies = h.by || h.waits || gone || latest.current.month || isLong(h.span) ? 0 : 1 - lift;
		const board = lies && latest.current.root.current?.querySelector("[data-event-scroll]");
		const over = board ? (board.querySelector("[data-event-top]")?.getBoundingClientRect().bottom ?? 0) - y : 0;
		const under = board ? y + tall - board.getBoundingClientRect().bottom : 0;
		const cut = (by) => by > 0 ? `${(by * lies).toFixed(2)}px` : "-80px";
		el.style.clipPath = over > 0 || under > 0 ? `inset(${cut(over)} -80px ${cut(under)})` : "";
		el.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));
		const now = performance.now();
		if (now > h.busy + 32 || now - h.pictured < 32) return;
		h.pictured = now;
		el.dispatchEvent(new Event("scroll"));
	};
	const frame = (dt) => {
		const h = hand.current;
		if (!h) {
			release.current = null;
			return false;
		}
		const t = clamp(dt, .001, 1 / 30);
		let moving = false;
		if (h.by === "pointer" && h.went) {
			if (scroll(h, t)) moving = true;
			aim(h);
		}
		const el = roomOf(h);
		const room = el && boxOf(el);
		if (h.by === "pointer" && h.what === "move") h.at = {
			...h.at,
			x: h.pointer.x - h.grab.x,
			y: h.pointer.y - h.grab.y
		};
		else if (room) {
			for (const side of SIDES) {
				if (toRest(h.off[side], SPRINGS.slide, t)) moving = true;
				h.at[side] = room[side] + h.off[side].x;
			}
			if (h.by === "pointer" && h.went && h.press.minute !== null) {
				const up = h.what === "draw" && h.span.from < h.press.day + h.press.minute - latest.current.step;
				const least = Math.min(room.h, 22);
				if (up) h.at.y = Math.min(h.pointer.y, room.y + room.h - least);
				h.at.h = up ? room.y + room.h - h.at.y : Math.max(least, h.pointer.y - room.y);
			}
		}
		const gone = !h.by && !h.waits && !room;
		const down = !h.by && !h.waits && Math.abs(h.off.x.x) + Math.abs(h.off.y.x) + Math.abs(h.off.h.x) < 24;
		if (stepSpring(h.lift, down || gone ? 0 : 1, down || gone ? SPRINGS.budIn : SPRINGS.press, t)) moving = true;
		write(h, gone);
		if (h.waits || performance.now() < h.busy + 64) moving = true;
		if (!h.by && !moving) {
			hand.current = null;
			release.current = null;
			setHeld(null);
			return false;
		}
		if (!moving) release.current = null;
		return moving;
	};
	const stop = () => {
		holding.current?.abort();
		holding.current = null;
	};
	/** Lets it go where it is, or puts it back. */
	const drop = (back = false) => {
		const h = hand.current;
		const { held: it, change, create, say, movable, can, show } = latest.current;
		if (!h?.by || !it) return;
		if (h.by === "pointer" && h.went && !back) aim(h);
		stop();
		if (h.by === "pointer" && !it.fresh) h.led = true;
		h.by = null;
		back ||= it.fresh ? !can : !movable;
		const span = back ? it.was : h.span;
		if (!back || !it.fresh) say(back ? "cancelled" : "dropped", it.event.label, span);
		h.busy = performance.now() + MAKE_ROOM.duration + 50;
		const waits = (next) => {
			h.waits = window.setTimeout(() => {
				h.waits = 0;
				setHeld((now) => now && {
					...now,
					phase: "lands"
				});
			}, REFUSED);
			setHeld({
				...next,
				span,
				phase: "waits"
			});
		};
		if (it.fresh) {
			const made = back ? null : create(span);
			if (made) waits({
				...it,
				event: made,
				fresh: false
			});
			else setHeld({
				...it,
				phase: "lands"
			});
		} else if (same(span, it.was)) {
			show(span);
			setHeld({
				...it,
				span,
				phase: "lands"
			});
		} else {
			waits(it);
			change(it.event, span);
		}
		run();
	};
	const begin = (what, by, { event, span }, press, pointer, from, part) => {
		const { say, onLift, root } = latest.current;
		clearTimeout(hand.current?.waits);
		onLift();
		const spring = () => ({
			x: 0,
			v: 0
		});
		const at = from ? boxOf(from) : {
			x: 0,
			y: 0,
			w: 0,
			h: 0
		};
		const h = {
			what,
			by,
			led: by === "keys",
			span,
			part,
			press,
			pointer,
			grab: {
				x: pointer.x - at.x,
				y: pointer.y - at.y
			},
			went: false,
			at,
			off: {
				x: spring(),
				y: spring(),
				w: spring(),
				h: spring()
			},
			lift: spring(),
			from: pointer,
			boxes: [],
			carry: 0,
			busy: 0,
			pictured: 0,
			waits: 0
		};
		hand.current = h;
		(0, import_react_dom.flushSync)(() => setHeld({
			event,
			was: span,
			span,
			fresh: !from,
			led: h.led,
			phase: "held"
		}));
		const room = roomOf(h);
		if (!from && room) {
			h.at = boxOf(room);
			h.grab = {
				x: pointer.x - h.at.x,
				y: pointer.y - h.at.y
			};
		}
		const el = pane.current;
		if (el) raise(el, h.at);
		if (by === "keys") el?.focus({ preventScroll: true });
		h.boxes = scrollersOf(root.current?.querySelector("[data-event-scroll]") ?? root.current).map((box) => ({
			box,
			deep: [Infinity, Infinity]
		}));
		write(h, false);
		say("lifted", event.label, span);
		run();
	};
	/** The click at the end of a drag is a press on nothing. It comes when the button is let go, whatever has ended the drag before, and after a finger a while later. */
	const hush = (touch) => {
		const over = new AbortController();
		const how = {
			signal: over.signal,
			capture: true
		};
		window.addEventListener("click", (click) => {
			if (!click.detail) return;
			click.stopPropagation();
			click.preventDefault();
		}, how);
		window.addEventListener("pointerup", () => setTimeout(() => over.abort(), touch ? 300 : 0), how);
		window.addEventListener("pointerdown", () => over.abort(), how);
	};
	const listen = () => {
		holding.current = new AbortController();
		const { signal } = holding.current;
		return (type, does) => window.addEventListener(type, does, {
			signal,
			capture: true
		});
	};
	const press = (event) => {
		if (event.defaultPrevented || event.button !== 0 || !event.isPrimary) return;
		if (hand.current?.by) return drop();
		const { items, movable, can, fresh } = latest.current;
		const target = event.target;
		const block = target.closest("[data-event-value]");
		const cell = target.closest("[data-event-day]");
		if (!cell || !block && target.closest("button")) return;
		const item = block && items.find((one) => one.event.value === block.dataset.eventValue);
		if (block ? !item || !movable || item.event.locked || block.matches(":disabled") : !can) return;
		stop();
		const touch = event.pointerType !== "mouse";
		const from = {
			x: event.clientX,
			y: event.clientY
		};
		const at = placeAt(from, { whole: cell.dataset.eventHours === void 0 });
		if (!at) return;
		const lift = () => {
			if (item && block) {
				const parts = all(does.root.current, "[data-event-value]").filter((el) => el.dataset.eventValue === item.event.value);
				begin(target.closest("[data-event-end]") ? "end" : "move", "pointer", item, at, from, block, target.closest("[data-event-end]") ? -1 : parts.indexOf(block));
			} else if (touch) {
				const span = pressedAt(at);
				begin("move", "pointer", {
					event: fresh(span),
					span
				}, at, from, null, 0);
			} else {
				const span = drawnFrom(at, at, latest.current.step);
				begin("draw", "pointer", {
					event: fresh(span),
					span
				}, at, from, null, 0);
			}
			getGlassEngine()?.dim(event.pointerId);
			hush(touch);
		};
		const mine = () => hand.current?.by === "pointer";
		const on = listen();
		const signal = holding.current.signal;
		const wait = touch ? window.setTimeout(() => target.isConnected ? lift() : stop(), START.hold) : 0;
		signal.addEventListener("abort", () => clearTimeout(wait));
		on("pointermove", (move) => {
			if (move.pointerId !== event.pointerId) return;
			if (!touch && !move.buttons) return mine() ? drop() : stop();
			const now = {
				x: move.clientX,
				y: move.clientY
			};
			const far = Math.hypot(now.x - from.x, now.y - from.y);
			if (!mine()) {
				if (touch && far > START.finger) stop();
				if (touch || far < START.mouse) return;
				lift();
			}
			const h = hand.current;
			if (!h) return;
			move.stopPropagation();
			h.pointer = now;
			h.went ||= far > START.mouse;
			run();
		});
		window.addEventListener("touchmove", (move) => mine() && (move.cancelable && move.preventDefault(), move.stopPropagation()), {
			signal,
			capture: true,
			passive: false
		});
		on("pointerup", (up) => {
			if (up.pointerId !== event.pointerId) return;
			if (hand.current?.went) hand.current.pointer = {
				x: up.clientX,
				y: up.clientY
			};
			if (mine()) drop();
			else stop();
		});
		on("pointercancel", (gone) => gone.pointerId === event.pointerId && (mine() ? drop(true) : stop()));
		on("scroll", () => mine() && run());
		on("contextmenu", (menu) => touch && mine() && menu.preventDefault());
		on("keydown", keys);
		window.addEventListener("selectstart", (select) => mine() && select.preventDefault(), {
			signal,
			capture: true
		});
	};
	/** Space on an event. */
	const lift = (block) => {
		const { items, movable } = latest.current;
		const item = items.find((one) => one.event.value === block.dataset.eventValue);
		if (!item || !movable || item.event.locked) return;
		stop();
		const { x, y } = boxOf(block);
		begin("move", "keys", item, {
			day: midnightOf(item.span.from),
			minute: null
		}, {
			x,
			y
		}, block, 0);
		const on = listen();
		on("keydown", keys);
		on("focusout", (out) => {
			if (out.target !== pane.current || !document.hasFocus()) return;
			if (hand.current) hand.current.led = false;
			drop();
		});
	};
	const keys = (event) => {
		const h = hand.current;
		const { held: it, month, step, say, show, root } = latest.current;
		if (!h?.by || !it) return;
		const own = () => {
			event.preventDefault();
			event.stopPropagation();
		};
		if (event.key === "Escape") {
			own();
			return drop(true);
		}
		if (h.by !== "keys") return;
		if (event.key === " " || event.key === "Enter") {
			own();
			return event.repeat ? void 0 : drop();
		}
		const rtl = root.current && getComputedStyle(root.current).direction === "rtl" ? -1 : 1;
		const x = event.key === "ArrowRight" ? rtl : event.key === "ArrowLeft" ? -rtl : 0;
		const y = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
		if (!x && !y) return;
		own();
		const long = isLong(h.span);
		const end = event.shiftKey;
		if (end && (month || long ? !x || !long : !y)) return;
		const span = nudged(h.span, month ? {
			days: x || y * 7,
			end
		} : long ? {
			days: x,
			end
		} : {
			days: x,
			steps: y,
			end
		}, step);
		if (same(span, h.span)) return;
		h.span = span;
		h.part = end ? -1 : 0;
		h.busy = performance.now() + MAKE_ROOM.duration + 50;
		show(end ? {
			...span,
			from: span.to - 1
		} : span);
		setHeld({
			...it,
			span
		});
		say("moved", it.event.label, span);
		run();
	};
	latest.current = {
		...does,
		held,
		frame,
		drop
	};
	(0, import_react.useLayoutEffect)(() => {
		const h = hand.current;
		const el = h && roomOf(h);
		if (!h || !el || h.by === "pointer" && h.what === "move") return;
		if (h.by === "keys") el.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
		const room = boxOf(el);
		for (const side of SIDES) h.off[side].x = still() ? 0 : h.at[side] - room[side];
		if (h.led && held?.phase === "lands") {
			h.led = false;
			const on = document.activeElement;
			if (!on || on === document.body || does.root.current?.contains(on) || pane.current?.contains(on)) el.focus({ preventScroll: true });
		}
		run();
	});
	(0, import_react.useLayoutEffect)(() => {
		const h = hand.current;
		const it = latest.current.held;
		if (!h || !it || it.fresh) return;
		if (h.waits) {
			clearTimeout(h.waits);
			h.waits = 0;
		} else if (it.phase === "lands" || does.events.some((one) => one.value === it.event.value)) return;
		stop();
		h.by = null;
		setHeld({
			...it,
			phase: "lands"
		});
		run();
	}, [does.events]);
	(0, import_react.useLayoutEffect)(() => {
		const it = latest.current.held;
		if (it && !(it.fresh ? does.can : does.movable)) latest.current.drop(true);
	}, [does.movable, does.can]);
	(0, import_react.useEffect)(() => () => {
		stop();
		clearTimeout(hand.current?.waits);
		hand.current = null;
		release.current?.();
		release.current = null;
	}, []);
	const { root } = does;
	(0, import_react.useEffect)(() => {
		const el = root.current;
		const own = (event) => hand.current?.by === "pointer" && event.cancelable && event.preventDefault();
		el?.addEventListener("touchmove", own, { passive: false });
		return () => el?.removeEventListener("touchmove", own);
	}, [root]);
	return {
		held,
		pane,
		press,
		lift,
		opens
	};
}
var byLabel = (a, b) => Number(isLong(b.span)) - Number(isLong(a.span)) || byTime(a.span, b.span);
function Board({ events, setEvents, onEventChange, onCreate, renderEvent, view, narrow, date, setDate, openDay, now, recall, hours: asked, step, weekStartsOn, movable, words, control }) {
	const { locale, labels, clock, when } = words;
	const root = (0, import_react.useRef)(null);
	const [said, setSaid] = (0, import_react.useState)("");
	const [spot, setSpot] = (0, import_react.useState)(null);
	const [room, setRoom] = (0, import_react.useState)(3);
	const take = (0, import_react.useRef)(false);
	const lists = view === "agenda" || view === "month" && narrow;
	const month = view === "month" && !narrow;
	const timed = view === "day" || view === "week";
	const today = dayOf(now);
	const items = (0, import_react.useMemo)(() => events.flatMap((event) => ((span) => span ? [{
		event,
		span
	}] : [])(spanOf(event))), [events]);
	const here = startOf(date);
	const first = startOf(view === "day" ? date : view === "week" ? startOfWeek(date, weekStartsOn) : date);
	const frozen = (0, import_react.useRef)(asked);
	const hand = useHand({
		root,
		events,
		items,
		step,
		hours: frozen,
		movable,
		can: !!onCreate,
		month,
		change: (event, span) => {
			const was = events.find((one) => one.value === event.value) ?? event;
			const next = {
				...was,
				...timesOf(span)
			};
			setEvents(events.map((one) => one.value === event.value ? next : one));
			onEventChange?.(next, was);
		},
		create: (span) => create(span),
		fresh: (span) => ({
			value: "",
			label: labels.newEvent,
			...timesOf(span)
		}),
		say: (what, event, span) => setSaid(labels[what](event, when(span).join(", "))),
		show: ({ from }) => days.some((day) => day === midnightOf(from)) || setDate(dayAt(from)),
		onLift: () => control.close()
	});
	const { held } = hand;
	const create = (span) => {
		const made = onCreate?.(timesOf(span)) || null;
		if (!made) return null;
		hand.opens.current = made.value;
		setEvents([...events, made]);
		return made;
	};
	/** Until the change is taken, the one that is held is where the hand has it, and the others make room for it there. */
	const draft = held && held.phase !== "lands" ? held : null;
	const shown = (0, import_react.useMemo)(() => {
		if (!draft) return items;
		const one = {
			event: draft.event,
			span: draft.span
		};
		return items.some((item) => item.event.value === one.event.value) ? items.map((item) => item.event.value === one.event.value ? one : item) : [...items, one];
	}, [items, draft]);
	const isRoom = (item) => !!draft && item.event === draft.event;
	const isHidden = (item) => !!held && item.event.value === held.event.value;
	const rowOf = (day, count, from, most) => {
		const spans = from.map((item) => item.span);
		const held = from.findIndex(isRoom);
		let lanes = lanesOf(spans, day, count);
		if (hiddenIn(lanes, count, most).hidden.has(held)) lanes = lanesOf(spans, day, count, held);
		const { hidden, more } = hiddenIn(lanes, count, most);
		const bars = from.flatMap((item, i) => lanes[i] && !hidden.has(i) ? [{
			...item,
			...lanes[i]
		}] : []);
		return {
			day,
			bars,
			more,
			lanes: Math.max(0, ...bars.map((bar) => bar.lane + 1), more.some(Boolean) ? most : 0)
		};
	};
	const weeks = (0, import_react.useMemo)(() => month ? monthGrid(date, {
		weekStartsOn,
		fixedWeeks: false
	}).map((week) => week.map(startOf)) : [], [
		month,
		date.slice(0, 7),
		weekStartsOn
	]);
	const days = view === "day" ? [first] : view === "week" ? Array.from({ length: 7 }, (_, i) => first + i * DAY) : weeks.flat();
	const rows = month ? weeks.map((week) => rowOf(week[0], 7, shown, room)) : timed ? [rowOf(first, days.length, shown.filter((item) => isLong(item.span)), LONG_LANES)] : [];
	const parts = timed ? days.map((day) => shown.filter(({ span }) => !isLong(span) && isOn(span, day)).sort((a, b) => byTime(a.span, b.span))) : [];
	if (timed && !(held?.phase === "held" && !held.led)) frozen.current = hoursFor(days.flatMap((day, i) => parts[i].map(({ span }) => partOn(span, day))), ...asked);
	const [low, high] = frozen.current;
	const columns = parts.map((list, i) => {
		const boxes = list.map(({ span }) => drawnIn(partOn(span, days[i]), [low, high], LEAST));
		const places = columnsOf(boxes);
		return list.map((item, k) => ({
			...item,
			box: boxes[k],
			place: places[k]
		}));
	});
	const agenda = (0, import_react.useMemo)(() => {
		if (!lists) return [];
		const from = view === "agenda" ? startOf(startOfMonth(date)) : here;
		const count = view === "agenda" ? Number(endOfMonth(date).slice(8)) : 1;
		return Array.from({ length: count }, (_, i) => from + i * DAY).map((day) => ({
			day,
			list: items.filter(({ span }) => isOn(span, day)).sort((a, b) => Number(span24(b, day)) - Number(span24(a, day)) || byTime(a.span, b.span))
		})).filter(({ list }) => list.length || view !== "agenda");
	}, [
		items,
		view,
		lists,
		date,
		here
	]);
	const stops = /* @__PURE__ */ new Map();
	for (const row of rows) for (let i = 0; i < (month ? 7 : days.length); i++) {
		const day = row.day + i * DAY;
		const list = row.bars.filter((bar) => bar.from <= i && i < bar.to && !isRoom(bar)).map((bar) => ({
			id: eventId(row.day + bar.from * DAY, bar.event.value),
			at: bar.lane - 100
		}));
		if (row.more[i]) list.push({
			id: moreId(day),
			at: -50
		});
		if (month) list.unshift({
			id: slotId(day, -200),
			at: -200
		});
		else if (onCreate) list.push({
			id: slotId(day, -1),
			at: -1
		});
		stops.set(day, list.sort((a, b) => a.at - b.at));
	}
	columns.forEach((list, i) => {
		const own = list.filter((block) => !isRoom(block));
		stops.set(days[i], [...stops.get(days[i]) ?? [], ...stopsIn(own.map(({ box }) => box), [low, high], !!onCreate).map(({ at, part }) => ({
			at,
			id: part === void 0 ? slotId(days[i], at) : eventId(days[i], own[part].event.value)
		}))]);
	});
	for (const { day, list } of agenda) if (list.length) stops.set(day, list.map(({ event }, at) => ({
		id: eventId(day, event.value),
		at
	})));
	const nearest = (list, at) => list?.reduce((best, stop) => !best || Math.abs(stop.at - at) < Math.abs(best.at - at) ? stop : best, void 0);
	const homes = [...stops.keys()].filter((day) => stops.get(day)?.length);
	const home = homes.find((day) => day === (spot?.day ?? here)) ?? homes.find((day) => day >= here) ?? homes.at(-1);
	const morning = today && startOf(today) === home ? minuteOf(now?.slice(11)) ?? 480 : 480;
	const list = home === void 0 ? void 0 : stops.get(home);
	const height = spot?.at ?? (timed ? morning : -200);
	const current = spot?.id && spot.day === home && list?.find(({ id }) => id === spot.id) || nearest(list, height);
	const tab = current?.id;
	/** Space on it lifts it. (On any other it is a press.) */
	const lifts = ({ dataset }) => movable && dataset.eventValue !== void 0 && dataset.eventLocked === void 0;
	const go = (day, at) => {
		take.current = true;
		setSpot({
			day,
			at,
			id: nearest(stops.get(day), at)?.id
		});
		setDate(dayAt(day));
	};
	const onKeyDown = (event) => {
		const stop = event.target.closest("[data-event-stop]");
		const page = event.key === "PageDown" ? 1 : event.key === "PageUp" ? -1 : 0;
		if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
		if (page && event.target === event.currentTarget) {
			event.preventDefault();
			return go(startOf(turned(date, view, page)), height);
		}
		if (!stop || home === void 0 || !list || !current) return;
		if (event.key === " " && lifts(stop)) {
			event.preventDefault();
			return event.repeat ? void 0 : hand.lift(stop);
		}
		const rtl = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
		const x = event.key === "ArrowRight" ? rtl : event.key === "ArrowLeft" ? -rtl : 0;
		const y = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
		const row = startOf(startOfWeek(dayAt(home), weekStartsOn));
		if (y) {
			const next = list[list.indexOf(current) + y];
			const over = month ? home + 7 * y * DAY : view === "agenda" ? homes[homes.indexOf(home) + y] : void 0;
			if (next) go(home, next.at);
			else if (over !== void 0) go(over, -1e6 * y);
		} else if (x && !lists) go(home + x * DAY, current.at);
		else if (page) go(startOf(turned(dayAt(home), view, page)), current.at);
		else if (event.key === "Home" || event.key === "End") {
			const end = event.key === "End";
			if (month || view === "week") go(end ? row + 6 * DAY : row, current.at);
			else go(view === "agenda" ? homes.at(end ? -1 : 0) : home, end ? FAR : -1e6);
		} else return;
		event.preventDefault();
	};
	const within = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		const at = document.activeElement;
		const none = tab === void 0;
		const lost = within.current && !held && (at === document.body || at === root.current && !none);
		if (!take.current && !lost) return;
		const el = !none ? all(root.current, "[data-event-stop]").find((one) => one.dataset.eventStop === tab) : take.current || view !== "month" ? root.current : null;
		if (!el) return;
		take.current = false;
		el.focus({ preventScroll: true });
		if (!none) el.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
	});
	(0, import_react.useLayoutEffect)(() => {
		const value = hand.opens.current;
		if (!value || held) return;
		if (!items.some(({ event }) => event.value === value)) return;
		hand.opens.current = null;
		all(root.current, "[data-event-value]").find((one) => one.dataset.eventValue === value)?.click();
	}, [
		items,
		held,
		hand.opens
	]);
	useMakingRoom(root, `${view} ${month ? date.slice(0, 7) : first} ${low}`);
	const count = weeks.length;
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current?.querySelector("[data-event-weeks]");
		if (!el || !count) return;
		const watch = new ResizeObserver(() => setRoom(Math.max(1, Math.floor((el.clientHeight / count - HEAD) / LANE))));
		watch.observe(el);
		return () => watch.disconnect();
	}, [count, narrow]);
	const quiet = (0, import_react.useRef)(false);
	const shut = (0, import_react.useRef)(-Infinity);
	const make = (place) => {
		const span = pressedAt(place);
		if (create(span)) setSpot({
			day: place.day,
			at: place.minute ?? -1
		});
	};
	const onPointerDown = (event) => {
		quiet.current = !!event.target.closest("[data-event-value]") || control.isOpen() || performance.now() - shut.current < 60 || !!root.current?.closest("fieldset")?.matches(":disabled");
		if (!quiet.current || event.target.closest("[data-event-value]")) hand.press(event);
	};
	const onClick = (event) => {
		const target = event.target;
		const cell = target.closest("[data-event-day]");
		if (!onCreate || !event.detail || quiet.current || !cell || target.closest("button")) return;
		const { top, height } = cell.getBoundingClientRect();
		make({
			day: Number(cell.dataset.eventDay),
			minute: cell.dataset.eventHours === void 0 ? null : clamp(low + (event.clientY - top) / height * (high - low), low, high - 1)
		});
	};
	const props = {
		days,
		rows,
		columns,
		hours: [low, high],
		tab,
		today: today ? startOf(today) : null,
		minute: minuteOf(now?.slice(11)),
		movable,
		make: onCreate ? make : null,
		isRoom,
		isHidden,
		openDay,
		items,
		held
	};
	const board = {
		onPointerDown,
		onClick,
		onKeyDown,
		onKeyUp: (event) => event.key === " " && lifts(event.target) && event.preventDefault(),
		onFocus: (event) => {
			const id = event.target.dataset.eventStop;
			const day = homes.find((one) => stops.get(one)?.some((stop) => stop.id === id) && (one === home || !list?.some((stop) => stop.id === id)));
			within.current = true;
			if (id && day !== void 0 && id !== tab) setSpot({
				day,
				at: stops.get(day)?.find((stop) => stop.id === id)?.at ?? 0,
				id
			});
		},
		onBlur: () => void setTimeout(() => within.current = !!root.current?.contains(document.activeElement))
	};
	const tall = !held || month || isLong(held.was) ? 0 : held.span.whole ? held.was.to - held.was.from : held.span.to - held.span.from;
	const [payload, setPayload] = (0, import_react.useState)("");
	const chosen = items.find(({ event }) => `e:${event.value}` === payload);
	const last = (0, import_react.useRef)(void 0);
	if (chosen) last.current = chosen;
	const details = payload.startsWith("e:") ? chosen ?? last.current : void 0;
	const listed = payload.startsWith("d:") ? Number(payload.slice(2)) : null;
	const inside = (0, import_react.useRef)(null);
	const beside = (0, import_react.useRef)(null);
	const pressed = (0, import_react.useRef)(payload);
	pressed.current = payload;
	const opener = () => {
		const now = all(root.current, "[data-event-stop][data-open]")[0] ?? (beside.current?.isConnected ? beside.current : all(root.current, "[data-event-value]").find((el) => `e:${el.dataset.eventValue}` === pressed.current));
		beside.current = now ?? beside.current;
		return now;
	};
	const anchor = (0, import_react.useRef)({ getBoundingClientRect: () => (opener() ?? beside.current ?? root.current).getBoundingClientRect() });
	const [below, setBelow] = (0, import_react.useState)(false);
	const [opens, setOpens] = (0, import_react.useState)(0);
	(0, import_react.useLayoutEffect)(() => {
		if (!control.isOpen()) return;
		const at = anchor.current.getBoundingClientRect();
		setBelow(at.left < DETAILS && document.documentElement.clientWidth - at.right < DETAILS);
	}, [
		payload,
		opens,
		control
	]);
	(0, import_react.useEffect)(() => {
		if (control.isOpen() && document.activeElement === document.body) inside.current?.closest("[role=dialog]")?.focus({ preventScroll: true });
	}, [payload, control]);
	const [change, hold] = useHoldsFocus((open, { reason }) => {
		if (open) setOpens((n) => n + 1);
		else if (reason === "outside-press") shut.current = performance.now();
	});
	(0, import_react.useEffect)(() => {
		if (payload.startsWith("e:") && !chosen) control.close();
	}, [
		payload,
		chosen,
		control
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		controller: control,
		onPayloadChange: (next) => setPayload(String(next ?? "")),
		onOpenChange: change,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: root,
			...board,
			...tab === void 0 && {
				tabIndex: -1,
				role: "group",
				"aria-label": labels.empty
			},
			className: `relative h-full overflow-clip rounded-[19px] ${RINGED}`,
			children: [
				timed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hours, {
					...props,
					date,
					narrow,
					weekStartsOn,
					view,
					setDate,
					recall
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1166,
					columnNumber: 18
				}, this) : month ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Month, {
					...props,
					month: date.slice(0, 7),
					weekStartsOn
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1166,
					columnNumber: 151
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Agenda, {
					month: view === "month",
					date,
					setDate,
					groups: agenda,
					today,
					tab,
					weekStartsOn,
					items,
					recall
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1166,
					columnNumber: 227
				}, this),
				held && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: hand.pane,
					tabIndex: -1,
					role: "button",
					"aria-label": held.event.label,
					"aria-hidden": held.led ? void 0 : true,
					className: `fixed top-0 left-0 ${held.phase === "held" ? "cursor-grabbing" : "pointer-events-none"} overflow-visible ${CORNERS} border-0 bg-transparent p-0 text-start text-xs leading-4 text-inherit select-none outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute inset-0 rounded-[inherit] opacity-0",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
							...SURFACE_CARD,
							optics: GLASS,
							slack: SLACK,
							className: "size-full rounded-[inherit]",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_12px_32px_rgb(0_0_0/0.18)]" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1179,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1177,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1176,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "relative block size-full rounded-[inherit]",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
							event: held.event,
							lines: tall < 45 ? 0 : 1,
							snug: tall < 50,
							full: tall >= 68,
							time: held.span.whole ? void 0 : timesIn(clock, held.span.from, held.span.to)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1183,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1182,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1168,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					id: words.help,
					hidden: true,
					children: labels.help
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1187,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-live": "assertive",
					className: "sr-only",
					children: said
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1190,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1165,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			"data-glass-skip": "",
			"aria-label": details ? details.event.label : listed === null ? void 0 : formatDate(dayAt(listed), locale),
			side: narrow || lists || below ? "bottom" : "end",
			align: narrow ? "center" : "start",
			sideOffset: 8,
			anchor: anchor.current,
			finalFocus: () => opener() ?? all(root.current, "[data-event-stop]").find((el) => el.dataset.eventStop === tab),
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				...SURFACE_CARD,
				className: `group/glass max-h-(--available-height) w-72 max-w-[calc(100vw-1rem)] rounded-[26px] text-start text-[15px] leading-5 wrap-break-word overflow-visible! outline-none ${POP}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1203,
				columnNumber: 17
			}, this),
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: inside,
				onFocusCapture: hold.onFocusCapture,
				className: `overflow-y-auto overscroll-contain rounded-[inherit] p-4 ${NO_BARS} ${listed === null ? "max-h-[inherit]" : "max-h-[min(24rem,var(--available-height))]"}`,
				children: details ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Holding, {
					value: hold,
					children: renderEvent?.(details.event) ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Details, { ...details }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1207,
						columnNumber: 68
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1207,
					columnNumber: 13
				}, this) : listed === null ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DayList, {
					day: listed,
					items: items.filter(({ span }) => isOn(span, listed)).sort(byLabel),
					open: (value) => void control.open({ payload: `e:${value}` })
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1209,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1205,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1212,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1194,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1163,
		columnNumber: 5
	}, this);
}
/** The board's own focus, drawn over what lies on it. */
var RINGED = "outline-none focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-40 focus-visible:after:rounded-[inherit] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-solid focus-visible:after:outline-[#3291FF] focus-visible:after:content-['']";
/** The room the details take beside an event (px): their width, and 8 on either side. */
var DETAILS = 304;
/** It takes up all of a day. */
var span24 = ({ span }, day) => span.whole || span.from <= day && span.to >= day + 1440;
/** The day a view goes to: one, a week or a month on, or back. */
var turned = (date, view, way) => view === "day" ? addDays(date, way) : view === "week" ? addDays(date, way * 7) : addMonths(date, way);
/**
* Events that lie elsewhere than they did slide there from where they are seen. (Not on a new page: what
* `on` says is what they are compared on, and in a place that is wider or narrower now they all do.)
*/
function useMakingRoom(root, on) {
	const was = (0, import_react.useRef)({
		page: "",
		spots: /* @__PURE__ */ new Map()
	});
	const moves = (0, import_react.useRef)(/* @__PURE__ */ new WeakMap());
	(0, import_react.useLayoutEffect)(() => {
		const page = `${on} ${root.current?.offsetWidth}`;
		const spots = /* @__PURE__ */ new Map();
		const slides = was.current.page === page && !still();
		for (const el of all(root.current, "[data-event-value]")) {
			const id = el.dataset.eventStop;
			const now = {
				x: el.offsetLeft,
				y: el.offsetTop
			};
			spots.set(id, now);
			const old = slides && !el.hasAttribute("data-event-room") ? was.current.spots.get(id) : void 0;
			if (!old || old.x === now.x && old.y === now.y) continue;
			const [x = 0, y = 0] = getComputedStyle(el).translate.split(" ").map((px) => parseFloat(px) || 0);
			moves.current.get(el)?.cancel();
			moves.current.set(el, el.animate({ translate: [`${old.x - now.x + x}px ${old.y - now.y + y}px`, "0 0"] }, MAKE_ROOM));
		}
		was.current = {
			page,
			spots
		};
	});
}
/** An empty place the keys stand on: seen only with the focus on it. Enter, or a screen reader's press, makes an event there. */
function Slot({ day, at, make, style, className = "", label }) {
	const { clock, labels, locale } = (0, import_react.useContext)(Shared);
	const name = label ?? [
		formatDate(dayAt(day), locale, {
			weekday: "long",
			day: "numeric",
			month: "long"
		}),
		at < 0 ? labels.allDay : clock.time(at),
		labels.newEvent
	].join(", ");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		"data-event-stop": slotId(day, at),
		"aria-label": name,
		onClick: make,
		style,
		className: `pointer-events-none absolute flex items-center gap-1 ${CORNERS} bg-current/10 px-1.5 text-xs opacity-0 focus-visible:opacity-100 ${FOCUS_INSIDE} ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
			name: "plus",
			className: "size-3.5"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1283,
			columnNumber: 7
		}, this), at >= 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "tabular-nums",
			children: clock.time(at)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1284,
			columnNumber: 19
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1282,
		columnNumber: 5
	}, this);
}
/** What lies over one day of a row, from where it begins there: the bars, and how many more there are. */
function Bars({ row, i, days, head, tab, movable, isRoom, isHidden, held, ends }) {
	const words = (0, import_react.useContext)(Shared);
	const day = row.day + i * DAY;
	const source = held && held.phase !== "lands" && !held.fresh && Math.max(row.day, midnightOf(held.was.from)) === day && isOn(held.was, day) ? {
		event: held.event,
		span: held.was,
		from: i,
		to: i + 1,
		lane: 0
	} : null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [[...row.bars, ...source ? [source] : []].map((bar) => {
		if (bar.from !== i) return null;
		if (bar !== source && isRoom(bar)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-event-room": "",
			className: `${ROOM} ${cutOf(bar.span, row, days)}`,
			style: barred(bar, head)
		}, "room", false, {
			fileName: _jsxFileName,
			lineNumber: 1298,
			columnNumber: 51
		}, this);
		const plain = !isLong(bar.span);
		const cut = cutOf(bar.span, row, days);
		const id = bar === source ? "" : eventId(day, bar.event.value);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EventPress, {
			"data-glass-pick": "",
			event: bar.event,
			id,
			span: bar.span,
			tab: tab === id,
			hidden: bar === source ? "source" : isHidden(bar) && "lands",
			style: barred(bar, head),
			className: `${EVENT} ${plain ? "" : GROUND} ${cut}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {
				event: bar.event,
				plain,
				cut,
				time: plain ? timesIn(words.clock, bar.span.from) : void 0
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1304,
				columnNumber: 13
			}, this), ends && movable && !bar.event.locked && bar.span.to <= row.day + days * 1440 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-event-end": "",
				className: "absolute inset-y-0 end-0 z-10 w-2 cursor-ew-resize"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1305,
				columnNumber: 93
			}, this)]
		}, bar.event.value, true, {
			fileName: _jsxFileName,
			lineNumber: 1303,
			columnNumber: 11
		}, this);
	}), row.more[i] > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
		payload: `d:${day}`,
		"data-event-stop": moreId(day),
		tabIndex: tab === moreId(day) ? 0 : -1,
		style: { top: `${head + (row.lanes - 1) * LANE}px` },
		"data-glass-pick": "",
		className: `${softButton("sm", "bare")} absolute! inset-x-0.5 z-10 h-[22px]! justify-start! px-1.5! text-xs! before:hidden! data-[open]:opacity-100`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "truncate",
			children: words.labels.more(row.more[i])
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1319,
			columnNumber: 11
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1310,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1295,
		columnNumber: 5
	}, this);
}
/** The chosen day is white once the disc is under it. (And has its colour itself when that has come to rest, as anything that reads the page expects.) */
var TODAY = "font-semibold! text-blue-700 dark:text-blue-300 in-data-[glass-tone=light]:text-blue-700! in-data-[glass-tone=dark]:text-blue-300!";
var ON_DISC = `${PICKED} font-semibold! [transition:color_.1s_.1s,background-color_0s_.6s,scale_.15s]! motion-reduce:transition-none!`;
/** The names and the numbers of seven days: a press opens the day. In a day's view the chosen one lies on a disc that travels, as Calendar's does. */
function Heads({ days, chosen, today, press }) {
	const { locale } = (0, import_react.useContext)(Shared);
	const row = (0, import_react.useRef)(null);
	useRoving(row, "button");
	const at = chosen === null ? -1 : days.indexOf(chosen);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: row,
		"data-glass-weeks": "",
		className: "relative isolate grid h-full grid-cols-7",
		children: [at >= 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: `absolute start-0 top-6 -z-10 grid h-8 w-[calc(100%/7)] place-items-center [--way:1] rtl:[--way:-1] transition-[translate,scale,opacity] duration-[600ms] ease-[linear(0,0.071,0.229,0.412,0.586,0.732,0.844,0.924,0.976,1.007,1.023,1.028,1.027,1.023,1.018,1.013,1.009,1.005,1.003,1.001,1)] motion-reduce:transition-none`,
			style: { translate: `calc(${at * 100}% * var(--way))` },
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `size-8 rounded-full ${PICKED}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1341,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1340,
			columnNumber: 9
		}, this), days.map((day) => {
			const name = formatDate(dayAt(day), locale, { weekday: weekdaysOf(locale) });
			const number = formatDate(dayAt(day), locale, { day: "numeric" }).replace(/[^\p{N}]/gu, "");
			const look = `text-[15px]! tabular-nums ${day === chosen ? ON_DISC : day === today ? TODAY : "font-medium!"}`;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				role: "columnheader",
				"aria-current": day === today ? "date" : void 0,
				className: "flex flex-col items-center pt-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": press ? true : void 0,
					className: `h-4.5 text-xs leading-4 font-medium ${QUIET}`,
					children: name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1350,
					columnNumber: 13
				}, this), press ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					variant: "bare",
					iconOnly: true,
					"aria-label": formatDate(dayAt(day), locale, {
						weekday: "long",
						day: "numeric",
						month: "long"
					}),
					"aria-pressed": chosen === null ? void 0 : day === chosen,
					onClick: () => press(day),
					className: `opacity-100! before:absolute before:-inset-x-2! before:-top-5! before:-bottom-1! ${day === chosen ? "" : "hover:bg-current/10"} ${look}`,
					children: number
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1355,
					columnNumber: 15
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `grid size-8 place-items-center rounded-full ${look}`,
					children: number
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1359,
					columnNumber: 15
				}, this)]
			}, day, true, {
				fileName: _jsxFileName,
				lineNumber: 1349,
				columnNumber: 11
			}, this);
		})]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1338,
		columnNumber: 5
	}, this);
}
/** A day or a week: the days over their hours. */
function Hours({ days, rows: [row], columns, hours: [low, high], tab, today, minute, movable, make, isRoom, isHidden, openDay, items, held, date, narrow, weekStartsOn, view, setDate, recall }) {
	const { clock, labels, locale } = (0, import_react.useContext)(Shared);
	const scroller = (0, import_react.useRef)(null);
	const left = {
		heads: (0, import_react.useRef)(null),
		long: (0, import_react.useRef)(null),
		hours: (0, import_react.useRef)(null)
	};
	const one = view === "day";
	const week = startOf(startOfWeek(date, weekStartsOn));
	const place = {
		far: one ? 0 : 1,
		when: days[0]
	};
	const weekPlace = {
		far: 0,
		when: week
	};
	const lanes = Math.max(row.lanes, movable || make ? 1 : 0);
	const tall = lanes ? lanes * LANE + 6 : 0;
	const nowIn = minute !== null && minute >= low && minute <= high;
	const seen = today !== null && days.includes(today) && nowIn;
	const opened = (0, import_react.useRef)(null);
	const firsts = items.flatMap(({ span }) => isLong(span) || !days.includes(midnightOf(span.from)) ? [] : span.from - midnightOf(span.from)).filter((at) => at >= 300);
	const start = Math.floor((seen ? minute - 60 : Math.min(480, ...firsts)) / 60) * 60 - 12;
	(0, import_react.useLayoutEffect)(() => {
		const el = scroller.current;
		const body = el?.querySelector("[data-event-body]");
		if (!el || !body || opened.current === recall) return;
		el.scrollTo({
			top: (start - low) / (high - low) * body.offsetHeight,
			behavior: opened.current === null || still() ? "instant" : "smooth"
		});
		opened.current = recall;
	});
	const source = held && held.phase !== "lands" && !held.fresh && !isLong(held.was) ? {
		event: held.event,
		span: held.was,
		box: {
			from: low,
			to: low + LEAST
		},
		place: {
			column: 0,
			columns: 1,
			reach: 1
		}
	} : null;
	const y = (at) => `calc((${at - low} / 60) * var(--hour))`;
	const lines = Array.from({ length: Math.ceil((high - low) / 60) }, (_, i) => Math.ceil(low / 60) * 60 + i * 60).filter((at) => at < high);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: scroller,
		tabIndex: -1,
		role: "grid",
		"aria-label": one ? formatDate(date, locale) : formatDateRange(dayAt(days[0]), dayAt(days[days.length - 1]), locale, {
			day: "numeric",
			month: "long",
			year: "numeric"
		}),
		"data-event-scroll": "",
		className: `absolute inset-0 overflow-y-auto outline-none [overflow-anchor:none] ${NO_BARS}`,
		style: {
			scrollPaddingTop: `${62 + tall + 8}px`,
			scrollPaddingBottom: "8px"
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-event-top": "",
			className: `sticky top-0 z-30 border-b ${RULE}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "pointer-events-none absolute inset-0 -z-1 overflow-clip",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute -inset-4 ${FROST_STUCK}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1406,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1405,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					role: "row",
					className: "flex h-[62px]",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `${GUTTER} shrink-0` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1409,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {
							place: weekPlace,
							left: left.heads,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heads, {
								days: Array.from({ length: 7 }, (_, i) => week + i * DAY),
								chosen: one ? days[0] : null,
								today,
								press: one ? (day) => setDate(dayAt(day)) : openDay && ((day) => openDay(dayAt(day)))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1412,
								columnNumber: 17
							}, this)
						}, week, false, {
							fileName: _jsxFileName,
							lineNumber: 1411,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1410,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1408,
					columnNumber: 11
				}, this),
				tall > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					role: "row",
					className: `flex transition-[height] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none`,
					style: { height: tall },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `${GUTTER} shrink-0 pt-2 pe-2 text-end text-xs leading-3.5 wrap-break-word hyphens-auto text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
						children: labels.allDay
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1418,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {
							place,
							left: left.long,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-glass-weeks": "",
								className: "flex h-full",
								children: days.map((day, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									role: "gridcell",
									"aria-label": `${formatDate(dayAt(day), locale, {
										weekday: "long",
										day: "numeric",
										month: "long"
									})}, ${labels.allDay}`,
									"data-event-day": day,
									className: `relative min-w-0 flex-1 ${i ? `border-s ${RULE}` : ""}`,
									children: [make && tab === slotId(day, -1) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
										day,
										at: -1,
										make: () => make({
											day,
											minute: null
										}),
										className: "inset-x-0.5 inset-y-0.5"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1424,
										columnNumber: 61
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bars, {
										row,
										i,
										tab,
										movable,
										isRoom,
										isHidden,
										held,
										days: days.length,
										head: 2,
										ends: true
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1425,
										columnNumber: 25
									}, this)]
								}, day, true, {
									fileName: _jsxFileName,
									lineNumber: 1423,
									columnNumber: 23
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1421,
								columnNumber: 19
							}, this)
						}, `${place.far} ${place.when}`, false, {
							fileName: _jsxFileName,
							lineNumber: 1420,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1419,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1417,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1404,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "row",
			"data-event-body": "",
			className: "relative flex",
			style: { height: `calc(${(high - low) / 60} * var(--hour))` },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: `relative ${GUTTER} shrink-0 text-xs leading-4 tabular-nums`,
				children: [lines.map((at) => at > low && !(seen && Math.abs(at - minute) < 14) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `absolute end-2 -translate-y-1/2 whitespace-nowrap text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
					style: { top: y(at) },
					children: clock.hour(at)
				}, at, false, {
					fileName: _jsxFileName,
					lineNumber: 1436,
					columnNumber: 85
				}, this)), seen && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `absolute end-2 -translate-y-1/2 font-semibold whitespace-nowrap ${TONE.red.text}`,
					style: { top: y(minute) },
					children: clock.bare(minute)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1437,
					columnNumber: 22
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1435,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative min-w-0 flex-1",
				children: [lines.map((at) => at > low && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `absolute inset-x-0 border-t ${RULE}`,
					style: { top: y(at) }
				}, at, false, {
					fileName: _jsxFileName,
					lineNumber: 1440,
					columnNumber: 44
				}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {
					place,
					left: left.hours,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-glass-weeks": "",
						className: "flex h-full",
						children: days.map((day, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							role: "gridcell",
							"aria-label": formatDate(dayAt(day), locale, {
								weekday: "long",
								day: "numeric",
								month: "long"
							}),
							"data-event-day": day,
							"data-event-hours": "",
							className: `relative min-w-0 flex-1 ${i ? `border-s ${RULE}` : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "absolute inset-y-0 start-0.5 end-1.5",
								children: [[...columns[i], ...source && isOn(source.span, day) ? [source] : []].map((block) => {
									if (block !== source && isRoom(block)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-event-room": "",
										className: ROOM,
										style: boxed(block.box, low, block.place)
									}, "room", false, {
										fileName: _jsxFileName,
										lineNumber: 1448,
										columnNumber: 71
									}, this);
									const { event, span, box, place: at } = block;
									const id = block === source ? "" : eventId(day, event.value);
									return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HourEvent, {
										event,
										id,
										from: span.from,
										to: span.to,
										start: low,
										top: box.from,
										height: box.to - box.from,
										...at,
										tab: tab === id,
										hidden: block === source ? "source" : isHidden(block) && "lands",
										end: movable && !event.locked && span.to <= day + 1440
									}, event.value, false, {
										fileName: _jsxFileName,
										lineNumber: 1451,
										columnNumber: 32
									}, this);
								}), make && tab?.startsWith(`${day} `) && Number(tab.split(" ")[1]) >= 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SlotAt, {
									day,
									at: Number(tab.split(" ")[1]),
									low,
									make
								}, tab, false, {
									fileName: _jsxFileName,
									lineNumber: 1453,
									columnNumber: 96
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1446,
								columnNumber: 21
							}, this), day === today && nowIn && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"aria-hidden": true,
								className: "pointer-events-none absolute inset-x-0 z-20 -translate-y-1/2",
								style: { top: y(minute) },
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `block h-0.5 ${TONE.red.solid}` }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1457,
									columnNumber: 25
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute start-0 top-1/2 size-2 -translate-y-1/2 rounded-full ltr:-translate-x-1/2 rtl:translate-x-1/2 ${narrow || one ? "ltr:translate-x-0! rtl:translate-x-0!" : ""} ${TONE.red.solid}` }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1458,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1456,
								columnNumber: 23
							}, this)]
						}, day, true, {
							fileName: _jsxFileName,
							lineNumber: 1444,
							columnNumber: 19
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1442,
						columnNumber: 15
					}, this)
				}, `${place.far} ${place.when}`, false, {
					fileName: _jsxFileName,
					lineNumber: 1441,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1439,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1434,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1403,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { className: "z-40!" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1469,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1401,
		columnNumber: 5
	}, this);
}
var SlotAt = ({ day, at, low, make }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
	day,
	at,
	make: () => make({
		day,
		minute: at
	}),
	style: boxed({
		from: at,
		to: at + 30
	}, low, {
		column: 0,
		columns: 1,
		reach: 1
	})
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 1474,
	columnNumber: 121
}, void 0);
/** A month: its weeks, each with what lies over its days. */
function Month({ days, rows, tab, today, movable, make, isRoom, isHidden, openDay, held, month, weekStartsOn }) {
	const { locale } = (0, import_react.useContext)(Shared);
	const left = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "grid",
		"aria-label": formatDate(`${month}-01`, locale, {
			month: "long",
			year: "numeric"
		}),
		className: "absolute inset-0 flex flex-col",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			role: "row",
			className: "grid h-8 shrink-0 grid-cols-7",
			children: weekdayNames(locale, weekdaysOf(locale), weekStartsOn).map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "columnheader",
				className: `truncate px-2.5 text-xs leading-8 font-medium ${QUIET}`,
				children: name
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 1484,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1482,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-event-weeks": "",
			className: "relative min-h-0 flex-1",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Page, {
				place: {
					far: 2,
					when: startOf(`${month}-01`)
				},
				left,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-weeks": "",
					className: "flex h-full flex-col",
					children: rows.map((row, r) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						role: "row",
						className: `grid min-h-0 flex-1 grid-cols-7 border-t ${RULE}`,
						children: days.slice(r * 7, r * 7 + 7).map((day, i) => {
							const date = dayAt(day);
							const long = formatDate(date, locale, {
								weekday: "long",
								day: "numeric",
								month: "long"
							});
							const number = formatDate(date, locale, { day: "numeric" }).replace(/[^\p{N}]/gu, "");
							const look = `absolute! start-0.5 top-px z-10 tabular-nums ${day === today ? TODAY : ""}`;
							const dim = date.startsWith(month) || day === today ? "opacity-100!" : "";
							const open = openDay && (() => openDay(date));
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								role: "gridcell",
								"aria-current": day === today ? "date" : void 0,
								"data-event-day": day,
								className: `relative min-w-0 ${i ? `border-s ${RULE}` : ""}`,
								children: [
									tab === slotId(day, -200) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slot, {
										day,
										at: -200,
										label: make ? void 0 : long,
										make: () => make ? make({
											day,
											minute: null
										}) : open?.(),
										className: "inset-0.5 items-start justify-end py-1"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1503,
										columnNumber: 53
									}, this),
									open ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
										size: "sm",
										variant: "bare",
										iconOnly: true,
										tabIndex: -1,
										"aria-hidden": !make && tab === slotId(day, -200) || void 0,
										"aria-label": long,
										onClick: open,
										className: `${look} ${dim} hover:bg-current/10`,
										children: number
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1506,
										columnNumber: 25
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: `grid size-7 place-items-center text-[13px] font-medium ${look} ${dim || "opacity-70"}`,
										children: number
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1510,
										columnNumber: 25
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bars, {
										row,
										i,
										tab,
										movable,
										isRoom,
										isHidden,
										held,
										days: 7,
										head: HEAD,
										ends: false
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1512,
										columnNumber: 23
									}, this)
								]
							}, day, true, {
								fileName: _jsxFileName,
								lineNumber: 1502,
								columnNumber: 21
							}, this);
						})
					}, row.day, false, {
						fileName: _jsxFileName,
						lineNumber: 1493,
						columnNumber: 15
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1491,
					columnNumber: 11
				}, this)
			}, month, false, {
				fileName: _jsxFileName,
				lineNumber: 1490,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1489,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1481,
		columnNumber: 5
	}, this);
}
/** A row of two lines, 52 px, as Listbox's; a long name takes more. */
var ROWS = `flex min-h-13 w-full cursor-pointer items-stretch py-[7px] text-start transition-[background-color] duration-150 hover:bg-current/10 data-[open]:bg-current/10 ${LIST_ROWS.md.row}`;
/** One event in a list: its time, its bar, its name. */
function Line({ item: { event, span }, day }) {
	const words = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `my-0.5 w-[3px] shrink-0 rounded-full ${barOf(event.tone)}` }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1533,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "min-w-0 flex-1",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "block font-medium wrap-break-word",
			children: event.label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1535,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `block tabular-nums opacity-70 ${LIST_ROWS.md.second}`,
			children: timeOn(span, day, words)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1536,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1534,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1532,
		columnNumber: 5
	}, this);
}
/** The days that have something on them, one under another; or a small month with dots, over one day. */
function Agenda({ month, date, setDate, groups, today, tab, weekStartsOn, items, recall }) {
	const { locale, labels } = (0, import_react.useContext)(Shared);
	const scroller = (0, import_react.useRef)(null);
	const id = (0, import_react.useId)();
	const marks = (0, import_react.useMemo)(() => {
		if (!month) return [];
		const from = startOf(startOfWeek(startOfMonth(date), weekStartsOn));
		return Array.from({ length: 42 }, (_, i) => from + i * DAY).flatMap((day) => items.filter(({ span }) => isOn(span, day)).sort(byLabel).map(({ event }) => ({
			date: dayAt(day),
			tone: event.tone ?? "blue",
			label: event.label
		})));
	}, [
		month,
		date,
		items,
		weekStartsOn
	]);
	const page = date.slice(0, 7);
	const at = (0, import_react.useRef)(date);
	at.current = date;
	(0, import_react.useLayoutEffect)(() => {
		const el = scroller.current?.querySelector("[data-slot=\"scroll-area-viewport\"]");
		const group = month ? null : [...el?.querySelectorAll("[data-event-group]") ?? []].find((one) => one.dataset.eventGroup >= at.current);
		if (el) el.scrollTop = group ? group.offsetTop : 0;
	}, [
		page,
		month,
		recall
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "absolute inset-0 flex flex-col",
		children: [month && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `flex shrink-0 justify-center border-b py-1 ${RULE}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendar, {
				variant: "plain",
				header: false,
				value: date,
				month: page,
				onMonthChange: (next) => next !== page && setDate(`${next}-01`),
				onValueChange: (day) => day && setDate(day),
				marks,
				today: today ?? void 0,
				locale,
				weekStartsOn
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1565,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1564,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			ref: scroller,
			edges: "line",
			className: "min-h-0 flex-1 rounded-[inherit]",
			contentClassName: "relative min-h-full p-1.5",
			children: [!groups.length && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				title: labels.empty,
				className: "absolute inset-0"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1569,
				columnNumber: 28
			}, this), groups.map(({ day, list }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				"data-event-group": dayAt(day),
				"aria-labelledby": `${id}-${i}`,
				className: `gap-2 @min-[640px]/events:flex ${i ? `mt-1.5 border-t pt-1.5 ${RULE}` : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					id: `${id}-${i}`,
					className: `shrink-0 px-3.5 pt-2 pb-1 text-[15px] leading-5 font-semibold @min-[640px]/events:w-52 @min-[640px]/events:pt-[7px] ${dayAt(day) === today ? TONE.blue.text : ""}`,
					children: formatDate(dayAt(day), locale, {
						weekday: "long",
						day: "numeric",
						month: "long"
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1572,
					columnNumber: 13
				}, this), list.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					role: "list",
					className: "min-w-0 flex-1",
					children: list.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EventPress, {
						"data-glass-pick": "",
						event: item.event,
						id: eventId(day, item.event.value),
						span: item.span,
						tab: tab === eventId(day, item.event.value),
						className: `${ROWS} ${ROW_CORNERS} ${FOCUS_INSIDE}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Line, {
							item,
							day
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1580,
							columnNumber: 23
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1579,
						columnNumber: 21
					}, this) }, item.event.value, false, {
						fileName: _jsxFileName,
						lineNumber: 1578,
						columnNumber: 19
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1576,
					columnNumber: 15
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
					size: "sm",
					title: labels.empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1586,
					columnNumber: 15
				}, this)]
			}, day, true, {
				fileName: _jsxFileName,
				lineNumber: 1571,
				columnNumber: 11
			}, this))]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1568,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1562,
		columnNumber: 5
	}, this);
}
function Details({ event, span }) {
	const { when } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `my-0.5 w-[3px] shrink-0 rounded-full ${barOf(event.tone)}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1601,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex min-w-0 flex-col gap-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTitle, {
					className: "text-base font-semibold tracking-tight text-pretty",
					children: event.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1603,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm tabular-nums opacity-70",
					children: when(span).map((line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block",
						children: line
					}, line, false, {
						fileName: _jsxFileName,
						lineNumber: 1606,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1604,
					columnNumber: 9
				}, this),
				event.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverDescription, {
					className: "text-sm text-pretty opacity-70",
					children: event.description
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1611,
					columnNumber: 31
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1602,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1600,
		columnNumber: 5
	}, this);
}
/** All that is on one day, where the month had no room for it. A press goes on to the event's own details. */
function DayList({ day, items, open }) {
	const { locale } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "-m-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTitle, {
			className: "px-3.5 pt-2 pb-1.5 text-base font-semibold tracking-tight",
			children: formatDate(dayAt(day), locale, {
				weekday: "long",
				day: "numeric",
				month: "long"
			})
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1622,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			role: "list",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				"data-glass-item": "",
				onClick: () => open(item.event.value),
				className: `${ROWS} rounded-[20px] ${FOCUS_INSIDE}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Line, {
					item,
					day
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1628,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1627,
				columnNumber: 13
			}, this) }, item.event.value, false, {
				fileName: _jsxFileName,
				lineNumber: 1625,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1623,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1621,
		columnNumber: 5
	}, this);
}
function GlassEventCalendar({ events: givenEvents, defaultEvents, onEventsChange, onEventChange, onCreate, renderEvent, view: givenView, defaultView = "week", onViewChange, views = VIEWS, date: givenDate, defaultDate = "", onDateChange, from, to, step = 15, weekStartsOn: ownStart, hourCycle, locale: ownLocale, now: ownNow, readOnly = false, labels: ownLabels, className = "", ...rest }) {
	const root = (0, import_react.useRef)(null);
	const [none] = (0, import_react.useState)([]);
	const [events, setEvents] = useValue(givenEvents, defaultEvents ?? none, onEventsChange);
	const [view, setView] = useValue(givenView, defaultView, onViewChange);
	const [chosen, choose] = useValue(givenDate, defaultDate, onDateChange);
	const [control] = (0, import_react.useState)(() => createPopoverController());
	const locale = usePageLocale(ownLocale);
	const now = useNow(isISODate(dayOf(ownNow)) ? ownNow : void 0);
	const here = useHere();
	const help = (0, import_react.useId)();
	const [narrow, setNarrow] = (0, import_react.useState)(false);
	const [recall, setRecall] = (0, import_react.useState)(0);
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		if (!el) return;
		const look = () => el.clientWidth && setNarrow(el.clientWidth < NARROW);
		look();
		const watch = new ResizeObserver(look);
		watch.observe(el);
		return () => watch.disconnect();
	}, []);
	const date = isISODate(chosen) ? chosen : dayOf(now) ?? "2026-01-01";
	const setDate = (next) => next !== date && choose(next);
	const weekStartsOn = ownStart ?? firstDayOfWeek(locale);
	const shown = narrow && view === "week" ? "day" : view;
	const movable = !(shown === "agenda" || shown === "month" && narrow) && !readOnly && (givenEvents === void 0 || !!onEventsChange || !!onEventChange);
	const words = (0, import_react.useMemo)(() => {
		const labels = {
			...LABELS,
			...ownLabels
		};
		const clock = clockOf(locale, hourCycle);
		return {
			locale,
			clock,
			labels,
			when: whenIn(locale, clock, labels.allDay),
			help: movable ? help : void 0
		};
	}, [
		locale,
		hourCycle,
		ownLabels,
		movable,
		help
	]);
	const { labels } = words;
	const choices = narrow && views.includes("day") ? views.filter((one) => one !== "week") : views;
	const [first, last] = shown === "week" ? [startOfWeek(date, weekStartsOn), addDays(startOfWeek(date, weekStartsOn), 6)] : [date, date];
	const title = formatDateRange(first, last, locale, {
		month: "long",
		year: "numeric"
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `@container/events flex min-w-0 flex-col gap-3 ${INK} ${fills(className)} ${boardHeight(className, "h-[38rem]", "[contain-intrinsic-height:38rem]")} ${className.includes("[--hour:") ? "" : "[--hour:3.25rem]"} ${here ? "" : "invisible"} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center gap-x-2 gap-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					"aria-live": here ? "polite" : void 0,
					className: "relative me-auto truncate px-1 text-xl leading-10 font-semibold tracking-tight",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: title }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1711,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1710,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
					"aria-label": title,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
							"aria-label": labels.previous,
							onClick: () => setDate(turned(date, shown, -1)),
							className: "w-8 px-0!",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-left" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1715,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1714,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
							onClick: () => {
								setDate(dayOf(now) ?? date);
								setRecall(recall + 1);
							},
							children: labels.today
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1717,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
							"aria-label": labels.next,
							onClick: () => setDate(turned(date, shown, 1)),
							className: "w-8 px-0!",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-right" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1726,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1725,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1713,
					columnNumber: 9
				}, this),
				choices.length > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
					"aria-label": labels.view,
					value: choices.includes(shown) ? shown : view,
					onValueChange: setView,
					options: choices.map((one) => ({
						value: one,
						label: labels[one]
					})),
					className: narrow ? "w-full *:flex-1" : ""
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1729,
					columnNumber: 32
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1708,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "min-h-0 flex-1 p-px",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shared.Provider, {
				value: words,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Board, {
					events,
					setEvents,
					onEventChange,
					renderEvent,
					narrow,
					date,
					setDate,
					now,
					recall,
					weekStartsOn,
					movable,
					words,
					control,
					onCreate: readOnly ? void 0 : onCreate,
					view: shown,
					openDay: views.includes("day") ? (day) => {
						setDate(day);
						setView("day");
					} : null,
					hours: [minuteOf(from) ?? 0, minuteOf(to) ?? 1440],
					step: clamp(Math.round(step) || 15, 1, 60)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1733,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1732,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1731,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1707,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassEventCalendar as t };
