import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { u as matchesShortcut } from "./platform-CvsGJywT.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { C as LINE, Et as softButton, Lt as useInputShake, N as POP, b as INPUT_SHAKE, bt as ownWidth, g as Glyph, jt as useAnswers, y as INK } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, l as followGlass, r as GlassLayer, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as ToolbarSeparator, n as ToolbarButton, t as Toolbar } from "./toolbar-B6tJPMeB.js";
import { n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { n as useShortcutHint } from "./shortcuts-CptE15JN.js";
import { i as GlassTooltipShortcut, n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { s as INPUT_GLASS } from "./glass-input-DF8dWODo.js";
import { r as PopoverContent, t as Popover } from "./popover-Do2Qpl-V.js";
import { c as ProseStyles, s as PROSE } from "./glass-typography-j6ZTqK7y.js";
import { n as TEXTAREA_SIZES } from "./glass-textarea-CYFx3dBa.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/kernel/undo-stack.js
var defaults = {};
function createUndoStack(initial, options = defaults) {
	const settings = () => (typeof options === "function" ? options() : options) ?? defaults;
	let entries = [initial];
	let index = 0;
	let open = null;
	return {
		/**
		* Records the state after an edit. Edits of the same `group`, like
		* "insert" or "delete", join the last entry while they come within
		* `groupDelay` of each other. Without a group, the edit is its own entry.
		*/
		record(state, { group, time = Date.now() } = {}) {
			const { limit = 100, groupDelay = 500 } = settings();
			entries = entries.slice(0, index + 1);
			if (!!group && open?.group === group && time - open.time < groupDelay) entries[index] = state;
			else {
				entries.push(state);
				if (entries.length > limit + 1) entries.shift();
				index = entries.length - 1;
			}
			open = group ? {
				group,
				time
			} : null;
		},
		/** Ends the open group, so the next edit starts an entry, like after a caret jump. */
		seal() {
			open = null;
		},
		/** Steps back, and returns the state to show, or `undefined` at the first entry. */
		undo() {
			open = null;
			if (index === 0) return;
			return entries[--index];
		},
		/** Steps forward again, and returns the state to show, or `undefined` at the last entry. */
		redo() {
			open = null;
			if (index === entries.length - 1) return;
			return entries[++index];
		},
		/** Whether there's an entry to step back to. */
		canUndo: () => index > 0,
		/** Whether there's an entry to step forward to. */
		canRedo: () => index < entries.length - 1,
		/** Rewrites every entry, like a token's status changing everywhere without an entry of its own. */
		map(update) {
			entries = entries.map(update);
		},
		/** Starts over from `state`, like after a controlled value from outside. */
		reset(state) {
			entries = [state];
			index = 0;
			open = null;
		}
	};
}
//#endregion
//#region src/components/liquid-glass/glass-editor.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var KINDS = {
	h1: "h1",
	h2: "h2",
	h3: "h3",
	bullets: "ul",
	numbers: "ol",
	quote: "blockquote"
};
var isMark = (tool) => tool in TAG;
/** The keys of each tool, as UI SDK writes them (`mod` is Command on a Mac and Control elsewhere). */
var EDITOR_KEYS = {
	bold: "mod+b",
	italic: "mod+i",
	underline: "mod+u",
	strike: "mod+shift+x",
	code: "mod+e",
	h1: "mod+alt+1",
	h2: "mod+alt+2",
	h3: "mod+alt+3",
	numbers: "mod+shift+7",
	bullets: "mod+shift+8",
	quote: "mod+shift+9",
	indent: "mod+]",
	outdent: "mod+[",
	link: "mod+k",
	undo: "mod+z",
	redo: "mod+shift+z"
};
/** The formats, from the outermost element to the innermost, and the element of each. */
var TAG = {
	link: "a",
	bold: "strong",
	italic: "em",
	underline: "u",
	strike: "s",
	code: "code"
};
var FORMATS = Object.keys(TAG);
/** A list in a list in a list: past this, there is no room left for words on a phone. */
var DEEPEST = 4;
var EMPTY = {
	kind: "p",
	depth: 0,
	runs: []
};
var isList = (kind) => kind === "ul" || kind === "ol";
var textOf = (line) => line.runs.map((run) => run.text).join("");
var long = (line) => line.runs.reduce((sum, run) => sum + run.text.length, 0);
var plain = (doc) => doc.map(textOf).join("\n");
/** As a textarea counts: every letter, and one for each new line. */
var count = (doc) => doc.reduce((sum, line) => sum + long(line), doc.length - 1);
var isEmpty = (doc) => doc.length === 1 && doc[0].kind === "p" && !doc[0].runs.length;
var same = (a, b) => FORMATS.every((name) => (a[name] || void 0) === (b[name] || void 0));
var before = (a, b) => a.line < b.line || a.line === b.line && a.at < b.at;
var equal = (a, b) => a.line === b.line && a.at === b.at;
/** The same place in another text: behind the same letters while what comes before it is the same, else before the same letters. */
function moved(point, was, now) {
	const [a, b] = [plain(was), plain(now)];
	let at = was.slice(0, point.line).reduce((sum, line) => sum + long(line) + 1, point.at);
	let begin = 0;
	while (begin < at && a[begin] === b[begin]) begin++;
	if (begin < at) {
		const most = Math.min(a.length - at, b.length - begin);
		let end = 0;
		while (end < most && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
		at = b.length - end;
	}
	let line = 0;
	while (line < now.length - 1 && at > long(now[line])) at -= long(now[line++]) + 1;
	return {
		line,
		at
	};
}
/** The last one that is so, or -1. */
function lastOf(list, is) {
	let i = list.length - 1;
	while (i >= 0 && !is(list[i])) i--;
	return i;
}
var tidy = (runs) => runs.reduce((all, run) => {
	const last = all.at(-1);
	if (last && same(last.format, run.format)) all[all.length - 1] = {
		text: last.text + run.text,
		format: last.format
	};
	else if (run.text) all.push(run);
	return all;
}, []);
function cut(runs, from, to = Infinity) {
	let at = 0;
	const out = [];
	for (const run of runs) {
		const text = run.text.slice(Math.max(0, from - at), Math.max(0, to - at));
		if (text) out.push({
			text,
			format: run.format
		});
		at += run.text.length;
	}
	return out;
}
/** The lines between two points; a piece out of the middle of one line is only words, not that line. */
function slice(doc, from, to) {
	const lines = doc.slice(from.line, to.line + 1);
	if (lines.length === 1 && to.at - from.at < long(lines[0])) return [{
		...EMPTY,
		runs: cut(lines[0].runs, from.at, to.at)
	}];
	return settle(lines.map((line, i) => ({
		...line,
		runs: cut(line.runs, i ? 0 : from.at, i === lines.length - 1 ? to.at : void 0)
	})));
}
/** Other lines in place of what is between two points. The first goes on in the line it is put in, and what was left of the last goes on after the last. */
function replace(doc, from, to, put) {
	const head = doc[from.line];
	const start = cut(head.runs, 0, from.at);
	const rest = cut(doc[to.line].runs, to.at);
	const holds = isList(head.kind) || head.kind === "blockquote";
	const words = start.length > 0 || put.length === 1 && rest.length > 0;
	const lines = put.map((line, i) => {
		const as = line.kind === "p" ? i === 0 || holds ? head : line : i === 0 && words ? head : line;
		return {
			kind: as.kind,
			depth: as.depth,
			runs: tidy([
				...i ? [] : start,
				...line.runs,
				...i === put.length - 1 ? rest : []
			])
		};
	});
	const end = {
		line: from.line + put.length - 1,
		at: (put.length === 1 ? from.at : 0) + long(put[put.length - 1])
	};
	return {
		doc: [
			...doc.slice(0, from.line),
			...lines,
			...doc.slice(to.line + 1)
		],
		end
	};
}
var reformat = (doc, from, to, change) => doc.map((line, i) => {
	if (i < from.line || i > to.line) return line;
	const a = i === from.line ? from.at : 0;
	const b = i === to.line ? to.at : Infinity;
	return {
		...line,
		runs: tidy([
			...cut(line.runs, 0, a),
			...cut(line.runs, a, b).map((run) => ({
				text: run.text,
				format: change(run.format)
			})),
			...cut(line.runs, b)
		])
	};
});
/** An item is at most one list deeper than the one before it, and none is past the deepest. (A line with nothing to change stays the same object: that is how its HTML is kept.) */
function settle(doc) {
	let last;
	return doc.map((line) => {
		const most = isList(line.kind) && last && isList(last.kind) ? Math.min(DEEPEST, last.depth + 1) : 0;
		last = line.depth > most ? {
			...line,
			depth: most
		} : line;
		return last;
	});
}
/** As much of it as there is room for. */
function fit(doc, room) {
	const out = [];
	for (const line of doc) {
		if (room < 0) break;
		out.push(long(line) > room ? {
			...line,
			runs: cut(line.runs, 0, room)
		} : line);
		room -= long(line) + 1;
	}
	const last = out.at(-1);
	if (last && /[\ud800-\udbff]$/.test(textOf(last))) out[out.length - 1] = {
		...last,
		runs: cut(last.runs, 0, long(last) - 1)
	};
	return out.length ? out : [EMPTY];
}
/** An address that may be a link's: of the web, mail or a telephone, or within the site. `null` for `javascript:` and the like. */
function safeLink(address) {
	const link = address.trim();
	const scheme = /^([a-z][a-z\d+.-]*):/i.exec(link.replace(/[\u0000-\u0020]/g, ""))?.[1].toLowerCase();
	if (!link || scheme && ![
		"http",
		"https",
		"mailto",
		"tel",
		"sms"
	].includes(scheme)) return null;
	return link;
}
/** What somebody wrote as an address: `acme.co` is `https://acme.co`, `ana@acme.co` is a mail. */
function readLink(written) {
	const text = written.trim();
	if (/^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(text)) return `mailto:${text}`;
	if (/^[\p{L}\p{M}\p{N}_-]+(\.[\p{L}\p{M}\p{N}_-]+)+(:\d+)?([/?#]\S*)?$/u.test(text) || /^localhost(:\d+)?(\/\S*)?$/.test(text)) return `https://${text}`;
	return /^\S+$/.test(text) && /^([a-z]+:|\/|#|\?)/i.test(text) ? safeLink(text) : null;
}
var escape = (text) => text.replace(/[&<>"]/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[c]);
/** A page draws several spaces as one, and none at a line's ends: these are spaces it does draw. */
var spaced = (text) => text.replace(/^ |(?<=[ \n]) | $| (?=\n)/g, "\xA0");
var kept = [/* @__PURE__ */ new WeakMap(), /* @__PURE__ */ new WeakMap()];
/** The words of a line. `live`: for the editor itself, which draws every space as it stands. */
function words(line, live) {
	const cache = kept[live ? 1 : 0];
	const known = cache.get(line);
	if (known !== void 0) return known;
	const text = live ? textOf(line) : spaced(textOf(line));
	const open = [];
	let out = "";
	let at = 0;
	const turn = (tags) => {
		let keep = 0;
		while (keep < open.length && open[keep] === tags[keep]) keep++;
		for (const tag of open.splice(keep).reverse()) out += `</${tag.split(" ")[0]}>`;
		for (const tag of tags.slice(keep)) {
			out += `<${tag}>`;
			open.push(tag);
		}
	};
	for (const { text: own, format } of line.runs) {
		turn(FORMATS.filter((name) => format[name]).map((name) => name === "link" ? `a href="${escape(format.link)}"` : TAG[name]));
		out += escape(text.slice(at, at + own.length)).replaceAll("\n", "<br>");
		at += own.length;
	}
	turn([]);
	if (!text || text.endsWith("\n")) out += "<br>";
	cache.set(line, out);
	return out;
}
function lists(items, depth, live) {
	let out = "";
	for (let i = 0; i < items.length;) {
		const { kind } = items[i];
		out += `<${kind}>`;
		while (i < items.length && items[i].kind === kind) {
			let end = i + 1;
			while (end < items.length && items[end].depth > depth) end++;
			out += `<li>${words(items[i], live)}${lists(items.slice(i + 1, end), depth + 1, live)}</li>`;
			i = end;
		}
		out += `</${kind}>`;
	}
	return out;
}
/** The text as HTML, an element at a time: a list is one, and so is a quote. */
function write(doc, live = false) {
	const out = [];
	for (let i = 0, end = 0; i < doc.length; i = end) {
		const { kind } = doc[i];
		end = i + 1;
		if (isList(kind)) {
			while (end < doc.length && isList(doc[end].kind) && (doc[end].depth > 0 || doc[end].kind === kind)) end++;
			out.push(lists(doc.slice(i, end), 0, live));
		} else if (kind === "blockquote") {
			while (end < doc.length && doc[end].kind === kind) end++;
			out.push(`<blockquote>${doc.slice(i, end).map((line) => `<p>${words(line, live)}</p>`).join("")}</blockquote>`);
		} else out.push(`<${kind}>${words(doc[i], live)}</${kind}>`);
	}
	return out;
}
/** HTML of anybody's as this editor would write it: its lines and formats, and nothing else. */
var cleanHtml = (html) => {
	const doc = read(html);
	return isEmpty(doc) ? "" : write(doc).join("");
};
var MARKS$1 = {
	b: "bold",
	strong: "bold",
	i: "italic",
	em: "italic",
	cite: "italic",
	u: "underline",
	ins: "underline",
	s: "strike",
	del: "strike",
	strike: "strike",
	code: "code",
	kbd: "code",
	samp: "code",
	tt: "code"
};
var SKIP = "script|style|template|head|title|noscript|svg|math|iframe|object|select|textarea|button|audio|video|canvas";
var isSkipped = new RegExp(`^(?:${SKIP})$`);
var isVoid = /^(?:area|base|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
var isBlock = /^(?:p|h[1-6]|li|ul|ol|dl|dt|dd|blockquote|pre|div|section|article|aside|header|footer|main|nav|figure|figcaption|address|details|summary|table|caption|thead|tbody|tfoot|tr|form|fieldset|body|html)$/;
/** What is a line of its own even with nothing in it. */
var isLine = /^(?:p|h[1-6]|li)$/;
/** Elements in elements in elements: a page has no more than this, and a hostile text would take seconds. (A browser stops here too.) */
var INMOST = 500;
/** Takes elements and words in the order they come and makes lines of them. `live`: every space is meant (the editor's own element). */
function reader(live = false) {
	const doc = [];
	const stack = [{
		tag: "",
		format: {},
		kind: "p",
		list: null,
		depth: 0,
		item: null,
		pre: live,
		skip: false,
		mark: false,
		from: 0
	}];
	let line = null;
	let item = null;
	const top = () => stack[stack.length - 1];
	function begin() {
		if (line) return line;
		const { kind, depth, item: own } = top();
		const last = doc.at(-1);
		if (own && own === item && last) {
			line = last;
			line.runs.push({
				text: "\n",
				format: {}
			});
		} else doc.push(line = {
			kind,
			depth,
			runs: []
		});
		item = own;
		return line;
	}
	function end() {
		if (!line) return;
		line.runs = tidy(line.runs);
		if (/\n$/.test(textOf(line)) || !top().pre && / $/.test(textOf(line))) line.runs = cut(line.runs, 0, long(line) - 1);
		line = null;
	}
	function text(words) {
		const { skip, mark, pre, format } = top();
		if (mark && /^\s*\(?[^\s.)]{1,9}[.)]/.test(words)) for (const frame of stack.slice(lastOf(stack, ({ tag }) => tag === "p"))) frame.kind = "ol";
		if (skip) return;
		const said = pre ? words.replace(/\r\n?/g, "\n") : words.replace(/[\t\n\f\r ]+/g, " ").replace(/^ /, !line?.runs.length || /[ \n]$/.test(line.runs[line.runs.length - 1].text) ? "" : " ");
		if (said) begin().runs.push({
			text: said,
			format
		});
	}
	function open(tag, read) {
		if (tag === "br") {
			if (!top().skip && read("class") !== "Apple-interchange-newline") begin().runs.push({
				text: "\n",
				format: top().format
			});
			return;
		}
		if (isVoid.test(tag)) return;
		const block = isBlock.test(tag);
		if (block) {
			const last = lastOf(stack, (frame) => frame.tag === tag);
			if (isLine.test(tag) && last > lastOf(stack, (frame) => frame.tag === "ul" || frame.tag === "ol")) close(tag);
			end();
		} else if ((tag === "td" || tag === "th") && line) text(" ");
		const next = {
			...top(),
			tag,
			from: doc.length,
			skip: top().skip || isSkipped.test(tag) || tag === "o:p"
		};
		const format = { ...next.format };
		if (tag === "ul" || tag === "ol") Object.assign(next, {
			depth: next.list ? next.depth + 1 : 0,
			list: tag
		});
		else if (tag === "li") Object.assign(next, {
			kind: next.list ?? "ul",
			item: {}
		});
		else if (!next.item && tag === "blockquote") next.kind = tag;
		else if (!next.item && /^h[1-6]$/.test(tag)) next.kind = tag < "h3" ? tag : "h3";
		else if (tag === "pre") Object.assign(next, { pre: true }), format.code = true;
		else if (tag === "a") format.link = safeLink(read("href") ?? "") ?? void 0;
		if (MARKS$1[tag]) format[MARKS$1[tag]] = true;
		const said = read("style") ?? "";
		const style = block ? "" : said;
		const weight = /font-weight:\s*(\w+)/i.exec(style)?.[1];
		if (weight) format.bold = /^(bold|[6-9]\d\d)/i.test(weight);
		if (/font-style:\s*italic/i.test(style)) format.italic = true;
		if (/text-decoration[^;]{0,99}line-through/i.test(style)) format.strike = true;
		if (/text-decoration[^;]{0,99}underline/i.test(style) && !format.link) format.underline = true;
		const level = tag === "p" && !next.item && /mso-list:[^;]{0,99}level([1-9])/i.exec(said);
		if (level) Object.assign(next, {
			kind: "ul",
			depth: Number(level[1]) - 1,
			item: {}
		});
		if (/mso-list:\s*ignore/i.test(said)) Object.assign(next, {
			mark: true,
			skip: true
		});
		next.format = format;
		if (stack.length < INMOST) stack.push(next);
	}
	function close(tag) {
		const at = lastOf(stack, (frame) => frame.tag === tag);
		if (at < 1) return;
		if (isLine.test(tag) && !line && doc.length === stack[at].from && !top().skip) begin();
		if (isBlock.test(tag)) end();
		stack.length = at;
	}
	return {
		text,
		open,
		close,
		done() {
			end();
			return doc.length ? settle(doc) : [EMPTY];
		}
	};
}
var NAMED = new Map([..."nbsp iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 acute micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml times Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil egrave eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ugrave uacute ucirc uuml yacute thorn yuml".split(" ").map((name, i) => [name, String.fromCharCode(160 + i)]), ...Object.entries({
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'",
	hellip: "…",
	ndash: "–",
	mdash: "—",
	lsquo: "‘",
	rsquo: "’",
	ldquo: "“",
	rdquo: "”",
	bull: "•",
	euro: "€",
	trade: "™"
})]);
var decode = (text) => text.replace(/&(?:#(\d{1,7})|#[xX]([\da-fA-F]{1,6})|(\w+));/g, (all, ten, sixteen, name) => {
	if (name) return NAMED.get(name) ?? all;
	const code = ten ? Number(ten) : parseInt(sixteen, 16);
	return code > 0 && code <= 1114111 ? String.fromCodePoint(code) : "�";
});
var TOKEN = new RegExp(`<!--[\\s\\S]*?(?:-->|$)|<[!?][^<>]*>|<(${SKIP})\\b[\\s\\S]*?(?:</\\1\\s*>|$)|<(/?)([a-z][^\\s/<>]*)([^'"<>]*(?:(?:"[^"]*"|'[^']*')[^'"<>]*){0,60})>|([^<]+|<)`, "gi");
/** HTML as lines, without a browser. */
function read(html) {
	const to = reader();
	for (const [, , end, name, attributes, text] of html.matchAll(TOKEN)) if (text !== void 0) to.text(decode(text));
	else if (!name) continue;
	else if (end) to.close(name.toLowerCase());
	else to.open(name.toLowerCase(), (attribute) => {
		const found = new RegExp(`(?:^|\\s)${attribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i").exec(attributes);
		return found && decode(found[1] ?? found[2] ?? found[3]);
	});
	return to.done();
}
/** The same from elements: what is pasted, and a line that was typed in. */
function readNodes(nodes, live = false) {
	const to = reader(live);
	const walk = (list) => {
		for (const node of list) {
			if (node.nodeType === Node.TEXT_NODE) to.text(node.data);
			if (node.nodeType !== Node.ELEMENT_NODE) continue;
			const tag = node.localName;
			to.open(tag, (name) => node.getAttribute(name));
			walk(node.childNodes);
			to.close(tag);
		}
	};
	walk(nodes);
	return to.done();
}
/** At the start of a paragraph, with the space after it. */
var STARTS = [
	[/^# $/, "h1"],
	[/^## $/, "h2"],
	[/^### $/, "h3"],
	[/^[-*+] $/, "ul"],
	[/^1[.)] $/, "ol"],
	[/^> $/, "blockquote"]
];
/** Round some words, once the second mark is there. The first group is what comes before, the second the words. */
var ROUND = [
	[/(^|[^*])\*\*([^\s*](?:[^*]*[^\s*])?)\*\*$/, "bold"],
	[/(^|[^\p{L}\p{N}_])__([^\s_](?:[^_]*[^\s_])?)__$/u, "bold"],
	[/(^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*$/, "italic"],
	[/(^|[^\p{L}\p{N}_])_([^\s_](?:[^_]*[^\s_])?)_$/u, "italic"],
	[/(^|[^~])~~([^\s~](?:[^~]*[^\s~])?)~~$/, "strike"],
	[/(^|[^`])`([^`]+)`$/, "code"]
];
var LINKED = /\[([^\]\n]+)\]\(([^()\s]+)\)$/;
function createEditor(first, options) {
	let doc = read(first);
	let source = first;
	let made = "";
	let selection = null;
	let pending = null;
	let el = null;
	let shown = null;
	let composing = null;
	let dragged = null;
	let pressed = false;
	let fresh = true;
	let step = {
		doc,
		selection,
		before: null
	};
	/** An undo has selected these words, not the visitor: no tools come up over them, where the button for the next undo may be. */
	let stepped = false;
	const stack = createUndoStack(step);
	const listeners = /* @__PURE__ */ new Set();
	const last = () => ({
		line: doc.length - 1,
		at: long(doc[doc.length - 1])
	});
	const inside = (point) => point.line >= doc.length ? last() : {
		line: point.line,
		at: Math.min(point.at, long(doc[point.line]))
	};
	const caret = (point) => ({
		anchor: point,
		focus: point
	});
	/** The two ends of the selection, the first one first. Three clicks on a line select from its start to the start of the next, which is not meant. */
	function ends() {
		const { anchor, focus } = selection ?? caret(last());
		const [from, to] = before(focus, anchor) ? [focus, anchor] : [anchor, focus];
		return {
			from,
			to: !from.at && !to.at && to.line > from.line && !(from.line === to.line - 1 && !long(doc[from.line])) ? {
				line: to.line - 1,
				at: long(doc[to.line - 1])
			} : to
		};
	}
	/** The first and the last of the lines that are selected, for what is done to whole lines: not one that is only reached. */
	function rows() {
		const { from, to } = ends();
		return [from.line, to.at || to.line === from.line ? to.line : to.line - 1];
	}
	/** The format at a place: that of the letter before it, so words go on as they were. After a link they are no longer the link. */
	function formatAt({ line, at }) {
		const { runs } = doc[line];
		const [left] = at ? cut(runs, at - 1, at) : [];
		const [right] = cut(runs, at, at + 1);
		const format = (left ?? right)?.format ?? {};
		return format.link && !(left && right && right.format.link === format.link) ? {
			...format,
			link: void 0
		} : format;
	}
	/** The format of what is written over some words: that of the first of them. A link goes on only where it goes on after them. */
	function formatOver({ from, to }) {
		const [first] = equal(from, to) ? [] : cut(doc[from.line].runs, from.at, from.at + 1);
		if (!first) return formatAt(from);
		const [next] = cut(doc[to.line].runs, to.at, to.at + 1);
		return {
			...first.format,
			link: next?.format.link === first.format.link ? first.format.link : void 0
		};
	}
	/** The words round a place that are one link. */
	function linkAround({ line, at }) {
		let start = 0;
		let found = null;
		for (const run of doc[line].runs) {
			const end = start + run.text.length;
			const link = run.format.link;
			if (link && found?.link === link && found.to.at === start) found.to.at = end;
			else if (link && !(found && found.from.at <= at && at <= found.to.at)) found = {
				from: {
					line,
					at: start
				},
				to: {
					line,
					at: end
				},
				link
			};
			start = end;
		}
		return found && found.from.at <= at && at <= found.to.at ? found : null;
	}
	const html = () => isEmpty(doc) ? "" : write(doc).join("");
	made = html();
	function snapshot() {
		const { from, to } = ends();
		const runs = doc.slice(from.line, to.line + 1).flatMap((line, i) => cut(line.runs, i ? 0 : from.at, from.line + i === to.line ? to.at : void 0));
		const [first, last] = rows();
		const lines = doc.slice(first, last + 1);
		const format = {};
		if (!selection) return {
			format,
			kind: null,
			empty: isEmpty(doc),
			length: count(doc),
			selected: "",
			focused: false,
			can: {
				undo: stack.canUndo(),
				redo: stack.canRedo(),
				indent: false,
				outdent: false
			}
		};
		if (equal(from, to)) Object.assign(format, pending ?? formatAt(from), { link: linkAround(from)?.link });
		else for (const name of FORMATS) if (runs.length && runs.every((run) => run.format[name] === runs[0].format[name])) Object.assign(format, { [name]: runs[0].format[name] });
		return {
			format,
			kind: lines.every((line) => line.kind === lines[0].kind) ? lines[0].kind : null,
			empty: isEmpty(doc),
			length: count(doc),
			selected: stepped || equal(from, to) ? "" : `${from.line}.${from.at}-${to.line}.${to.at}`,
			focused: !!el && document.activeElement === el,
			can: {
				undo: stack.canUndo(),
				redo: stack.canRedo(),
				indent: nested(1) !== doc,
				outdent: nested(-1) !== doc
			}
		};
	}
	let state = snapshot();
	function tell() {
		state = snapshot();
		listeners.forEach((listener) => listener());
	}
	const LINE = "p,h1,h2,h3,li";
	const lines = () => [...el.querySelectorAll(LINE)];
	/** What a line's words are drawn with: texts, and breaks, which count as one letter. (Not those of a list inside an item.) */
	function leaves(line) {
		const found = [];
		const walk = (node) => node.childNodes.forEach((child) => {
			if (child.nodeType === Node.TEXT_NODE) found.push(child);
			else if (child.localName === "br") found.push(child);
			else if (!/^[uo]l$/.test(child.localName)) walk(child);
		});
		walk(line);
		return found;
	}
	const isText = (leaf) => leaf.nodeType === Node.TEXT_NODE;
	const indexOf = (node) => [...node.parentNode.childNodes].indexOf(node);
	/** A place in the page as one in the text. */
	function pointOf(node, offset) {
		const place = document.createRange();
		place.setStart(node, offset);
		const all = lines();
		const own = (node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement)?.closest(LINE);
		const line = own && all.includes(own) ? all.indexOf(own) : lastOf(all, (one) => place.comparePoint(one, 0) < 0);
		if (line < 0) return {
			line: 0,
			at: 0
		};
		let at = 0;
		for (const leaf of leaves(all[line])) {
			if (leaf === node) {
				at += offset;
				break;
			}
			if (!(isText(leaf) ? place.comparePoint(leaf, leaf.length) <= 0 : place.comparePoint(leaf.parentNode, indexOf(leaf) + 1) <= 0)) break;
			at += isText(leaf) ? leaf.length : 1;
		}
		return inside({
			line,
			at
		});
	}
	/** And back. */
	function nodeAt({ line, at }) {
		const host = lines()[line];
		if (!host) return [el, 0];
		for (const leaf of leaves(host)) {
			if (isText(leaf) ? at <= leaf.length : at === 0) return isText(leaf) ? [leaf, at] : [leaf.parentNode, indexOf(leaf)];
			at -= isText(leaf) ? leaf.length : 1;
		}
		return [host, 0];
	}
	/** Reads the selection of the page, where it is in here. */
	function look() {
		const now = document.getSelection();
		if (!el || !now?.anchorNode || !now.focusNode || !el.contains(now.anchorNode) || !el.contains(now.focusNode)) return;
		const next = {
			anchor: pointOf(now.anchorNode, now.anchorOffset),
			focus: pointOf(now.focusNode, now.focusOffset)
		};
		if (selection && equal(next.anchor, selection.anchor) && equal(next.focus, selection.focus)) return;
		selection = next;
		stepped = false;
		pending = null;
		stack.seal();
		tell();
	}
	/** Writes it. Only while the editor has the focus: some browsers would give it to it. */
	function place() {
		if (!el || !selection || document.activeElement !== el) return;
		document.getSelection()?.setBaseAndExtent(...nodeAt(selection.anchor), ...nodeAt(selection.focus));
	}
	function rangeOf(from, to) {
		const range = document.createRange();
		range.setStart(...nodeAt(from));
		range.setEnd(...nodeAt(to));
		return range;
	}
	function rectOf(from, to) {
		const range = rangeOf(from, to);
		let box = range.getBoundingClientRect();
		if (box.height) return box;
		const { startContainer: node, startOffset: at } = range;
		if (node.nodeType === Node.TEXT_NODE && node.length) {
			range.setStart(node, Math.max(0, at - 1));
			range.setEnd(node, Math.max(1, at));
			box = range.getBoundingClientRect();
			return new DOMRect(at ? box.right : box.left, box.top, 0, box.height);
		}
		const line = node.getBoundingClientRect();
		return new DOMRect(getComputedStyle(el).direction === "rtl" ? line.right : line.left, line.top, 0, line.height);
	}
	/** Brings the caret into sight, as the browser does for what it typed itself. */
	function reveal() {
		if (!el || !selection || document.activeElement !== el) return;
		const room = 8;
		let { top, bottom } = rectOf(selection.focus, selection.focus);
		for (let box = el; box; box = box.parentElement) {
			const page = box === document.scrollingElement;
			if (!page && (box.scrollHeight <= box.clientHeight || !/auto|scroll/.test(getComputedStyle(box).overflowY))) continue;
			const view = page ? {
				top: 0,
				bottom: innerHeight
			} : box.getBoundingClientRect();
			const by = top < view.top + room ? top - view.top - room : bottom > view.bottom - room ? bottom - view.bottom + room : 0;
			if (!by) continue;
			const was = box.scrollTop;
			box.scrollTop += by;
			top -= box.scrollTop - was;
			bottom -= box.scrollTop - was;
		}
	}
	/** Draws what is not on the page yet: the elements that are the same at both ends stay. */
	function draw() {
		if (!el) return;
		const next = write(doc, true);
		const was = shown && shown.length === el.children.length ? shown : [];
		if (was !== shown) el.replaceChildren();
		let from = 0;
		let to = next.length;
		let end = was.length;
		while (from < to && from < end && next[from] === was[from]) from++;
		while (to > from && end > from && next[to - 1] === was[end - 1]) {
			to--;
			end--;
		}
		const holder = document.createElement("template");
		holder.innerHTML = next.slice(from, to).join("");
		for (const gone of [...el.children].slice(from, end)) gone.remove();
		el.insertBefore(holder.content, el.children[from] ?? null);
		shown = next;
	}
	/** `drawn`: the browser has drawn it already. `group`: changes of one name that follow each other are undone as one. */
	function commit(next, after, { group, drawn = false, record = true } = {}) {
		doc = settle(next);
		const now = html();
		const changed = now !== made;
		const was = selection;
		made = now;
		stepped = !record;
		selection = after;
		pending = null;
		if (drawn) shown = write(doc, true);
		else {
			draw();
			place();
			reveal();
		}
		if (changed && record) {
			const last = step;
			step = {
				doc,
				selection,
				before: was
			};
			stack.record(step, { group });
			let joined = true;
			stack.map((one) => {
				if (one === last) joined = false;
				return one;
			});
			if (joined) step.before = last.before;
		}
		tell();
		if (!changed) return;
		source = made;
		options.onChange(made);
	}
	/** Puts lines in place of the selection, as many as there is room for. */
	function put(content, at = ends(), group) {
		const most = options.maxLength();
		const fits = most === void 0 ? content : fit(content, Math.max(0, most - count(doc) + count(slice(doc, at.from, at.to))));
		if (!count(fits) && equal(at.from, at.to)) return false;
		const { doc: next, end } = replace(doc, at.from, at.to, fits);
		commit(next, caret(end), { group });
		return true;
	}
	const letters = (text, format) => [{
		...EMPTY,
		runs: tidy([{
			text,
			format
		}])
	}];
	/** The lines of a plain text. In a list they are its items. */
	const paragraphs = (text, format) => text.replace(/[\r\n]+$/, "").split(/[\r\n]+/).map((line) => ({
		...EMPTY,
		runs: tidy([{
			text: line,
			format
		}])
	}));
	function type(text, at) {
		if (put(letters(text, pending ?? formatOver(at)), at, "type")) typed(text);
	}
	/** A word that a spelling checker puts in place of another: it is what that one was, a link too, and the caret stays where the visitor is by now. */
	function correct(text, at) {
		const { focus } = selection;
		const [first] = cut(doc[at.from.line].runs, at.from.at, at.from.at + 1);
		const { doc: next, end } = replace(doc, at.from, at.to, letters(text, first?.format ?? formatAt(at.from)));
		const most = options.maxLength();
		if (most !== void 0 && count(next) > Math.max(most, count(doc))) return;
		const beyond = before(at.to, focus) && focus.line === at.to.line;
		commit(next, caret(beyond ? {
			line: end.line,
			at: focus.at + end.at - at.to.at
		} : end));
	}
	/** After what was typed: a word is undone at a time, and Markdown takes shape. The marks as they were written are one step back. */
	function typed(text) {
		if (/\s$/.test(text)) stack.seal();
		if (!selection || !/[ *_~`)]$/.test(text)) return;
		const { line, at } = selection.focus;
		const now = doc[line];
		if (formatAt(selection.focus).code) return;
		const written = textOf(now).slice(0, at);
		const start = now.kind === "p" && text === " " && STARTS.find(([mark]) => mark.test(written));
		if (start) return commit(doc.map((one, i) => i === line ? {
			kind: start[1],
			depth: 0,
			runs: cut(one.runs, at)
		} : one), caret({
			line,
			at: 0
		}));
		const linked = LINKED.exec(written);
		const link = linked && readLink(linked[2]);
		const [found, mark] = !linked && ROUND.map(([test, name]) => [test.exec(written), name]).find(([hit]) => hit) || [];
		if (!(linked && link) && !(found && mark)) return;
		const [all, , inner] = linked ? [
			linked[0],
			"",
			linked[1]
		] : found;
		const from = at - all.length + (found ? found[1].length : 0);
		const begins = from + (written.slice(from, at).length - inner.length) / 2;
		const runs = cut(now.runs, linked ? from + 1 : begins, (linked ? from + 1 : begins) + inner.length).map((run) => ({
			text: run.text,
			format: link ? {
				...run.format,
				link
			} : {
				...run.format,
				[mark]: true
			}
		}));
		const after = formatAt({
			line,
			at: from
		});
		commit(doc.map((one, i) => i === line ? {
			...one,
			runs: tidy([
				...cut(one.runs, 0, from),
				...runs,
				...cut(one.runs, at)
			])
		} : one), caret({
			line,
			at: from + inner.length
		}));
		pending = after;
		tell();
	}
	/** One step out: a list inside a list, then the list, the quote or the heading itself. */
	const lift = (line) => commit(doc.map((one, i) => i !== line ? one : one.depth ? {
		...one,
		depth: one.depth - 1
	} : {
		...one,
		kind: "p"
	}), caret(selection.focus));
	function enter() {
		const { from, to } = ends();
		const now = doc[to.line];
		if (equal(from, to) && !long(now) && now.kind !== "p") return lift(to.line);
		const kind = /^h/.test(now.kind) && to.at === long(now) ? "p" : now.kind;
		const { link: _, code: __, ...format } = pending ?? formatAt(from);
		const { doc: next } = replace(doc, from, to, [EMPTY, {
			kind,
			depth: now.depth,
			runs: []
		}]);
		const most = options.maxLength();
		if (most !== void 0 && count(next) > most) return;
		const point = {
			line: from.line + 1,
			at: 0
		};
		commit(next, caret(point));
		if (long(doc[point.line]) || same(format, {})) return;
		pending = format;
		tell();
	}
	function erase(kind, target) {
		let { from, to } = ends();
		const back = /Backward/.test(kind);
		const single = equal(from, to);
		if (single) {
			const size = long(doc[from.line]);
			if (back && from.at === 0) {
				if (doc[from.line].kind !== "p") return lift(from.line);
				if (!from.line) return;
				from = {
					line: from.line - 1,
					at: long(doc[from.line - 1])
				};
			} else if (!back && to.at === size) {
				if (to.line === doc.length - 1) return;
				to = {
					line: to.line + 1,
					at: 0
				};
			} else if (target && !equal(target.from, target.to)) ({from, to} = target);
			else if (back) from = {
				line: from.line,
				at: from.at - ([...textOf(doc[from.line]).slice(0, from.at)].pop() ?? "").length
			};
			else to = {
				line: to.line,
				at: to.at + ([...textOf(doc[to.line]).slice(to.at)][0] ?? "").length
			};
		}
		if (single && from.line < to.line && !long(doc[from.line]) && !isList(doc[from.line].kind)) return commit(doc.filter((_, i) => i !== from.line), caret({
			line: from.line,
			at: 0
		}));
		const far = selection && (before(selection.anchor, selection.focus) ? selection.focus : selection.anchor);
		const { doc: next, end } = !single && !from.line && !from.at && !!far && equal(far, last()) ? {
			doc: [EMPTY],
			end: {
				line: 0,
				at: 0
			}
		} : replace(doc, from, to, [EMPTY]);
		commit(next, caret(end), { group: single ? "erase" : void 0 });
	}
	/** The selected items one list further in, or out. */
	function nested(by) {
		const [first, last] = rows();
		const next = settle(doc.map((line, i) => i < first || i > last || !isList(line.kind) ? line : {
			...line,
			depth: Math.min(DEEPEST, Math.max(0, line.depth + by))
		}));
		return next.some((line, i) => line.depth !== doc[i].depth) ? next : doc;
	}
	function run(tool) {
		if (!options.editable()) return;
		selection ??= caret(last());
		const { from, to } = ends();
		const { format, kind } = snapshot();
		const as = KINDS[tool];
		if (tool === "link") return options.onLink();
		if (tool === "undo" || tool === "redo") {
			const entry = stack[tool]();
			if (!entry) return;
			const at = tool === "undo" ? step.before : entry.selection;
			const was = selection.focus;
			step = entry;
			doc = entry.doc;
			commit(doc, at ?? caret(inside(was)), { record: false });
		} else if (tool === "indent" || tool === "outdent") commit(nested(tool === "indent" ? 1 : -1), selection);
		else if (as) {
			const next = kind === as ? "p" : as;
			const [first, last] = rows();
			commit(doc.map((line, i) => i < first || i > last ? line : {
				...line,
				kind: next,
				depth: isList(next) ? line.depth : 0
			}), selection);
		} else if (isMark(tool)) {
			const on = !format[tool];
			if (!equal(from, to)) return commit(reformat(doc, from, to, (own) => ({
				...own,
				[tool]: on
			})), selection);
			pending = {
				...pending ?? formatAt(from),
				[tool]: on
			};
			tell();
		}
	}
	/** Makes the selected words a link, or takes it off (`null`). With nothing selected it is the link round the caret, and with none there, the address itself. */
	function setLink(link) {
		if (!options.editable()) return;
		selection ??= caret(last());
		let { from, to } = ends();
		if (equal(from, to)) {
			const around = linkAround(from);
			if (!around) {
				if (link) put(letters(link.replace(/^(mailto:|tel:|https:\/\/)/, ""), {
					...formatAt(from),
					link
				}));
				return;
			}
			({from, to} = around);
		}
		commit(reformat(doc, from, to, (format) => ({
			...format,
			link: link ?? void 0
		})), caret(to));
	}
	/** A letter in the middle of a run is the browser's to put there: corrections, capitals and spelling go on as in any field. */
	function isTheirs(text, { from, to }) {
		const line = doc[from.line];
		if (!equal(from, to) || pending || !text || !from.at || text === "\n") return false;
		const most = options.maxLength();
		if (most !== void 0 && count(doc) + text.length > most) return false;
		const [left] = cut(line.runs, from.at - 1, from.at);
		const [right] = cut(line.runs, from.at, from.at + 1);
		return !/\n/.test(left.text) && (right ? same(left.format, right.format) : !left.format.link);
	}
	/** The line the browser has written in, read back. */
	function readBack(group) {
		const now = document.getSelection();
		if (!el || !now?.focusNode) return;
		const all = lines();
		const at = lastOf(all, (line) => line.contains(now.focusNode));
		const whole = all.length === doc.length && at >= 0;
		let next = doc;
		if (whole) {
			const runs = readNodes([...all[at].childNodes].filter((node) => !/^[UO]L$/.test(node.nodeName)), true).flatMap((line, i) => i ? [{
				text: "\n",
				format: {}
			}, ...line.runs] : line.runs);
			next = doc.map((line, i) => i === at ? {
				...line,
				runs: tidy(runs)
			} : line);
		} else {
			next = readNodes(el.childNodes, true);
			shown = null;
		}
		const was = doc;
		doc = next;
		const after = {
			anchor: pointOf(now.anchorNode, now.anchorOffset),
			focus: pointOf(now.focusNode, now.focusOffset)
		};
		doc = was;
		commit(next, after, {
			group,
			drawn: whole
		});
	}
	const targetOf = (event) => {
		const [target] = event.getTargetRanges();
		return target ? {
			from: pointOf(target.startContainer, target.startOffset),
			to: pointOf(target.endContainer, target.endOffset)
		} : null;
	};
	const BROWSER = {
		formatBold: "bold",
		formatItalic: "italic",
		formatUnderline: "underline",
		formatStrikeThrough: "strike",
		historyUndo: "undo",
		historyRedo: "redo"
	};
	function onBeforeInput(event) {
		const kind = event.inputType;
		if (!options.editable()) return event.preventDefault();
		if (composing || kind === "insertCompositionText") return;
		look();
		selection ??= caret(last());
		const target = targetOf(event);
		const text = event.data ?? event.dataTransfer?.getData("text/plain") ?? "";
		if (kind === "insertText" && isTheirs(text, ends())) return;
		event.preventDefault();
		if (kind === "insertText") type(text, ends());
		else if (kind === "insertReplacementText") correct(text, target ?? ends());
		else if (kind === "insertParagraph") enter();
		else if (kind === "insertLineBreak") put(letters("\n", formatAt(ends().from)));
		else if (kind.startsWith("delete")) erase(kind, target);
		else if (BROWSER[kind]) run(BROWSER[kind]);
		else if (text && kind.startsWith("insert")) type(text, target && !equal(target.from, target.to) ? target : ends());
	}
	function onInput(event) {
		const { inputType, data } = event;
		if (!inputType) return;
		if (!options.editable()) return asItWas();
		readBack("type");
		if (!composing) typed(data ?? "");
	}
	/** What an input method writes cannot be stopped: where nothing may be written, it is taken out again. */
	function asItWas() {
		shown = null;
		draw();
		place();
	}
	function onCompositionStart() {
		if (!options.editable()) return;
		look();
		const { from, to } = ends();
		if (from.line !== to.line) erase("deleteContent", null);
		composing = {
			from: ends().from,
			pending
		};
	}
	function onCompositionEnd() {
		const began = composing;
		composing = null;
		if (!began || !el) return;
		if (!options.editable()) return asItWas();
		readBack();
		const most = options.maxLength();
		const at = selection.focus;
		const over = most === void 0 ? 0 : Math.min(count(doc) - most, at.line === began.from.line ? at.at - began.from.at : 0);
		if (over > 0) commit(replace(doc, {
			line: at.line,
			at: at.at - over
		}, at, [EMPTY]).doc, caret({
			line: at.line,
			at: at.at - over
		}));
		const { pending: format } = began;
		const end = selection.focus;
		if (format && before(began.from, end)) commit(reformat(doc, began.from, end, () => format), caret(end));
		typed(textOf(doc[end.line]).slice(end.at - 1, end.at));
	}
	function onKeyDown(event) {
		if (event.defaultPrevented || isComposing(event)) return;
		const tool = Object.keys(EDITOR_KEYS).find((name) => matchesShortcut(event, EDITOR_KEYS[name])) ?? (event.ctrlKey && matchesShortcut(event, "mod+y") ? "redo" : null);
		if (tool) {
			event.preventDefault();
			look();
			return run(tool);
		}
		const forward = el && getComputedStyle(el).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
		if (event.key !== forward || event.shiftKey || event.altKey || event.metaKey || event.ctrlKey) return;
		look();
		const { from, to } = ends();
		const format = pending ?? formatAt(from);
		if (!equal(from, to) || !format.code || from.at !== long(doc[from.line])) return;
		event.preventDefault();
		pending = {
			...format,
			code: false
		};
		tell();
	}
	function onCopy(event) {
		look();
		const { from, to } = ends();
		if (!selection || equal(from, to) || !event.clipboardData) return;
		const part = slice(doc, from, to);
		event.clipboardData.setData("text/html", write(part).join(""));
		event.clipboardData.setData("text/plain", plain(part));
		event.preventDefault();
		if (event.type === "cut" && options.editable()) erase("deleteByCut", null);
	}
	function take(data, at = ends()) {
		const text = data?.getData("text/plain") ?? "";
		const rich = data?.getData("text/html");
		const link = /^https?:\/\/\S+$/.test(text.trim()) ? safeLink(text) : null;
		if (link && !equal(at.from, at.to) && at.from.line === at.to.line) return setLink(link);
		const format = pending ?? formatOver(at);
		const content = rich ? readNodes(new DOMParser().parseFromString(rich, "text/html").body.childNodes) : [EMPTY];
		if (!isEmpty(content)) put(content, at);
		else if (text) put(link ? letters(text.trim(), {
			...format,
			link
		}) : paragraphs(text, format), at);
	}
	function onPaste(event) {
		event.preventDefault();
		look();
		if (options.editable()) take(event.clipboardData);
	}
	function onDragStart() {
		look();
		dragged = ends();
	}
	function onDragEnd() {
		dragged = null;
	}
	function onDrop(event) {
		event.preventDefault();
		const from = dragged;
		dragged = null;
		if (!options.editable() || !el) return;
		const place = document.caretPositionFromPoint?.(event.clientX, event.clientY);
		const range = place ? null : document.caretRangeFromPoint?.(event.clientX, event.clientY);
		const node = place?.offsetNode ?? range?.startContainer;
		let at = node && el.contains(node) ? pointOf(node, place?.offset ?? range?.startOffset ?? 0) : last();
		el.focus({ preventScroll: true });
		if (!from) return take(event.dataTransfer, {
			from: at,
			to: at
		});
		const copies = event.ctrlKey || event.altKey;
		if (!before(at, from.from) && !before(from.to, at) && !copies) return;
		const part = slice(doc, from.from, from.to);
		const was = doc;
		if (!copies) {
			const { doc: without, end } = replace(doc, from.from, from.to, [EMPTY]);
			if (before(from.to, at)) at = at.line === from.to.line ? {
				line: end.line,
				at: end.at + at.at - from.to.at
			} : {
				line: at.line - (was.length - without.length),
				at: at.at
			};
			doc = without;
		}
		const { doc: next, end } = replace(doc, at, at, part);
		doc = was;
		const most = options.maxLength();
		if (most === void 0 || count(next) <= Math.max(most, count(was))) commit(next, {
			anchor: at,
			focus: end
		});
	}
	/** Listens to the element; its text is already drawn (by the server, or by the first render). */
	function bind(element) {
		el = element;
		const early = fresh ? readNodes(element.childNodes, true) : doc;
		fresh = false;
		shown = null;
		if (write(early, true).join("") === write(doc, true).join("")) draw();
		else {
			const was = doc;
			const now = document.getSelection();
			doc = early;
			const after = now?.anchorNode && now.focusNode && element.contains(now.anchorNode) && element.contains(now.focusNode) ? {
				anchor: pointOf(now.anchorNode, now.anchorOffset),
				focus: pointOf(now.focusNode, now.focusOffset)
			} : caret(last());
			doc = was;
			commit(early, after);
		}
		const on = {
			beforeinput: onBeforeInput,
			input: onInput,
			compositionstart: onCompositionStart,
			compositionend: onCompositionEnd,
			keydown: onKeyDown,
			copy: onCopy,
			cut: onCopy,
			paste: onPaste,
			dragstart: onDragStart,
			dragend: onDragEnd,
			drop: onDrop,
			pointerdown: () => pressed = true,
			pointerup: () => pressed = false,
			focus: () => {
				if (selection && !pressed) place();
				else look();
				tell();
			},
			blur: () => {
				pressed = false;
				const now = document.getSelection();
				if (document.activeElement !== element && now?.isCollapsed && element.contains(now.anchorNode)) now.removeAllRanges();
				tell();
			}
		};
		const each = (act) => {
			for (const [name, listener] of Object.entries(on)) element[act](name, listener);
			document[act]("selectionchange", onSelectionChange);
		};
		const onSelectionChange = () => {
			if (!composing && document.activeElement === element) look();
		};
		each("addEventListener");
		return () => {
			each("removeEventListener");
			composing = null;
			dragged = null;
			el = null;
		};
	}
	return {
		bind,
		run,
		setLink,
		/** Writes at the caret, over what is selected. */
		insertText(text) {
			if (!options.editable()) return;
			selection ??= caret(last());
			put(paragraphs(text, pending ?? formatOver(ends())));
		},
		/** Other HTML from outside: a value of yours. What was done before cannot be undone into it. */
		load(value) {
			const was = doc;
			doc = read(value);
			source = value;
			made = html();
			pending = null;
			if (selection) selection = {
				anchor: moved(selection.anchor, was, doc),
				focus: moved(selection.focus, was, doc)
			};
			stack.reset(step = {
				doc,
				selection,
				before: null
			});
			draw();
			place();
			tell();
		},
		/** The HTML it stands for: a value of yours as you gave it, until it is changed. */
		source: () => source,
		/** The HTML it writes. */
		html: () => made,
		/** What it was made of: for the first render, on the server too. */
		initial: write(doc, true).join(""),
		focus() {
			if (!el) return;
			selection ??= caret(last());
			el.focus({ preventScroll: true });
			place();
			reveal();
			tell();
		},
		/** Where the selection is in the window, for what stands beside it. */
		rect() {
			const { from, to } = ends();
			return el ? rectOf(from, to) : new DOMRect();
		},
		/** What is selected (or the link round the caret), as a range of the page. */
		range() {
			const { from, to } = ends();
			const at = equal(from, to) ? linkAround(from) ?? {
				from,
				to
			} : {
				from,
				to
			};
			return el ? rangeOf(at.from, at.to) : null;
		},
		getState: () => state,
		subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
	};
}
//#endregion
//#region src/components/liquid-glass/glass-rich-text-editor.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-rich-text-editor.tsx";
var LABELS = {
	toolbar: "Formatting",
	bubble: "Selection",
	bold: "Bold",
	italic: "Italic",
	underline: "Underline",
	strike: "Strikethrough",
	code: "Code",
	h1: "Heading 1",
	h2: "Heading 2",
	h3: "Heading 3",
	bullets: "Bulleted list",
	numbers: "Numbered list",
	quote: "Quote",
	indent: "Indent",
	outdent: "Outdent",
	link: "Link",
	undo: "Undo",
	redo: "Redo",
	address: "Link address",
	apply: "Apply",
	open: "Open link",
	unlink: "Remove link",
	count: (length, most) => `${length} of ${most} characters`
};
/** The room above and below the text and beside it, as in GlassTextarea, and the row of tools over it. */
var SIZE = {
	sm: {
		room: "[--room:3px] sm:[--room:5px]",
		tools: "sm",
		item: "w-7",
		inset: "px-3"
	},
	md: {
		room: "[--room:7px] sm:[--room:9px]",
		tools: "md",
		item: "w-8",
		inset: "px-4"
	},
	lg: {
		room: "[--room:11px]",
		tools: "md",
		item: "w-8",
		inset: "px-[18px]"
	}
};
/** The glass is shaded as a field of three lines is, however long the text: its rim, its bend and its shadow would grow with it. */
var SHADE = 80;
var MARKS = {
	bold: "M7.5 4.5H13a3.6 3.6 0 0 1 0 7.2H7.5zM7.5 11.7h6.3a3.9 3.9 0 0 1 0 7.8H7.5z",
	italic: "M10.5 4.5H17M7 19.5h6.5M13.8 4.5l-3.6 15",
	underline: "M7 4v7a5 5 0 0 0 10 0V4M5.5 20h13",
	strike: "M4 12h16M16.6 7.6C16 5.6 14.3 4.5 12 4.5c-2.6 0-4.6 1.4-4.6 3.6 0 1.7 1 2.9 2.8 3.5M7 16.2c.6 2.1 2.5 3.3 5 3.3 2.8 0 4.8-1.4 4.8-3.7 0-1-.3-1.8-.9-2.4",
	code: "m8.5 7-5 5 5 5M15.5 7l5 5-5 5",
	bullets: "M10 6.5h10M10 12h10M10 17.5h10",
	numbers: "M11 6.5h9M11 12h9M11 17.5h9",
	quote: "M10 7.5c-3 .4-4.5 2.3-4.5 5.2v3.8H10v-4H7.8M18.5 7.5c-3 .4-4.5 2.3-4.5 5.2v3.8h4.5v-4h-2.2",
	indent: "M4 6h16M11 12h9M11 18h9M4 9.5l3 2.5-3 2.5",
	outdent: "M4 6h16M11 12h9M11 18h9M7 9.5 4 12l3 2.5",
	link: "M10.2 13.8a3.9 3.9 0 0 0 5.5 0l3.2-3.2a3.9 3.9 0 0 0-5.5-5.5l-1.4 1.4M13.8 10.2a3.9 3.9 0 0 0-5.5 0l-3.2 3.2a3.9 3.9 0 0 0 5.5 5.5l1.4-1.4",
	redo: "m15.5 5 4 4-4 4M19.5 9H10a5 5 0 0 0 0 10h3.5",
	open: "M9 6H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-2M13 5h6v6M19 5l-8 8"
};
var PEN = {
	bullets: {
		d: "M4.8 6.5h.01M4.8 12h.01M4.8 17.5h.01",
		width: 3
	},
	numbers: {
		d: "M4.2 5.2 5.7 4.5v4.2M4 14.9c.2-1.5 2.7-1.5 2.7 0 0 1.2-2.7 1.9-2.7 3.6h2.8",
		width: 1.5
	}
};
var TURNS = /^(bullets|numbers|quote|indent|outdent|redo|open)$/;
function Mark({ name }) {
	if (/^h\d$/.test(name)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "text-[13px] font-semibold tracking-tight",
		children: name.toUpperCase()
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 214,
		columnNumber: 34
	}, this);
	if (name === "undo") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "undo" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 215,
		columnNumber: 31
	}, this);
	const pen = PEN[name];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": true,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: `size-4 shrink-0 ${TURNS.test(name) ? "rtl:-scale-x-100" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: MARKS[name] }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 219,
			columnNumber: 7
		}, this), pen && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
			d: pen.d,
			strokeWidth: pen.width
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 220,
			columnNumber: 15
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 218,
		columnNumber: 5
	}, this);
}
var EditorContext = (0, import_react.createContext)(null);
function useShared() {
	const shared = (0, import_react.useContext)(EditorContext);
	if (!shared) throw new Error("This part belongs in the `toolbar` of a GlassRichTextEditor.");
	return shared;
}
/** One thing the editor says. Whoever reads it is drawn again only when it changes. */
var useSaid = (editor, read) => {
	const now = () => read(editor.getState());
	return (0, import_react.useSyncExternalStore)(editor.subscribe, now, now);
};
var KIND = {
	h1: "h1",
	h2: "h2",
	h3: "h3",
	bullets: "ul",
	numbers: "ol",
	quote: "blockquote"
};
var isStep = (tool) => /^(undo|redo|indent|outdent)$/.test(tool);
var isOn = (tool, { format, kind }) => isStep(tool) ? false : tool in KIND ? kind === KIND[tool] : !!format[tool];
var isAble = (tool, { can }) => !isStep(tool) || can[tool];
/** A press on a tool leaves the caret, and the words that are selected, where they are. */
var stay = (event) => event.preventDefault();
/** What a tool is and does, for the row over the text and for the bubble. */
function useTool(tool) {
	const { editor, labels, off, link } = useShared();
	const on = useSaid(editor, (state) => isOn(tool, state));
	const able = useSaid(editor, (state) => isAble(tool, state));
	const { ariaKeyshortcuts } = useShortcutHint(EDITOR_KEYS[tool]);
	return {
		"aria-label": labels[tool],
		"aria-keyshortcuts": ariaKeyshortcuts,
		"aria-pressed": isStep(tool) ? void 0 : on,
		disabled: off || !able,
		onMouseDown: stay,
		onClick: (event) => {
			if (tool === "link") return link();
			editor.run(tool);
			if (event.detail) editor.focus();
		}
	};
}
/** One tooltip for all the tools of a row, about the one that was reached last. */
var Tip = (0, import_react.createContext)(null);
function Tips({ children }) {
	const { labels } = useShared();
	const [controller] = (0, import_react.useState)(createTooltipController);
	const [tool, about] = (0, import_react.useState)("bold");
	const tip = (0, import_react.useMemo)(() => ({
		controller,
		about
	}), [controller]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tip.Provider, {
		value: tip,
		children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
			controller,
			type: "description",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, { children: [labels[tool], /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShortcut, { shortcut: EDITOR_KEYS[tool] }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 290,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 288,
		columnNumber: 5
	}, this);
}
/** A tool in a GlassButtonGroup of yours, for `toolbar`: it knows whether it is on, and shows its name and its keys. */
function GlassRichTextEditorTool({ tool, children, className = "" }) {
	const { size } = useShared();
	const tip = (0, import_react.useContext)(Tip);
	const props = useTool(tool);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		...props,
		controller: tip?.controller,
		onPointerEnter: () => tip?.about(tool),
		onFocus: () => tip?.about(tool),
		render: ({ "aria-describedby": _, ...own }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
			...own,
			className: `px-0! ${SIZE[size].item} transition-[background-color] duration-150 aria-pressed:bg-current/15 ${className}`,
			children: children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: tool }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 314,
				columnNumber: 24
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 313,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 306,
		columnNumber: 5
	}, this);
}
/** For a button of your own in `toolbar`: what the editor can do, and what is on where the caret is. */
function useGlassRichTextEditor() {
	const { editor } = useShared();
	const state = (0, import_react.useSyncExternalStore)(editor.subscribe, editor.getState, editor.getState);
	return {
		/** Does what a tool does. */
		run: editor.run,
		isOn: (tool) => isOn(tool, state),
		can: (tool) => isAble(tool, state),
		/** Writes at the caret, over what is selected: an emoji, a name. */
		insertText: editor.insertText,
		focus: editor.focus,
		/** How long the text is, as `maxLength` counts. */
		length: state.length
	};
}
var GROUPS = [
	[
		"bold",
		"italic",
		"underline",
		"strike",
		"code"
	],
	[
		"h1",
		"h2",
		"h3"
	],
	[
		"bullets",
		"numbers",
		"quote"
	],
	["link"],
	["undo", "redo"]
];
/** The kit's row: a body of glass for each family. Where there is no room for all of them side by side they stand in two rows. */
var Tools = (0, import_react.memo)(function Tools() {
	const { id, labels, size } = useShared();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
		"aria-label": labels.toolbar,
		"aria-controls": id,
		className: "max-w-full flex-wrap",
		children: GROUPS.map((tools) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
			size: SIZE[size].tools,
			children: tools.map((tool) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditorTool, { tool }, tool, false, {
				fileName: _jsxFileName,
				lineNumber: 348,
				columnNumber: 13
			}, this))
		}, tools[0], false, {
			fileName: _jsxFileName,
			lineNumber: 346,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 344,
		columnNumber: 5
	}, this);
});
var WORDS = [
	"bold",
	"italic",
	"underline",
	"strike",
	"code"
];
/** A tool in the bubble. The bubble is glass, so it has no glass of its own; one that is on is filled, as in the row over the text. (UI SDK's part is the button.) */
var TOOL = `${softButton("md", "bare", true)} aria-pressed:bg-current/15 aria-pressed:opacity-100`;
function BubbleTool({ tool }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarButton, {
		...useTool(tool),
		"data-glass-pick": "",
		className: TOOL,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: tool }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 365,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 364,
		columnNumber: 5
	}, this);
}
/** The address of a link, in the bubble. Enter takes it, Escape leaves it as it was. */
function Address({ onDone }) {
	const { editor, labels } = useShared();
	const field = (0, import_react.useRef)(null);
	const [was] = (0, import_react.useState)(() => editor.getState().format.link ?? "");
	const [text, setText] = (0, import_react.useState)(was);
	const [wrong, setWrong] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		field.current?.focus({ preventScroll: true });
		field.current?.select();
		const range = editor.range();
		if (!range || typeof Highlight === "undefined") return;
		CSS.highlights.set("glass-editor", new Highlight(range));
		return () => {
			CSS.highlights.delete("glass-editor");
		};
	}, [editor]);
	const apply = () => {
		const link = readLink(text);
		if (text.trim() && !link) {
			setWrong(true);
			if (!matchMedia("(prefers-reduced-motion: reduce)").matches) field.current?.animate(INPUT_SHAKE.x.map((x) => ({
				transform: `translateX(${x}px)`,
				easing: INPUT_SHAKE.ease
			})), INPUT_SHAKE.ms);
			return;
		}
		editor.setLink(link);
		onDone();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
			ref: field,
			type: "text",
			inputMode: "url",
			autoComplete: "off",
			autoCapitalize: "off",
			spellCheck: false,
			"aria-label": labels.address,
			"aria-invalid": wrong || void 0,
			placeholder: labels.address,
			value: text,
			onChange: (event) => {
				setText(event.target.value);
				setWrong(false);
			},
			onKeyDown: (event) => {
				if (event.key !== "Enter" || isComposing(event)) return;
				event.preventDefault();
				apply();
			},
			className: "h-8 w-52 min-w-0 bg-transparent px-3 text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:w-60 sm:text-sm"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 402,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			variant: "bare",
			iconOnly: true,
			"aria-label": labels.apply,
			onClick: apply,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 426,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 425,
			columnNumber: 7
		}, this),
		was && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			asChild: true,
			variant: "bare",
			iconOnly: true,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: was,
				target: "_blank",
				rel: "noopener noreferrer",
				"aria-label": labels.open,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: "open" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 432,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 431,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 430,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			variant: "bare",
			iconOnly: true,
			"aria-label": labels.unlink,
			onClick: () => {
				editor.setLink(null);
				onDone();
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "trash" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 444,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 435,
			columnNumber: 11
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 429,
			columnNumber: 9
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 401,
		columnNumber: 5
	}, this);
}
/** Over the words that are selected: the tools for them, or the address of their link. */
function Bubble({ field, words, linking, onLinking }) {
	const { editor, id, labels, off } = useShared();
	const which = useSaid(editor, (state) => state.focused ? state.selected : "");
	const [held, setHeld] = (0, import_react.useState)(false);
	const [hushed, setHushed] = (0, import_react.useState)("");
	const inner = (0, import_react.useRef)(null);
	const open = !off && (linking || words && !!which && !held && which !== hushed);
	(0, import_react.useEffect)(() => {
		const el = field.current;
		if (!el) return;
		const press = () => setHeld(true);
		const release = () => setHeld(false);
		el.addEventListener("pointerdown", press);
		addEventListener("pointerup", release);
		addEventListener("pointercancel", release);
		return () => {
			el.removeEventListener("pointerdown", press);
			removeEventListener("pointerup", release);
			removeEventListener("pointercancel", release);
		};
	}, [field]);
	const showing = (0, import_react.useRef)({
		open,
		box: null
	});
	showing.current.open = open;
	const [anchor] = (0, import_react.useState)(() => ({ getBoundingClientRect() {
		const now = showing.current;
		if (now.open || !now.box) {
			const { x, y, width, height } = editor.rect();
			const view = field.current?.getBoundingClientRect();
			const top = view ? Math.min(Math.max(y, view.top), view.bottom) : y;
			const bottom = view ? Math.max(Math.min(y + height, view.bottom), top) : y + height;
			now.box = new DOMRect(x, top, width, bottom - top);
		}
		return now.box;
	} }));
	const under = (0, import_react.useSyncExternalStore)(noChange, () => matchMedia("(pointer: coarse)").matches, () => false);
	(0, import_react.useEffect)(() => {
		const host = inner.current?.parentElement;
		if (!open || !host) return;
		const watch = new MutationObserver(() => followGlass(host));
		watch.observe(host, {
			attributes: true,
			attributeFilter: ["style"]
		});
		return () => watch.disconnect();
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
		open,
		onOpenChange: (_, { reason }) => {
			if (reason === "escape-key") {
				if (linking) editor.focus();
				else setHushed(which);
			}
			if (linking) onLinking(false);
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
			"data-glass-skip": "",
			"aria-label": linking ? labels.address : labels.bubble,
			anchor,
			side: under ? "bottom" : "top",
			sideOffset: under ? 14 : 8,
			initialFocus: "none",
			finalFocus: "none",
			render: ({ "aria-labelledby": _, ...own }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				...own,
				...SURFACE_CARD,
				className: `group/glass w-max max-w-[calc(100vw-1rem)] rounded-full p-1 overflow-visible! outline-none ${POP}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 527,
				columnNumber: 78
			}, this),
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: inner,
				"aria-hidden": true,
				className: "hidden"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 529,
				columnNumber: 9
			}, this), linking ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-1",
				onKeyDown: (event) => {
					const stops = event.currentTarget.querySelectorAll("input,button,a");
					if (event.key !== "Tab" || event.target !== stops[event.shiftKey ? 0 : stops.length - 1]) return;
					event.preventDefault();
					onLinking(false);
					editor.focus();
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Address, { onDone: () => {
					onLinking(false);
					editor.focus();
				} }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 542,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 531,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toolbar, {
				"aria-label": labels.bubble,
				"aria-controls": id,
				className: "flex items-center gap-1",
				onKeyDown: (event) => {
					if (event.key !== "Escape") return;
					editor.focus();
				},
				children: [
					WORDS.map((tool) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BubbleTool, { tool }, tool, false, {
						fileName: _jsxFileName,
						lineNumber: 560,
						columnNumber: 15
					}, this)),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ToolbarSeparator, { className: `h-4 w-px shrink-0 ${LINE}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 562,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BubbleTool, { tool: "link" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 563,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 550,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 518,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 507,
		columnNumber: 5
	}, this);
}
var noChange = () => () => {};
/** How much is written. Read out as the focus comes, and once more when there is no room left. */
function Count({ id, most, className }) {
	const { editor, labels } = useShared();
	const length = useSaid(editor, (state) => state.length);
	const full = length >= most;
	const said = (0, import_react.useRef)(full);
	(0, import_react.useEffect)(() => {
		if (full && !said.current) announce(labels.count(length, most));
		said.current = full;
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		className: `text-end text-xs leading-4 tabular-nums select-none ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			children: [
				length,
				" / ",
				most
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 586,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			id,
			className: "sr-only",
			children: labels.count(length, most)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 589,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 585,
		columnNumber: 5
	}, this);
}
function GlassRichTextEditor({ value: given, defaultValue = "", onValueChange, variant = "glass", size = "md", rows = 5, maxRows = variant === "glass" ? 14 : void 0, toolbar, bubble = true, maxLength, placeholder, name, form, required = false, disabled = false, readOnly = false, surface, labels: ownLabels, className = "", ref, id: ownId, style, onKeyDown, onFocus, onBlur, ...rest }) {
	const madeId = (0, import_react.useId)();
	const around = useFieldControl();
	const off = disabled || !!around?.disabled;
	const id = ownId ?? `${madeId}-text`;
	const host = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const text = (0, import_react.useRef)(null);
	const sent = (0, import_react.useRef)(null);
	const tools = (0, import_react.useRef)(null);
	const [linking, setLinking] = (0, import_react.useState)(false);
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const glass = variant === "glass";
	const s = SIZE[size];
	(0, import_react.useImperativeHandle)(ref, () => text.current, [glass]);
	useInputShake(host, true);
	useGrow(host, inside, glass);
	const value = given === null ? "" : given;
	const tell = useAnswers(value, () => editor.source(), () => follow());
	const latest = (0, import_react.useRef)({
		tell,
		value,
		onValueChange,
		maxLength,
		still: off || readOnly,
		defaultValue
	});
	latest.current = {
		tell,
		value,
		onValueChange,
		maxLength,
		still: off || readOnly,
		defaultValue
	};
	const [editor] = (0, import_react.useState)(() => createEditor(value ?? defaultValue, {
		editable: () => !latest.current.still && !sent.current?.matches(":disabled"),
		maxLength: () => latest.current.maxLength,
		onLink: () => setLinking(true),
		onChange() {
			send();
			tellForm(sent.current, "input");
			latest.current.tell(editor.html());
			latest.current.onValueChange?.(editor.html());
		}
	}));
	/** The form's field has the text as it is now. */
	const send = () => {
		if (sent.current) sent.current.value = /^(?:<[^>]*>)*$/.test(editor.html()) ? "" : editor.html();
	};
	/** The text is what your value says. */
	const follow = () => {
		const { value: now } = latest.current;
		if (now !== void 0 && now !== editor.source()) editor.load(now);
		send();
	};
	(0, import_react.useLayoutEffect)(follow, [editor]);
	(0, import_react.useLayoutEffect)(() => text.current ? editor.bind(text.current) : void 0, [editor]);
	(0, import_react.useEffect)(() => {
		const onReset = (event) => {
			if (event.target !== sent.current?.form) return;
			setTimeout(() => {
				if (event.defaultPrevented) return;
				const was = editor.html();
				if (latest.current.value === void 0) editor.load(latest.current.defaultValue);
				follow();
				if (latest.current.value === void 0 && editor.html() !== was) latest.current.onValueChange?.(editor.html());
			});
		};
		document.addEventListener("reset", onReset, true);
		return () => document.removeEventListener("reset", onReset, true);
	}, [editor]);
	const labels = (0, import_react.useMemo)(() => ({
		...LABELS,
		...ownLabels
	}), [ownLabels]);
	const still = off || readOnly;
	const shared = (0, import_react.useMemo)(() => ({
		editor,
		id,
		labels,
		size,
		off: still,
		link: () => setLinking(true)
	}), [
		editor,
		id,
		labels,
		size,
		still
	]);
	const empty = useSaid(editor, (state) => state.empty);
	const [first] = (0, import_react.useState)(() => ({
		__html: editor.initial,
		sent: editor.html()
	}));
	const began = (0, import_react.useRef)("");
	const counts = maxLength !== void 0 && !readOnly;
	const described = [rest["aria-describedby"], counts && `${madeId}-count`].filter(Boolean).join(" ") || void 0;
	const own = {
		...rest,
		id,
		role: "textbox",
		"aria-multiline": true,
		"aria-placeholder": placeholder,
		"aria-describedby": described,
		"aria-readonly": readOnly || void 0,
		"aria-disabled": off || void 0,
		"aria-required": required || void 0,
		tabIndex: off ? void 0 : rest.tabIndex ?? 0,
		ref: text,
		onKeyDown(event) {
			onKeyDown?.(event);
			if (event.key !== "F10" || !event.altKey) return;
			event.preventDefault();
			(tools.current?.querySelector("[tabindex=\"0\"]") ?? document.querySelector(`[role=toolbar][aria-controls="${id}"] [tabindex="0"]`))?.focus();
		},
		onFocus(event) {
			onFocus?.(event);
			began.current = editor.source();
		},
		onBlur(event) {
			onBlur?.(event);
			if (began.current !== editor.source()) tellForm(sent.current, "change");
		}
	};
	const props = around ? around.props(own) : own;
	const field = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...props,
		contentEditable: !still,
		suppressContentEditableWarning: true,
		suppressHydrationWarning: true,
		dangerouslySetInnerHTML: first,
		"data-placeholder": placeholder,
		"data-empty": empty ? "" : void 0,
		style: {
			minHeight: `calc(${rows}lh + 2 * var(--room))`,
			maxHeight: maxRows ? `calc(${Math.max(rows, maxRows)}lh + 2 * var(--room))` : void 0,
			...style
		},
		className: `relative w-full py-(--room) whitespace-pre-wrap outline-none data-empty:before:pointer-events-none data-empty:before:absolute data-empty:before:[padding-inline-end:inherit] data-empty:before:text-current/50 data-empty:before:content-[attr(data-placeholder)] ${NO_BARS} ${TEXTAREA_SIZES[size].text} ${s.room} ${glass ? s.inset : ""} ${maxRows ? "overflow-y-auto" : ""} ${off ? "cursor-not-allowed" : readOnly ? "" : "cursor-text"} ${PROSE}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 733,
		columnNumber: 5
	}, this);
	const under = counts && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Count, {
		id: `${madeId}-count`,
		most: maxLength,
		className: glass ? `pb-2.5 ${s.inset} opacity-70` : `pt-1 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 746,
		columnNumber: 27
	}, this);
	const posted = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("textarea", {
		ref: sent,
		name: name ?? around?.name,
		form,
		required,
		disabled: off,
		defaultValue: first.sent,
		"aria-hidden": true,
		tabIndex: -1,
		wrap: "off",
		onFocus: () => editor.focus(),
		className: "pointer-events-none absolute bottom-0 left-1/2 size-px resize-none opacity-0"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 749,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorContext.Provider, {
		value: shared,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `flex min-w-0 flex-col gap-2 ${ownWidth(className) ? "" : "w-full"} ${className}`,
			children: [
				toolbar !== false && !readOnly && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: tools,
					className: `[:has(textarea:disabled)>&]:opacity-40 [:has(textarea:disabled)>&_:is(:disabled,[data-disabled],[aria-disabled=true])]:opacity-100! ${glass ? "" : "sticky top-2 z-10 [&_[data-glass-host]]:backdrop-blur-lg"}`,
					onKeyDown: (event) => {
						if (event.key !== "Escape" || event.defaultPrevented) return;
						event.preventDefault();
						editor.focus();
					},
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tips, { children: toolbar ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tools, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 781,
						columnNumber: 31
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 781,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 769,
					columnNumber: 11
				}, this),
				glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: host,
					"data-glass-host": "",
					className: `group/glass relative has-[textarea:disabled]:opacity-40 ${TEXTAREA_SIZES[size].corners} ${INPUT_GLASS.fallback.clear}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
							material: "clear",
							surface: made,
							tint: INPUT_GLASS.tint,
							blur: INPUT_GLASS.blur,
							swell: false,
							optics: INPUT_GLASS.optics,
							restHeight: SHADE
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 787,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "h-full overflow-clip rounded-[inherit]",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								ref: inside,
								children: [
									field,
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 792,
										columnNumber: 17
									}, this),
									under
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 790,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 789,
							columnNumber: 13
						}, this),
						posted
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 785,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: host,
					className: `relative has-[textarea:disabled]:opacity-40 ${INK}`,
					children: [
						field,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 801,
							columnNumber: 13
						}, this),
						under,
						posted
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 799,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 806,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
					href: "glass-rich-text-editor",
					precedence: "default",
					children: "::highlight(glass-editor){background-color:rgb(0 136 255/.3)}"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 808,
					columnNumber: 9
				}, this),
				!readOnly && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bubble, {
					field: text,
					words: bubble,
					linking,
					onLinking: setLinking
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 811,
					columnNumber: 23
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 767,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 766,
		columnNumber: 5
	}, this);
}
/** Shows what was written, on a page or on glass: no editor, no script, and only the lines and formats the editor knows. */
function GlassRichText({ html, className = "", ...rest }) {
	const clean = (0, import_react.useMemo)(() => ({ __html: cleanHtml(html) }), [html]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 822,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...rest,
		dangerouslySetInnerHTML: clean,
		className: `${PROSE} ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 823,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 821,
		columnNumber: 5
	}, this);
}
//#endregion
export { useGlassRichTextEditor as i, GlassRichTextEditor as n, GlassRichTextEditorTool as r, GlassRichText as t };
