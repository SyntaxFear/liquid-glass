import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as QUIET, G as TONE, St as placed, Vt as useValue, a as EASE, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as useGlide } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
import { c as ProseStyles } from "./glass-typography-j6ZTqK7y.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
//#region src/components/liquid-glass/glass-code-tokens.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var OTHER = {
	typescript: "ts",
	mts: "ts",
	cts: "ts",
	javascript: "js",
	mjs: "js",
	cjs: "js",
	jsonc: "json",
	json5: "json",
	webmanifest: "json",
	scss: "css",
	less: "css",
	postcss: "css",
	htm: "html",
	xml: "html",
	svg: "html",
	sh: "bash",
	shell: "bash",
	zsh: "bash",
	console: "bash",
	terminal: "bash",
	patch: "diff"
};
var KEYWORDS = new Set("abstract as asserts async await break case catch class const continue debugger declare default delete do else enum export extends finally for from function get if implements import in infer instanceof interface is keyof let namespace new of override private protected public readonly return satisfies set static super switch this throw try type typeof using var void while with yield".split(" "));
var VALUES = new Set("true false null undefined NaN Infinity".split(" "));
/** Words of the language that are names too: `type`, `from`, `get`… They are keywords only where a name or a string follows. */
var SOFT = new Set("abstract as asserts async declare from get infer is namespace of override readonly satisfies set static type using".split(" "));
/** After one of these, or a sign, comes a value: a `/` begins a pattern there, and a `<` an element. */
var BEFORE_VALUE = /^(return|typeof|case|in|of|default|await|yield|delete|void|throw|new|else|do|=>|[([{,;=:?!&|+\-*%^~<>])$/;
/** This deep in templates and elements it reads no further. */
var DEEP = 60;
function read(code) {
	const out = [];
	let at = 0;
	/** The last word or sign that was not a space or a comment. */
	let last = "";
	const put = (text, kind) => {
		if (!text) return text;
		at += text.length;
		const before = out[out.length - 1];
		if (before && before.kind === kind) before.text += text;
		else out.push({
			text,
			kind
		});
		if (kind !== "comment" && text.trim()) last = text.trim();
		return text;
	};
	/** What the pattern (a sticky one) finds here, or this many letters on. */
	const find = (pattern, on = 0) => {
		pattern.lastIndex = at + on;
		return pattern.exec(code)?.[0] ?? "";
	};
	return {
		out,
		put,
		find,
		/** Takes what the pattern finds here. */
		eat: (pattern, kind) => put(find(pattern), kind),
		more: () => at < code.length,
		char: () => code[at] ?? "",
		last: () => last,
		rest: () => void put(code.slice(at))
	};
}
var STRING = /"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?/y;
var COMMENT = /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/y;
var NUMBER = /(?:0[xob][\da-f_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:e[+-]?\d+)?)n?/iy;
var NAME = /[\p{L}\p{Nl}$_][\p{L}\p{N}\p{M}$_]*/uy;
/** `closes`: only up to the brace that ends this part, which is left for who asked. */
function script(r, jsx, closes = false, depth = 0) {
	if (depth > DEEP) return r.rest();
	for (let braces = 0; r.more();) {
		if (r.eat(/\s+/y) || r.eat(COMMENT, "comment") || r.eat(STRING, "string")) continue;
		const char = r.char();
		const value = !r.last() || BEFORE_VALUE.test(r.last());
		if (char === "`") template(r, jsx, depth + 1);
		else if (jsx && value && r.find(/<(?:>|[\p{L}_$][\p{L}\p{N}_$.:-]*(?![\p{L}\p{N}_$.:-]|\s*,|\s+extends\b))/uy)) element(r, depth + 1);
		else if (value && r.eat(/\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/y, "string")) continue;
		else if (r.eat(NUMBER, "number")) continue;
		else if (r.find(NAME)) word(r);
		else {
			if (char === "{") braces++;
			if (char === "}" && !braces-- && closes) return;
			if (!r.eat(/=>|\.\.\.|\?\./y)) r.put(char);
		}
	}
}
function word(r) {
	const name = r.find(NAME);
	const before = r.last();
	const follows = (pattern) => !!r.find(pattern, name.length);
	const calls = follows(/\s*(?:<[^()<>]*>)?\(/y);
	if (/^\??\.$/.test(before)) r.put(name, calls ? "title" : void 0);
	else if (/^[{,;(]$/.test(before) && follows(/\s*\??:(?!:)/y)) r.put(name);
	else if (VALUES.has(name)) r.put(name, "number");
	else if (KEYWORDS.has(name) && (!SOFT.has(name) || follows(/\s+[\p{L}_$"'{*[(]/uy))) r.put(name, "keyword");
	else r.put(name, calls || /^\p{Lu}[\p{L}\d]*\p{Ll}/u.test(name) || /^(class|interface|enum|type|function|new|extends|implements)$/.test(before) ? "title" : void 0);
}
function template(r, jsx, depth) {
	r.put("`", "string");
	while (r.more()) {
		r.eat(/(?:\\[\s\S]|\$(?!\{)|[^`\\$])+/y, "string");
		if (!r.eat(/\$\{/y)) return void r.eat(/`/y, "string");
		script(r, jsx, true, depth);
		r.eat(/\}/y);
	}
}
/** One element with all that is in it, from its `<`. */
function element(r, depth) {
	if (depth > DEEP) return r.rest();
	r.put("<");
	r.eat(/[\p{L}\p{N}_$.:-]+/uy, "tag");
	if (attributes(r, true, depth)) return;
	while (r.more()) {
		r.eat(/[^<{]+/y);
		if (r.eat(/<\//y)) {
			r.eat(/[\p{L}\p{N}_$.:-]+/uy, "tag");
			r.eat(/\s*>/y);
			return;
		}
		if (r.char() === "<") element(r, depth + 1);
		else if (r.eat(/\{/y)) {
			script(r, true, true, depth + 1);
			r.eat(/\}/y);
		}
	}
}
/** Up to the `>`, and with it. Says whether the element is over with that. */
function attributes(r, jsx, depth) {
	while (r.more()) {
		if (r.eat(/\s+/y) || jsx && r.eat(COMMENT, "comment")) continue;
		if (r.eat(/\/>/y)) return true;
		if (r.eat(/>/y)) return false;
		if (r.eat(/=\s*/y)) {
			if (r.eat(/"[^"]*"?|'[^']*'?/y, "string") || !jsx && r.eat(/[^\s>{]+/y, "string")) continue;
			if (jsx && r.char() === "<") element(r, depth + 1);
		} else if (jsx && r.eat(/\{/y)) {
			script(r, true, true, depth + 1);
			r.eat(/\}/y);
		} else if (!r.eat(/[^\s=>/{]+/y, "name")) r.put(r.char());
	}
	return true;
}
function html(r) {
	while (r.more()) {
		if (r.eat(/[^<&]+/y) || r.eat(/<!--[\s\S]*?(?:-->|$)/y, "comment") || r.eat(/<[!?][^>]*>?/y, "comment") || r.eat(/&#?\w+;/y, "number")) continue;
		if (!r.find(/<\/?[\p{L}]/uy)) {
			r.put(r.char());
			continue;
		}
		const open = r.eat(/<\/?/y) === "<";
		const name = r.eat(/[^\s/>]+/y, "tag").toLowerCase();
		if (attributes(r, false, 0) || !open || !/^(script|style)$/.test(name)) continue;
		const inside = r.find(name === "style" ? /[\s\S]*?(?=<\/style|$)/iy : /[\s\S]*?(?=<\/script|$)/iy);
		for (const token of tokensOf(inside, name === "style" ? "css" : "js")) r.put(token.text, token.kind);
	}
}
function css(r) {
	while (r.more()) {
		if (r.eat(/\s+|[{};]/y) || r.eat(/\/\*[\s\S]*?(?:\*\/|$)|\/\/ .*/y, "comment")) continue;
		if (r.eat(/@[\w-]+/y, "keyword")) {
			while (r.more() && !/[{;]/.test(r.char())) if (!r.eat(STRING, "string") && !r.eat(/\(|\)|[^"'(){;]+/y)) r.put(r.char());
		} else if (r.find(/(?:"[^"]*"|'[^']*'|[^{};"'])*\{/y)) r.eat(/(?:"[^"]*"|'[^']*'|[^{};"'])*?(?=\s*\{)/y, "tag");
		else {
			r.eat(/[\w-]+(?=\s*:)/y, "name");
			while (r.more() && !/[;}]/.test(r.char())) {
				if (r.eat(STRING, "string") || r.eat(/\/\*[\s\S]*?(?:\*\/|$)/y, "comment") || r.eat(/#[\da-f]{3,8}\b|[+-]?(?:\d*\.)?\d+(?:%|[a-z]+)?/iy, "number") || r.eat(/!important/y, "keyword") || r.eat(/[\w-]+(?=\()/y, "title") || r.eat(/[\w-]+/y)) continue;
				r.put(r.char());
			}
		}
	}
}
function json(r) {
	while (r.more()) {
		if (r.eat(/[\s{}[\],:]+/y) || r.eat(COMMENT, "comment") || r.eat(/"(?:\\.|[^"\\\n])*"(?=\s*:)/y, "name") || r.eat(STRING, "string") || r.eat(/-?(?:\d+\.?\d*(?:e[+-]?\d+)?)|true|false|null/iy, "number") || r.eat(/[\w$]+/y)) continue;
		r.put(r.char());
	}
}
var SHELL = /(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|set|unset|source|exit)(?![\w-])/y;
/** (A text in quotes may go on over the end of its line here.) */
var QUOTED = /"(?:\\[\s\S]|[^"\\])*"?|'[^']*'?/y;
function bash(r) {
	for (let first = true; r.more();) {
		if (r.eat(/[^\S\n]+|\\\n/y)) continue;
		if (r.eat(/\n|&&|\|\|?|;+|[({]/y)) first = true;
		else if (r.eat(/#.*/y, "comment")) continue;
		else if (r.eat(QUOTED, "string") || r.eat(/\$(?:\w+|\{[^}]*\}|[?!#@*$])/y, "number") || r.eat(/[<>]+&?\d?|&/y)) first = false;
		else if (first && r.eat(/\w+(?==)/y, "name")) {
			r.eat(/=/y);
			if (!r.eat(QUOTED, "string")) r.eat(/[^\s;|&$]+/y);
		} else if (first && r.eat(SHELL, "keyword")) continue;
		else if (first && r.eat(/[^\s;|&()<>"'$=]+/y, "title")) first = false;
		else if (r.eat(/--?[\w-]+/y, "name") || r.eat(/[^\s;|&()<>"'$]+/y)) first = false;
		else r.put(r.char());
	}
}
/** The words of a piece of code, each with what it is. In a language it does not know, all of it is one. */
function tokensOf(code, lang = "text") {
	const name = lang.toLowerCase();
	const known = OTHER[name] ?? name;
	const r = read(code);
	if (known === "html") html(r);
	else if (known === "css") css(r);
	else if (known === "json") json(r);
	else if (known === "bash") bash(r);
	else if (/^[jt]sx?$/.test(known)) script(r, known !== "ts");
	r.rest();
	return r.out;
}
/** The same, line by line. */
function linesOf(tokens) {
	const lines = [[]];
	for (const token of tokens) token.text.split("\n").forEach((text, i) => {
		if (i) lines.push([]);
		if (text) lines[lines.length - 1].push({
			...token,
			text
		});
	});
	return lines;
}
/** Whether a language's name is that of a patch: its lines begin with what became of them. */
var isPatch = (lang = "") => /^(diff|patch)$/i.test(lang);
//#endregion
//#region src/components/liquid-glass/glass-code-block.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-code-block.tsx";
/** 4.5:1 on the panel, on a marked line and on one that was added or taken out. By the page, and once there is glass around it by the tone of that. (A shade deeper on light glass than TONE's words, and paler on dark: a strong colour behind the pane comes through it.) */
var KIND = {
	comment: QUIET,
	string: TONE.green.text,
	number: "text-orange-800 dark:text-orange-300 [[data-glass-tone=light]_&]:text-orange-800 [[data-glass-tone=dark]_&]:text-orange-300",
	keyword: "text-blue-800 dark:text-blue-300 [[data-glass-tone=light]_&]:text-blue-800 [[data-glass-tone=dark]_&]:text-blue-300",
	title: "text-violet-800 dark:text-violet-300 [[data-glass-tone=light]_&]:text-violet-800 [[data-glass-tone=dark]_&]:text-violet-300",
	tag: "text-rose-800 dark:text-rose-300 [[data-glass-tone=light]_&]:text-rose-800 [[data-glass-tone=dark]_&]:text-rose-300",
	name: "text-cyan-800 dark:text-cyan-300 [[data-glass-tone=light]_&]:text-cyan-800 [[data-glass-tone=dark]_&]:text-cyan-300"
};
/** The sign before a line that was added or taken out, in the green and the red of TONE. */
var SIGN = {
	"+": "after:text-green-800 dark:after:text-green-400 [[data-glass-tone=light]_&]:after:text-green-800 [[data-glass-tone=dark]_&]:after:text-green-400",
	"-": "after:text-red-700 dark:after:text-red-400 [[data-glass-tone=light]_&]:after:text-red-700 [[data-glass-tone=dark]_&]:after:text-red-400"
};
/** (`button`: how far down the one that copies stands on the code, level with the first line.) */
var SIZE = {
	sm: {
		text: "text-xs leading-5",
		room: "py-3",
		head: "text-xs",
		button: "top-2"
	},
	md: {
		text: "text-[13px] leading-6",
		room: "py-3.5",
		head: "text-[13px]",
		button: "top-3"
	},
	lg: {
		text: "text-sm leading-6",
		room: "py-4",
		head: "text-sm",
		button: "top-3.5"
	}
};
/** The room of the button that copies, where it stands on the code (px). */
var BESIDE = 40;
/** The lines as they are shown, and the text to copy. */
function readCode(given, lang, diff, highlight) {
	const code = given.replace(/\r\n?/g, "\n").replace(/^[^\S\n]*\n/, "").trimEnd();
	const paint = (text) => highlight?.(text, lang) ?? linesOf(tokensOf(text, lang));
	if (isPatch(lang) && !diff) return {
		lines: code.split("\n").map((line) => {
			const head = /^(diff |index |--- |\+\+\+ |@@)/.test(line);
			return {
				sign: head ? void 0 : line.startsWith("+") ? "+" : line.startsWith("-") ? "-" : void 0,
				tokens: [{
					text: head ? line : line.slice(1),
					kind: head ? "comment" : void 0
				}]
			};
		}),
		text: code
	};
	if (diff) {
		const rows = code.split("\n");
		const signs = rows.map((row) => row[0] === "+" || row[0] === "-" ? row[0] : void 0);
		const plain = rows.map((row) => row.slice(1));
		const tokens = paint(plain.join("\n"));
		return {
			lines: plain.map((_, i) => ({
				tokens: tokens[i] ?? [],
				sign: signs[i]
			})),
			text: plain.filter((_, i) => signs[i] !== "-").join("\n")
		};
	}
	const rows = code.split("\n");
	if (!/^(bash|sh|shell|zsh|console|terminal)$/i.test(lang) || !rows.some((row) => row.startsWith("$ "))) return {
		lines: paint(code).map((tokens) => ({ tokens })),
		text: code
	};
	let on = false;
	const shell = rows.map((row) => {
		const command = on || row.startsWith("$ ");
		const begins = !on && command;
		on = command && row.endsWith("\\");
		return {
			command,
			begins,
			text: begins ? row.slice(2) : row
		};
	});
	const commands = shell.filter((row) => row.command).map((row) => row.text);
	const tokens = paint(commands.join("\n"));
	let next = 0;
	return {
		lines: shell.map(({ command, begins, text }) => command ? {
			tokens: tokens[next++] ?? [],
			shell: begins ? "command" : void 0
		} : {
			tokens: [{ text }],
			shell: "said"
		}),
		text: commands.join("\n")
	};
}
/** `'2,5-7'` as the lines it means. */
function readMarks(marks) {
	if (typeof marks !== "string") return new Set(marks);
	return new Set(marks.split(",").flatMap((part) => {
		const [from, to = from] = part.split("-").map(Number);
		return from && to >= from ? Array.from({ length: Math.min(to - from + 1, 1e4) }, (_, i) => from + i) : [];
	}));
}
var TAGS = {
	"+": "ins",
	"-": "del"
};
function GlassCodeBlock({ code = "", lang = "text", title, files, value, defaultValue, onValueChange, lineNumbers = false, marks, diff = false, wrap = false, maxLines, copy = true, size = "md", variant = "panel", highlight, label = "Code", filesLabel = "File", copyLabel = "Copy code", moreLabel = (lines) => `Show all ${lines} lines`, lessLabel = "Show less", className = "", style, ...rest }) {
	const id = (0, import_react.useId)();
	const [name, setName] = useValue(value, defaultValue ?? files?.[0]?.name ?? "", onValueChange);
	const file = files?.find((one) => one.name === name) ?? files?.[0];
	const shown = file ? file.code : code;
	const language = file?.lang ?? lang;
	const { lines, text } = (0, import_react.useMemo)(() => readCode(shown, language, diff, highlight), [
		shown,
		language,
		diff,
		highlight
	]);
	const marked = (0, import_react.useMemo)(() => readMarks(marks), [marks]);
	const root = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	const named = !!title;
	const head = named || !!files?.length;
	const beside = copy && !head;
	const scrolls = useSideFade(box, !wrap, beside ? BESIDE : 0);
	const was = (0, import_react.useRef)(shown);
	(0, import_react.useLayoutEffect)(() => {
		if (box.current && !shown.startsWith(was.current)) box.current.scrollLeft = box.current.scrollTop = 0;
		was.current = shown.trimEnd();
	}, [shown]);
	const [open, setOpen] = (0, import_react.useState)(false);
	const { glide } = useGlide(() => root.current);
	const before = (0, import_react.useRef)(file?.name);
	(0, import_react.useLayoutEffect)(() => {
		if (before.current === file?.name) return;
		before.current = file?.name;
		if (glide()) box.current?.parentElement?.animate({ flexShrink: [0, 0] }, 320);
	});
	const folds = !!maxLines && lines.length > maxLines;
	const s = SIZE[size];
	const panel = variant === "panel";
	const quiet = panel ? QUIET : "opacity-70";
	const first = typeof lineNumbers === "number" ? lineNumbers : 1;
	const numbers = lineNumbers !== false;
	const signs = diff || isPatch(language) || lines.some((line) => line.shell);
	const digits = String(first + lines.length - 1).length;
	const place = {
		"--numbers": numbers ? `calc(${digits}ch + 1.25rem)` : "0px",
		"--signs": signs ? "2ch" : "0px"
	};
	const row = ({ tokens, sign, shell }, i) => {
		const Tag = sign ? TAGS[sign] : "span";
		const mark = marked.has(first + i);
		const wash = sign === "+" ? TONE.green.wash : sign === "-" ? TONE.red.wash : mark ? TONE.blue.wash : "";
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, {
			"data-line": numbers ? first + i : void 0,
			"data-sign": shell === "command" ? "$" : sign === "-" ? "−" : sign,
			"data-marked": mark ? "" : void 0,
			className: `relative block min-h-[1lh] no-underline ${beside ? "pe-12" : "pe-4"} ${wrap ? "ps-[calc(1rem+var(--numbers)+var(--signs)+2ch)] -indent-[2ch] before:indent-0 after:indent-0" : "ps-[calc(1rem+var(--numbers)+var(--signs))]"} ${mark ? "shadow-[inset_3px_0_#0088ff] dark:shadow-[inset_3px_0_#0091ff]" : ""} ${numbers ? `before:absolute before:start-4 before:w-[calc(var(--numbers)-1.25rem)] before:text-end before:content-[attr(data-line)] ${shell === "said" ? "" : "before:opacity-70"}` : ""} ${sign || shell === "command" ? `after:absolute after:start-[calc(1rem+var(--numbers))] after:top-0 after:content-[attr(data-sign)] ${sign ? SIGN[sign] : "after:opacity-70"}` : ""} ${wash} ${shell === "said" ? quiet : ""}`,
			children: [tokens.map(({ text, kind, className: own, style }, k) => kind || own || style ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: own ?? (kind && KIND[kind]),
				style,
				children: text
			}, k, false, {
				fileName: _jsxFileName,
				lineNumber: 269,
				columnNumber: 13
			}, this) : text), "\n"]
		}, i, true, {
			fileName: _jsxFileName,
			lineNumber: 259,
			columnNumber: 7
		}, this);
	};
	const Ground = panel ? GlassPanel : "div";
	const button = copy && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
		variant: "soft",
		size: "sm",
		iconOnly: true,
		value: text,
		label: copyLabel,
		disabled: !text,
		className: "shrink-0"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 283,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ground, {
		ref: root,
		className: `not-prose flex min-w-0 flex-col overflow-clip ${placed(className)} ${className}`,
		style: {
			...place,
			...style
		},
		...rest,
		children: [
			head && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `flex shrink-0 items-center gap-3 border-b border-current/15 pe-2 ${files?.length ? "min-h-13 ps-2" : "min-h-11 ps-4"}`,
				children: [
					!!files?.length && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
						size: "sm",
						"aria-label": filesLabel,
						value: file?.name ?? null,
						onValueChange: setName,
						options: files.map((one) => ({
							value: one.name,
							label: one.name
						}))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 295,
						columnNumber: 31
					}, this),
					named && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						id: `${id}-title`,
						className: `min-w-0 flex-1 truncate font-medium ${s.head} ${files?.length ? "text-end" : ""} ${quiet}`,
						children: title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 297,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "ms-auto flex",
						children: button
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 301,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 294,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `relative flex min-h-0 has-[>pre:focus-visible]:outline-2 has-[>pre:focus-visible]:-outline-offset-2 has-[>pre:focus-visible]:outline-[#3291FF] ${folds ? "" : "rounded-b-[inherit]"} ${head ? "" : "rounded-t-[inherit]"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("pre", {
						ref: box,
						dir: "ltr",
						...scrolls ? {
							tabIndex: 0,
							role: "region",
							...named ? { "aria-labelledby": `${id}-title` } : { "aria-label": file?.name ?? label }
						} : {},
						className: `min-h-0 min-w-0 flex-1 overscroll-x-contain text-start font-mono outline-none [tab-size:2] ${NO_BARS} ${wrap ? "overflow-y-auto whitespace-pre-wrap wrap-anywhere" : "overflow-auto whitespace-pre"} ${s.text} ${s.room} ${folds ? "pb-0" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
							className: `grid font-[inherit] ${wrap ? "grid-cols-[minmax(0,1fr)]" : "w-fit min-w-full"}`,
							children: folds ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `block mask-[linear-gradient(#000_calc(100%-3lh),transparent)] mask-size-[100%_calc(100%+3lh)] mask-no-repeat transition-[mask-position] ${EASE} ${open ? "mask-position-[0_0]" : "mask-position-[0_100%]"}`,
								children: lines.slice(0, maxLines).map(row)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 315,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								id: `${id}-more`,
								inert: !open,
								className: `grid transition-[grid-template-rows] ${EASE} ${open ? "grid-rows-[minmax(0,1fr)]" : "grid-rows-[minmax(0,0fr)]"}`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "block min-h-0 overflow-clip",
									children: lines.slice(maxLines).map((line, i) => row(line, i + maxLines))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 321,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 320,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 313,
								columnNumber: 15
							}, this) : lines.map(row)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 311,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 305,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 329,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { axis: "x" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 330,
						columnNumber: 9
					}, this),
					beside && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `absolute right-3 flex ${s.button}`,
						children: button
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 332,
						columnNumber: 20
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 304,
				columnNumber: 7
			}, this),
			folds && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex shrink-0 justify-center py-2.5",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					"aria-expanded": open,
					"aria-controls": `${id}-more`,
					onClick: () => {
						setOpen(!open);
						followGlass(document.body);
						const top = root.current?.getBoundingClientRect().top ?? 0;
						if (open && top < 0) root.current?.scrollIntoView({
							block: "start",
							behavior: "instant"
						});
					},
					children: [open ? lessLabel : moreLabel(lines.length), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-down",
						className: `-me-1 opacity-60 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 349,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 336,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 335,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 287,
		columnNumber: 5
	}, this);
}
/** A word of code in a sentence, as the prose has it: a name, a key, a command. */
function GlassInlineCode({ className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 361,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
		className: `glass-code ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 362,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 360,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassInlineCode as n, GlassCodeBlock as t };
