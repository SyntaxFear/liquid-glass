import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { K as whenKept, L as createDetails, O as onProps, S as aliasReferences, U as createController, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, t as HandleScope, u as useHandle, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { t as trusted } from "./trusted-fmhufAZS.js";
import { n as idPart, r as openAttrs } from "./attrs-0kpTBztJ.js";
import { n as direct, r as live, t as applyAttrs } from "./live-DZF8lU4H.js";
import { t as changeSource } from "./input-source-DasRPhVJ.js";
import { s as toItems, t as GlassFieldList } from "./glass-field-list-DybdXOCI.js";
import { n as createAsyncOptions } from "./async-options-D4sPrNmS.js";
import { l as isApple, u as matchesShortcut } from "./platform-CvsGJywT.js";
import { c as matchRanges } from "./typeahead-Beddo79X.js";
import { I as toListItem, P as itemKey, T as listStep, b as stashContent, c as groupLabelPart, l as groupLabelledBy, n as pressKeepsFocus } from "./press-keeps-focus-CBA-sbIF.js";
import { c as noListing, d as createFilteredListbox, s as keepListing } from "./listbox-search-LKZvjlkI.js";
import { r as registerPopupElement } from "./popup-elements-DW4kuBu6.js";
import { r as deriveOpen, s as popupContentAttrs } from "./popup-DhXuE45d.js";
import { t as ListItems } from "./list-items-BOtB_vZ7.js";
import { t as flagWhileBound } from "./bound-keys-ymtEjDSv.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { n as isPromise, t as announcePending } from "./action-B_LDj0Sq.js";
import { f as position, g as unopened, m as popupState, n as contentAnchor, o as placementOptions, p as createPopup } from "./popup-payload-Ctb2aSzI.js";
import { l as triggerMenuPreset } from "./popup-presets-0_HLoJfR.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { n as itemIconPart, r as optionIcon } from "./item-icon-C6Ec0KXT.js";
import { a as FileInputTrigger, i as FileInputDropzone, n as useSending, o as createFileInputController, r as FileInput } from "./glass-file-upload-zDR2Gc2g.js";
import { G as TONE, Q as fills, Vt as useValue, g as Glyph, jt as useAnswers } from "./glass-parts-DyUxHPok.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as useFold, t as FOLD } from "./glass-alert-ZK55O8LC.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { c as usePopupContainer, i as renderPopup, s as useOwnContainer } from "./popup-2_P_2ocO.js";
import { a as usePlacedContent, i as usePlaceContent, n as hasChild, t as Placed } from "./children-Dghn9sCb.js";
import { c as GlassMenuRadioItem, m as GlassMenuTrigger, r as GlassMenuContent, s as GlassMenuRadioGroup, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { r as createInputController } from "./text-control-BBSaZtON.js";
import { n as GlassChipGroup, t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { r as cutFileName } from "./glass-file-CnOHCeKk.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
import { n as GlassAttachmentGroup, t as GlassAttachment } from "./glass-attachment-C0eYMxJD.js";
import { n as GlassInputGroupButton, o as GlassInputGroupTextarea, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { t as GlassVoiceInput } from "./glass-voice-input-DPDdi-g9.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/text/caret.js
var mirrored = [
	"direction",
	"boxSizing",
	"borderTopWidth",
	"borderRightWidth",
	"borderBottomWidth",
	"borderLeftWidth",
	"paddingTop",
	"paddingRight",
	"paddingBottom",
	"paddingLeft",
	"fontStyle",
	"fontVariant",
	"fontWeight",
	"fontStretch",
	"fontSize",
	"fontSizeAdjust",
	"lineHeight",
	"fontFamily",
	"fontFeatureSettings",
	"textAlign",
	"textTransform",
	"textIndent",
	"letterSpacing",
	"wordSpacing",
	"tabSize",
	"wordBreak",
	"overflowWrap"
];
function measureInMirror(field, offset) {
	const doc = field.ownerDocument;
	const style = getComputedStyle(field);
	const mirror = doc.createElement("div");
	const target = mirror.style;
	for (const name of mirrored) target[name] = style[name];
	const multiline = field.localName === "textarea";
	target.position = "absolute";
	target.visibility = "hidden";
	target.top = "0";
	target.left = "-9999px";
	target.overflow = "hidden";
	target.boxSizing = "content-box";
	target.borderStyle = "solid";
	target.whiteSpace = multiline ? "pre-wrap" : "pre";
	target.width = `${field.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)}px`;
	const marker = doc.createElement("span");
	marker.textContent = "​";
	const value = field.value;
	mirror.append(value.slice(0, offset), marker, value.slice(offset));
	doc.body.append(mirror);
	const result = {
		x: marker.offsetLeft,
		y: marker.offsetTop,
		height: marker.offsetHeight
	};
	mirror.remove();
	return result;
}
function nativeRect(field, offset) {
	if (typeof field.createValueRange !== "function") return null;
	try {
		const rect = field.createValueRange(offset, offset).getBoundingClientRect();
		if (rect.height === 0 && rect.width === 0 && rect.x === 0 && rect.y === 0) return null;
		return {
			x: rect.x,
			y: rect.y,
			width: 0,
			height: rect.height
		};
	} catch {
		return null;
	}
}
function createCaretRects(field) {
	let cache = null;
	return (offset) => {
		if (!field.isConnected) return null;
		const native = nativeRect(field, offset);
		if (native) return native;
		const width = field.clientWidth;
		if (!cache || cache.value !== field.value || cache.offset !== offset || cache.width !== width) cache = {
			value: field.value,
			offset,
			width,
			rect: measureInMirror(field, offset)
		};
		const box = field.getBoundingClientRect();
		return {
			x: box.left + cache.rect.x - field.scrollLeft,
			y: box.top + cache.rect.y - field.scrollTop,
			width: 0,
			height: cache.rect.height
		};
	};
}
function textDiff(before, after) {
	let start = 0;
	const shortest = Math.min(before.length, after.length);
	while (start < shortest && before[start] === after[start]) start++;
	let end = 0;
	while (end < shortest - start && before[before.length - 1 - end] === after[after.length - 1 - end]) end++;
	return {
		range: {
			start,
			end: before.length - end
		},
		inserted: after.slice(start, after.length - end)
	};
}
function insertText(field, range, text) {
	if (field.ownerDocument.activeElement !== field) field.focus({ preventScroll: true });
	field.setSelectionRange(range.start, range.end);
	let inserted = false;
	try {
		inserted = text === "" && range.start !== range.end ? field.ownerDocument.execCommand("delete", false) : field.ownerDocument.execCommand("insertText", false, text);
	} catch {}
	if (inserted) return;
	field.setRangeText(text, range.start, range.end, "end");
	field.dispatchEvent(new InputEvent("input", {
		bubbles: true,
		inputType: "insertText",
		data: text
	}));
}
function textFieldAdapter(field) {
	const listeners = /* @__PURE__ */ new Set();
	const rectAt = createCaretRects(field);
	let previous = field.value;
	let composing = false;
	let programmatic = false;
	let lastSelection = "";
	const emit = (change) => listeners.forEach((listener) => listener(change));
	const focused = () => field.ownerDocument.activeElement === field;
	function onBeforeInput() {
		if (!composing) previous = field.value;
	}
	function onInput(event) {
		if (!event.isComposing) composing = false;
		if (composing) return;
		const value = field.value;
		const { range, inserted } = textDiff(previous, value);
		previous = value;
		emit({
			type: "input",
			range,
			inserted,
			user: !programmatic && trusted(event)
		});
		noteSelection();
	}
	function noteSelection() {
		const key = `${field.selectionStart}:${field.selectionEnd}`;
		if (key === lastSelection) return;
		lastSelection = key;
		emit({ type: "selection" });
	}
	function onCompositionStart() {
		composing = true;
		previous = field.value;
		emit({ type: "compositionstart" });
	}
	function onCompositionEnd() {
		composing = false;
		const value = field.value;
		const { range, inserted } = textDiff(previous, value);
		previous = value;
		emit({ type: "compositionend" });
		if (range.start !== range.end || inserted) emit({
			type: "input",
			range,
			inserted,
			user: true
		});
	}
	const selectionEvents = [
		"selectionchange",
		"keyup",
		"pointerup",
		"focus"
	];
	const onBlur = () => {
		composing = false;
		lastSelection = "";
		emit({ type: "selection" });
	};
	function attach() {
		field.addEventListener("beforeinput", onBeforeInput);
		field.addEventListener("input", onInput);
		field.addEventListener("compositionstart", onCompositionStart);
		field.addEventListener("compositionend", onCompositionEnd);
		field.addEventListener("blur", onBlur);
		for (const type of selectionEvents) field.addEventListener(type, noteSelection);
	}
	function detach() {
		field.removeEventListener("beforeinput", onBeforeInput);
		field.removeEventListener("input", onInput);
		field.removeEventListener("compositionstart", onCompositionStart);
		field.removeEventListener("compositionend", onCompositionEnd);
		field.removeEventListener("blur", onBlur);
		for (const type of selectionEvents) field.removeEventListener(type, noteSelection);
	}
	return {
		element: field,
		textBefore(length) {
			if (!focused()) return null;
			const caret = field.selectionEnd ?? 0;
			const offset = Math.max(0, caret - length);
			return {
				text: field.value.slice(offset, caret),
				offset
			};
		},
		selection: () => focused() && field.selectionStart !== null ? {
			start: field.selectionStart,
			end: field.selectionEnd ?? field.selectionStart
		} : null,
		rectAt,
		replace(range, content) {
			const text = typeof content === "string" ? content : content.label;
			programmatic = true;
			try {
				insertText(field, range, text);
			} finally {
				programmatic = false;
			}
			previous = field.value;
		},
		subscribe(listener) {
			if (!listeners.size) attach();
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
				if (!listeners.size) detach();
			};
		},
		composing: () => composing,
		submit: () => field.form?.requestSubmit()
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu-parts.js
var noItems = [];
function contentState(state, { api }) {
	return {
		open: state.open,
		trigger: state.trigger,
		query: state.query,
		argument: state.argument,
		status: api.internal.options().status ?? state.loading,
		items: api.internal.listbox.visibleData()?.list ?? noItems
	};
}
var unreadByItems = {
	open: [],
	mounted: [],
	navigated: [],
	trigger: [],
	query: [],
	argument: [],
	hint: [],
	items: [],
	loading: [],
	editor: [],
	field: [],
	listed: [],
	hasEmpty: [],
	settled: [],
	mounts: [],
	groupLabels: [],
	payload: [],
	pending: [],
	titled: [],
	described: [],
	modal: [],
	presentation: []
};
var triggerMenuSlots = (slot) => ({
	input: slot({
		role: (state) => state.field === "input" ? "combobox" : void 0,
		roles: ["combobox"],
		focus: "native",
		keys: [
			"ArrowDown",
			"ArrowUp",
			"PageDown",
			"PageUp",
			"ctrl+n",
			"ctrl+p",
			"Enter",
			"Tab",
			"Escape",
			"Home",
			"End"
		],
		state: (state) => ({
			open: state.open,
			trigger: state.trigger
		}),
		attrs: (state) => ({
			"aria-autocomplete": "list",
			"aria-haspopup": "listbox",
			"data-trigger": state.trigger ?? void 0,
			...openAttrs(state.open)
		}),
		live: live((state, { api }) => {
			const { "aria-expanded": expanded, "aria-controls": controls, "aria-activedescendant": active } = api.internal.fieldAttrs(state, state.field);
			return {
				"aria-expanded": expanded,
				"aria-controls": controls,
				"aria-activedescendant": active
			};
		}),
		on: { keydown: (event, { api }) => api.internal.onKeyDown(event) },
		bind(el, { api }) {
			const field = el;
			api.internal.setOwnEditor(textFieldAdapter(field), field.localName === "input" ? "input" : "multiline");
			return () => api.internal.setOwnEditor(void 0);
		}
	}),
	content: slot({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			arrowPadding: "number",
			container: "value",
			anchor: "string",
			keepMounted: "boolean"
		},
		connect: registerPopupElement,
		role: (state) => state.listed ? "presentation" : "listbox",
		roles: ["presentation", "listbox"],
		keys: { none: "The editor handles them, and keeps focus while they move the highlight." },
		state: contentState,
		present: (state, { props }) => state.mounted || !!props.keepMounted,
		attrs: (state, { id, api }) => ({
			...popupContentAttrs(state, id),
			...state.listed ? {} : api.internal.listLabel(),
			"aria-busy": !state.listed && state.loading === "loading" ? "true" : void 0,
			"data-trigger": state.trigger ?? void 0
		}),
		on: pressKeepsFocus,
		bind(el, part) {
			const { api, key, store } = part;
			const { internal } = api;
			let active = true;
			queueMicrotask(() => {
				if (!active) return;
				store.set({ settled: true });
				internal.settle();
			});
			let last = {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
			const textAnchor = { getBoundingClientRect: () => last = internal.anchorRect() ?? last };
			const unbind = internal.popup.bind(el, {
				anchor: () => contentAnchor(el, internal.contentProps(key).anchor, () => textAnchor),
				position: () => placementOptions(internal.contentProps(key), { align: "start" }),
				rendered: (listener) => onProps(part, listener),
				initialFocus: () => void 0
			});
			return () => {
				active = false;
				unbind();
				store.set({ settled: false });
			};
		}
	}),
	list: slot({
		role: "listbox",
		keys: { none: "The editor handles them, and keeps focus while they move the highlight." },
		state: contentState,
		attrs: (state, { id, api }) => ({
			id: `${id}-list`,
			...api.internal.listLabel(),
			"aria-busy": state.loading === "loading" ? "true" : void 0
		}),
		bind: (_, { store }) => flagWhileBound(store, "listed")
	}),
	item: slot({
		props: {
			value: "key",
			label: "string",
			keywords: "list",
			disabled: "boolean",
			onSelect: "action",
			group: {
				kind: "string",
				from: "group.id"
			}
		},
		selects: selects({
			highlighted: ({ key }) => [key],
			listing: ({ key }) => [key],
			...unreadByItems
		}),
		role: "option",
		focus: "active-descendant",
		state: (state, { key, props }) => ({
			highlighted: state.highlighted === key,
			disabled: !!props.disabled
		}),
		attrs: (state, { id, key, props, api }) => ({
			id: `${id}-option-${idPart(key)}`,
			"aria-disabled": props.disabled ? "true" : void 0,
			"aria-selected": void 0,
			hidden: api.internal.listbox.matches(key, props) ? void 0 : "",
			"data-disabled": props.disabled ? "" : void 0
		}),
		direct: direct(["hidden"]),
		live: live((state, { key }) => ({
			"aria-selected": state.highlighted === key ? "true" : "false",
			"data-highlighted": state.highlighted === key ? "" : void 0
		})),
		on: {
			...pressKeepsFocus,
			pointermove(event, { api, key, store }) {
				if (event.pointerType === "touch" || !store.get().open) return;
				if (store.get().highlighted !== key) api.internal.listbox.highlight(key, { event });
			}
		},
		press: ({ api, key }, event) => api.internal.choose(key, event),
		bind(el, { api, key, props }) {
			return api.internal.listbox.register(key, el, () => {
				const latest = api.internal.itemProps(key) ?? props;
				return {
					value: latest.value,
					label: latest.label,
					keywords: latest.keywords,
					disabled: latest.disabled,
					group: latest.group
				};
			});
		}
	}),
	"item-icon": slot(itemIconPart({
		component: "trigger-menu",
		...optionIcon
	})),
	group: slot({
		props: { id: "id" },
		role: "group",
		attrs: (state, { id, key, api }) => ({
			"aria-labelledby": groupLabelledBy(state, id, key),
			hidden: api.internal.listbox.groupMatches(key) ? void 0 : ""
		})
	}),
	"group-label": slot(groupLabelPart()),
	separator: slot({
		role: "none",
		attrs: (state) => ({
			"aria-hidden": "true",
			hidden: state.query && !state.items ? "" : void 0
		})
	}),
	empty: slot({
		props: { stash: "boolean" },
		role: "status",
		state: (state, { api }) => ({
			loading: (api.internal.options().status ?? state.loading) === "loading",
			empty: api.internal.isEmpty(state),
			query: state.query
		}),
		attrs: (state, { api }) => ({
			"aria-live": "polite",
			"aria-atomic": "true",
			"data-empty": api.internal.isEmpty(state) ? "" : void 0,
			"data-loading": state.loading === "loading" ? "" : void 0
		}),
		bind(el, { api, store, props }) {
			if (!store.get().hasEmpty) queueMicrotask(api.internal.markEmptyPart);
			if (props.stash) return stashContent(el, () => api.internal.isEmpty(store.get()), store.subscribe);
		}
	}),
	status: slot({
		props: { text: "boolean" },
		state: (state, { api }) => ({
			open: state.open,
			status: api.internal.options().status ?? state.loading,
			loading: (api.internal.options().status ?? state.loading) === "loading",
			count: api.internal.itemCount(),
			argument: state.argument
		}),
		role: "status",
		attrs: () => ({
			"aria-live": "polite",
			"aria-atomic": "true"
		}),
		bind: (_, { api }) => api.internal.announceState()
	}),
	hint: slot({
		props: { text: "boolean" },
		present: (state) => !!state.hint,
		state: (state) => ({
			argument: state.argument,
			hint: state.hint
		}),
		attrs: () => ({ "aria-hidden": "true" }),
		bind(el, { api, props, store }) {
			const computed = getComputedStyle(el);
			if (computed.position === "static") el.style.position = "fixed";
			el.style.pointerEvents = "none";
			const write = () => {
				if (props.text && el.textContent !== store.get().hint) el.textContent = store.get().hint;
			};
			write();
			let last = {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
			const unsubscribe = store.subscribe(write);
			const side = computed.direction === "rtl" ? "left" : "right";
			const stop = position(() => ({ getBoundingClientRect: () => last = api.internal.caretRect() ?? last }), el, {
				side,
				align: "center",
				sideOffset: 2,
				collisionPadding: 0
			});
			return () => {
				unsubscribe();
				stop();
			};
		}
	})
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu-keyboard.js
function createTriggerMenuKeyboard({ store, listbox, active, inArguments, choose, accept, dismiss, caretMove }) {
	function move(event, step) {
		event.preventDefault();
		store.set({ navigated: true });
		listbox.move(step, event);
	}
	function onKeyDown(event) {
		if (!active()) return;
		const { open, highlighted } = store.get();
		const step = listStep(event, { apple: isApple() });
		const arrow = event.key === "ArrowDown" || event.key === "ArrowUp";
		if (step !== void 0) {
			if (open && !(arrow && (event.altKey || event.metaKey))) move(event, step);
			return;
		}
		switch (event.key) {
			case "Enter":
				if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
				if (!open && !inArguments()) return;
				event.preventDefault();
				if (inArguments()) return accept(event, { tab: false });
				if (highlighted !== null) choose(highlighted, event, { tab: false });
				return;
			case "Tab":
				if (event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
				if (inArguments()) {
					event.preventDefault();
					return accept(event, { tab: true });
				}
				if (open && highlighted !== null) {
					event.preventDefault();
					choose(highlighted, event, { tab: true });
				}
				return;
			case "Escape":
				if (open) return;
				event.preventDefault();
				dismiss(event);
				return;
			case "Home":
			case "End":
				caretMove(event);
				return;
		}
	}
	return { onKeyDown };
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-match.js
var defaultPattern = /[\p{L}\p{N}\p{M}_\-.]/u;
var defaultMaxLength = 50;
var fullWidth = {
	"＠": "@",
	"＃": "#",
	"／": "/",
	"＋": "+",
	"：": ":",
	"［": "["
};
var fullWidthPattern = /[＠＃／＋：［]/g;
function normalizeTriggerText(text) {
	return text.replace(fullWidthPattern, (char) => fullWidth[char]);
}
var openers = /* @__PURE__ */ new Set([
	"(",
	"[",
	"{",
	"\"",
	"'",
	"￼"
]);
var stateless = /* @__PURE__ */ new WeakMap();
function characterPattern(pattern) {
	if (!pattern.global && !pattern.sticky) return pattern;
	let copy = stateless.get(pattern);
	if (!copy) stateless.set(pattern, copy = new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "")));
	return copy;
}
function isValidQuery(query, rule) {
	if (query.length > (rule.maxLength ?? defaultMaxLength)) return false;
	if (/^\s/.test(query) || query.includes("\n")) return false;
	const pattern = characterPattern(rule.pattern ?? defaultPattern);
	const spaces = rule.spaces ?? false;
	let words = 1;
	let previous = "";
	for (const char of query) {
		if (char === " ") {
			if (!spaces || previous === " ") return false;
			words++;
		} else if (!pattern.test(char)) return false;
		previous = char;
	}
	return typeof spaces !== "number" || words - (previous === " " ? 1 : 0) <= spaces;
}
function isAtBoundary(text, index, offset, boundary) {
	const absolute = offset + index;
	if (boundary === "anywhere" || absolute === 0) return true;
	if (boundary === "start") return false;
	if (index === 0) return false;
	const before = text[index - 1];
	if (boundary === "line") return before === "\n";
	return /\s/.test(before) || openers.has(before);
}
function lookBehind(rules) {
	let longest = 0;
	for (const rule of rules) longest = Math.max(longest, (rule.maxLength ?? defaultMaxLength) + rule.char.length);
	return longest + 1;
}
function findTriggerMatch(text, offset, rules) {
	if (!rules.length) return null;
	const source = normalizeTriggerText(text);
	const caret = source.length;
	const limit = lookBehind(rules);
	for (let index = caret - 1; index >= 0 && caret - index <= limit; index--) {
		for (let rule = 0; rule < rules.length; rule++) {
			const { char: char2, boundary = "word" } = rules[rule];
			if (!char2 || !source.startsWith(char2, index)) continue;
			const query = text.slice(index + char2.length);
			if (isValidQuery(normalizeTriggerText(query), rules[rule]) && isAtBoundary(source, index, offset, boundary)) return {
				rule,
				match: {
					trigger: char2,
					start: offset + index,
					end: offset + caret,
					query
				}
			};
		}
		const char = source[index];
		if (!rules.some((rule) => rule.char.includes(char) || char === " " && !!rule.spaces || characterPattern(rule.pattern ?? defaultPattern).test(char))) break;
	}
	return null;
}
function mapDismissed(dismissed, range, inserted) {
	const delta = inserted - (range.end - range.start);
	const triggerEnd = dismissed.start + dismissed.trigger.length;
	if (range.end <= dismissed.start) return {
		...dismissed,
		start: dismissed.start + delta,
		end: dismissed.end + delta
	};
	if (range.start < triggerEnd) return null;
	if (range.start <= dismissed.end) return {
		...dismissed,
		end: Math.max(triggerEnd, dismissed.end + delta)
	};
	return dismissed;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu-levels.js
var argumentOf = (level) => level?.item?.arguments?.[level.starts.length - 1];
var triggerLevel = (found) => ({
	rule: found.rule,
	match: found.match,
	queryStart: found.match.start + found.match.trigger.length,
	starts: [],
	values: {}
});
function createTriggerLevels({ editor, rules, isWriting, apply, close }) {
	let current = null;
	let dismissed = [];
	function caret() {
		const selection = editor()?.selection();
		return selection && selection.start === selection.end ? selection.end : null;
	}
	function textFrom(start) {
		const at = caret();
		if (at === null || at < start) return null;
		const before = editor()?.textBefore(at - start);
		return before && before.offset === start ? before.text : null;
	}
	function matchAtCaret() {
		if (caret() === null) return null;
		const before = editor()?.textBefore(lookBehind(rules()));
		return before ? findTriggerMatch(before.text, before.offset, rules()) : null;
	}
	function enter(level, query, reason, open, event) {
		current = level;
		apply(level, query, reason, open, event);
	}
	function end(reason, event, { dismiss = false } = {}) {
		const level = current;
		if (dismiss && level && !level.continued) {
			const at = caret() ?? level.match.end;
			dismissed.push({
				trigger: level.match.trigger,
				start: level.match.start,
				end: Math.max(at, level.match.end)
			});
		}
		current = null;
		close(reason, event);
	}
	function reopen(reason, event) {
		const found = matchAtCaret();
		if (!found) return false;
		dismissed = dismissed.filter((entry) => entry.start !== found.match.start);
		enter(triggerLevel(found), found.match.query, reason === "shortcut" ? "input-change" : "imperative", reason, event);
		return true;
	}
	function onInput(change) {
		dismissed = dismissed.flatMap((entry) => mapDismissed(entry, change.range, change.inserted.length) ?? []);
		if (isWriting() || editor()?.composing()) return;
		if (current?.item || current?.continued) return followLevel(change.user);
		const found = matchAtCaret();
		const isDismissed = !!found && dismissed.some((entry) => entry.start === found.match.start && entry.trigger === found.match.trigger);
		const editEnd = change.range.start + change.inserted.length;
		const touched = !!found && change.range.start <= found.match.end && editEnd >= found.match.start;
		const same = !!found && current?.match.start === found.match.start && current.match.trigger === found.match.trigger;
		if (!found || isDismissed || !same && !(change.user && touched)) {
			if (current) end("input-change");
			return;
		}
		enter(triggerLevel(found), found.match.query, "input-change", "input-change");
	}
	function followLevel(user) {
		const level = current;
		const at = caret();
		if (at === null) return end("input-change");
		if (at < level.queryStart) return user ? stepBack() : end("input-change");
		const query = textFrom(level.queryStart) ?? "";
		if (query.includes("\n") || level.continued && !isValidQuery(query, rules()[level.rule])) return end("input-change");
		enter({
			...level,
			match: {
				...level.match,
				end: at
			}
		}, query, "input-change", "input-change");
	}
	function stepBack() {
		const level = current;
		if (level.continued) return end("input-change");
		if (level.starts.length > 1) {
			const starts = level.starts.slice(0, -1);
			const values = { ...level.values };
			delete values[level.item.arguments[starts.length - 1].name];
			const queryStart = starts.at(-1);
			return enter({
				...level,
				starts,
				values,
				queryStart
			}, textFrom(queryStart) ?? "", "input-change", "input-change");
		}
		current = null;
		const found = matchAtCaret();
		if (!found) return end("input-change");
		enter(triggerLevel(found), found.match.query, "input-change", "input-change");
	}
	function onSelection() {
		if (!current || isWriting()) return;
		const at = caret();
		if (at === null || at < current.queryStart) return end("caret-move");
		if (current.item || current.continued) return;
		if (matchAtCaret()?.match.start !== current.match.start) end("caret-move");
	}
	return {
		current: () => current,
		caret,
		textFrom,
		matchAtCaret,
		enter,
		end,
		reopen,
		onEditorChange(change) {
			if (change.type === "input") onInput(change);
			else if (change.type === "selection") onSelection();
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu-select.js
function itemsByKey(data, toKey) {
	const map = /* @__PURE__ */ new Map();
	const visit = (list) => {
		for (const entry of list) {
			if (typeof entry === "object" && "type" in entry) {
				if (entry.type === "group") visit(entry.items);
				continue;
			}
			const item = toListItem(entry);
			map.set(toKey(item.value), item);
		}
	};
	if (data) visit(data);
	return map;
}
function defaultInsert(item, level, rule, tokens, toKey) {
	const values = Object.values(level.values);
	const trigger = level.continued ? "" : level.match.trigger;
	if (!tokens) return `${[`${trigger}${item.label}`, ...values].join(" ")} `;
	return {
		type: rule.type ?? "mention",
		value: toKey(item.value),
		label: [item.label, ...values].join(" "),
		data: {
			trigger,
			...values.length ? { arguments: level.values } : {}
		}
	};
}
function createTriggerSelect({ levels, editor, options, items, find, highlighted, itemProps, toKey, waiting }) {
	let writing = false;
	let byKey = itemsByKey(void 0, toKey);
	let byKeyData;
	function itemFor(key) {
		const data = items();
		if (data !== byKeyData) {
			byKeyData = data;
			byKey = itemsByKey(data, toKey);
		}
		const fromData = byKey.get(key);
		if (fromData) return fromData;
		const entry = find(key);
		if (!entry) return;
		const props = itemProps(key);
		const onSelect = props && "onSelect" in props ? props.onSelect : void 0;
		return {
			value: entry.value,
			label: entry.label,
			keywords: entry.keywords,
			disabled: entry.disabled,
			onSelect
		};
	}
	function write(range, content, pending) {
		const target = editor();
		if (!target) return;
		writing = true;
		try {
			target.replace(range, content, pending ? { pending } : void 0);
		} finally {
			writing = false;
		}
	}
	function choose(key, event, { tab = false } = {}) {
		const level = levels.current();
		if (!level) return;
		if (level.item) return accept(event, { tab });
		const item = itemFor(key);
		const at = levels.caret();
		if (!item || item.disabled || at === null) return;
		if (!item.arguments?.length) return complete(item, level, at, event, { tab });
		const text = `${level.match.trigger}${item.label} `;
		write({
			start: level.match.start,
			end: at
		}, text);
		const start = level.match.start + text.length;
		levels.enter({
			...level,
			item,
			starts: [start],
			values: {},
			queryStart: start,
			match: {
				...level.match,
				end: start
			}
		}, "", "item-press", "item-press", event);
	}
	function accept(event, { tab = false } = {}) {
		const level = levels.current();
		const argument = argumentOf(level);
		const at = levels.caret();
		if (!argument || at === null) return;
		const query = (levels.textFrom(level.queryStart) ?? "").trim();
		const key = highlighted();
		const chosen = key !== null ? itemFor(key) : void 0;
		const value = chosen ? toKey(chosen.value) : argument.allowCustomValue !== false ? query : "";
		if (!value && argument.required) return;
		const values = {
			...level.values,
			...value ? { [argument.name]: value } : {}
		};
		const label = chosen ? chosen.label : query;
		const index = level.starts.length - 1;
		const rest = level.item.arguments.slice(index + 1);
		const finish = !rest.length || !tab && rest.every((next2) => !next2.required);
		const text = label ? `${label} ` : "";
		if (text) write({
			start: level.queryStart,
			end: at
		}, text);
		const next = level.queryStart + text.length;
		if (finish) return complete(level.item, {
			...level,
			values
		}, next, event, { tab });
		levels.enter({
			...level,
			values,
			starts: [...level.starts, next],
			queryStart: next,
			match: {
				...level.match,
				end: next
			}
		}, "", "item-press", "item-press", event);
	}
	function complete(item, level, at, event, { tab = false } = {}) {
		const rule = options().triggers[level.rule];
		const range = {
			start: level.match.start,
			end: at
		};
		const match = {
			...level.match,
			end: at,
			query: level.continued ? levels.textFrom(level.queryStart) ?? "" : level.match.query
		};
		let prevented = false;
		let inserted = false;
		let waited;
		const details = createDetails({
			reason: "item-press",
			event,
			trigger: level.match.trigger,
			match,
			item,
			arguments: level.values,
			insert(content) {
				inserted = true;
				write(range, content);
			},
			waitUntil: (promise) => waited = promise,
			preventDefault: () => prevented = true
		}, changeSource("item-press", event));
		Object.defineProperty(details, "defaultPrevented", { get: () => prevented || inserted || details.canceled });
		const selectDetails = details;
		const pending = [item.onSelect?.(item.value, selectDetails), options().onSelect?.(item.value, selectDetails)].find(isPromise) ?? waited;
		if (pending) waiting(pending);
		if (!selectDetails.defaultPrevented) {
			const content = rule.insert?.(item, {
				match,
				arguments: level.values
			}) ?? defaultInsert(item, level, rule, !!editor()?.tokens, toKey);
			write(range, content, typeof content === "string" ? void 0 : pending);
		}
		const after = item.after ?? "compose";
		if (after === "continue") {
			const start = levels.caret() ?? at;
			return levels.enter({
				rule: level.rule,
				match: {
					trigger: level.match.trigger,
					start,
					end: start,
					query: ""
				},
				queryStart: start,
				starts: [],
				values: {},
				continued: true
			}, "", "item-press", "item-press", event);
		}
		levels.end("item-press", event);
		if (after === "submit" && !tab) editor()?.submit?.(event);
	}
	return {
		choose,
		accept,
		write,
		isWriting: () => writing
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu-api.js
function initialTriggerMenuState(options) {
	return {
		...popupState({}),
		highlighted: null,
		navigated: false,
		query: "",
		argument: null,
		hint: "",
		items: void 0,
		loading: "idle",
		editor: options.editor,
		field: "multiline",
		listed: false,
		hasEmpty: false,
		settled: false,
		mounts: 0,
		groupLabels: [],
		listing: noListing,
		pending: 0
	};
}
function syncTriggerMenuState(options) {
	return {
		editor: options.editor,
		...options.open === void 0 ? {} : { open: options.open }
	};
}
var isLoader = (items) => typeof items === "function";
function hintFor(level, query) {
	const list = level.item?.arguments;
	if (!list) return "";
	const index = level.starts.length - 1;
	return list.slice(query ? index + 1 : index).map((argument) => argument.hint ?? `<${argument.name}>`).join(" ");
}
var sameLevel = (a, b) => !!a && a.rule === b.rule && a.item === b.item && a.starts.length === b.starts.length && a.queryStart === b.queryStart;
function triggerMenuApiBody(context) {
	const { id, store, options, element } = context;
	deriveOpen(context, ["highlighted", "navigated"], (open) => open ? void 0 : {
		highlighted: null,
		navigated: false
	});
	let ownEditor;
	let kept = false;
	let connected;
	let mountsQueued = false;
	let requested = null;
	let shown = null;
	const toKey = (value) => itemKey(value);
	const editor = () => ownEditor ?? store.get().editor;
	const rules = () => options().triggers ?? [];
	const loadingStatus = () => options().status ?? store.get().loading;
	const levelItems = () => {
		const level = levels.current();
		return level?.item ? argumentOf(level)?.items : level ? rules()[level.rule]?.items : void 0;
	};
	const isFreeText = () => {
		const level = levels.current();
		return !!level?.item && !argumentOf(level)?.items;
	};
	const listbox = createFilteredListbox({
		store,
		focus: "virtual",
		items: () => store.get().items,
		toKey,
		filter: () => {
			const level = levels.current();
			return isLoader(levelItems()) ? false : (level && rules()[level.rule]?.filter) ?? "contains";
		},
		query: () => store.get().query,
		loop: () => options().loop ?? true,
		active: () => store.get().open,
		container: () => element("list") ?? popup.element() ?? element("content"),
		scrollRoot: () => popup.element() ?? element("content"),
		onRegister() {
			if (mountsQueued) return;
			mountsQueued = true;
			queueMicrotask(() => {
				mountsQueued = false;
				store.set({ mounts: store.get().mounts + 1 });
			});
		}
	});
	keepListing(store, listbox);
	const loader = createAsyncOptions(async (query, loadContext) => {
		const items = levelItems();
		return isLoader(items) ? await items(query, loadContext) : [];
	}, { debounce: 150 });
	loader.subscribe(() => {
		const state = loader.getState();
		if (!levels.current() || state.query !== requested || state.status === "loading") return;
		store.set({
			items: state.items,
			loading: state.status
		});
		settle("input-change");
	});
	const { control, popup, contentProps } = createPopup(context, {
		preset: triggerMenuPreset,
		rules: () => ({
			trigger: () => editor()?.element,
			contains: (target) => !!editor()?.element?.contains(target),
			dismiss(reason, { event }) {
				levels.end(reason, event, { dismiss: reason === "escape-key" });
			},
			returnFocus: false,
			details: () => ({ trigger: store.get().trigger }),
			onOpenChange(open) {
				if (!open) store.set({
					highlighted: null,
					navigated: false
				});
			}
		})
	}).internal;
	context.onDestroy(() => loader.cancel());
	let moved = false;
	function show(reason, event, by = "keyboard") {
		if (!store.get().open) moved = control.attempt({
			reason,
			event,
			by
		}).opened;
	}
	function hide(reason, event) {
		moved = control.hide({
			reason,
			event
		});
	}
	function moving(write) {
		moved = false;
		write();
		return moved;
	}
	function setQuery(query, reason, event) {
		if (store.get().query === query) return;
		store.set({ query });
		const level = levels.current();
		if (level) options().onQueryChange?.(query, createDetails({
			reason,
			event,
			trigger: level.match.trigger,
			argument: argumentOf(level)?.name
		}, changeSource(reason, event)));
	}
	function loadLevel(query, levelChanged) {
		const items = levelItems();
		if (!isLoader(items)) {
			loader.cancel();
			requested = null;
			return store.set({
				items: isFreeText() ? [] : items,
				loading: "idle"
			});
		}
		if (levelChanged) {
			loader.cancel();
			store.set({ items: [] });
		}
		requested = query;
		store.set({ loading: "loading" });
		loader.setQuery(query);
	}
	const levels = createTriggerLevels({
		editor,
		rules,
		isWriting: () => select.isWriting(),
		apply(level, query, reason, open, event) {
			const levelChanged = !sameLevel(shown, level);
			shown = level;
			store.set({
				trigger: level.match.trigger,
				argument: argumentOf(level)?.name ?? null,
				hint: hintFor(level, query),
				navigated: false
			});
			setQuery(query, reason, event);
			if (levelChanged || isLoader(levelItems())) loadLevel(query, levelChanged);
			settle(open, event);
		},
		close(reason, event) {
			shown = null;
			requested = null;
			loader.cancel();
			hide(reason, event);
			store.set({
				trigger: null,
				argument: null,
				hint: "",
				navigated: false,
				loading: "idle",
				query: ""
			});
			announceState();
		}
	});
	const select = createTriggerSelect({
		levels,
		editor,
		options,
		items: () => store.get().items,
		find: (key) => listbox.find(key),
		highlighted: () => store.get().open ? store.get().highlighted : null,
		itemProps: (key) => context.props("item", key),
		toKey,
		waiting(promise) {
			store.set({ pending: store.get().pending + 1 });
			const settled = () => store.set({ pending: store.get().pending - 1 });
			promise.then(settled, settled);
		}
	});
	announcePending(context, () => store.get().pending > 0);
	function hasEntries() {
		const state = store.get();
		if (!state.items && !listbox.entries().length && !state.settled) return true;
		return listbox.entries().length > 0;
	}
	function settle(reason, event) {
		if (!!levels.current() && !isFreeText() && (hasEntries() || loadingStatus() === "loading" || store.get().hasEmpty)) show(reason, event);
		else hide(reason, event);
		settleHighlight();
		announceState();
	}
	function settleHighlight() {
		const list = listbox.entries();
		const current = store.get().highlighted;
		const present = current !== null && list.some((entry) => entry.key === current);
		if ((options().autoHighlight ?? true) && list.length) {
			if (present && store.get().navigated) return;
			const first = list.find((entry) => !listbox.disabled(entry)) ?? list[0];
			if (first.key !== current) listbox.highlight(first.key);
			return;
		}
		if (current !== null && !present) listbox.highlight(null);
	}
	function statusMessage() {
		const state = store.get();
		if (!state.open && !levels.current()) return "";
		if (loadingStatus() === "loading") return "Loading";
		if (!state.open) return state.argument ? `${state.argument}. ${state.hint}`.trim() : "";
		const count = listbox.entries().length;
		if (!count) return "No matches";
		const next = levels.current()?.item ? ", Tab for the next" : "";
		return `${count} ${count === 1 ? "suggestion" : "suggestions"}. Up and Down to choose, Enter to insert${next}`;
	}
	let statusTimer;
	context.onDestroy(() => clearTimeout(statusTimer));
	function announceState() {
		const message = statusMessage();
		const region = element("status");
		if (!region) return announce(message);
		if (!(elements(context, "status")[0]?.props ?? context.props("status"))?.text) return;
		clearTimeout(statusTimer);
		statusTimer = setTimeout(() => {
			region.textContent = message && region.textContent === message ? `${message}\xA0` : message;
		}, 350);
	}
	const keyboard = createTriggerMenuKeyboard({
		store,
		listbox,
		active: () => !!levels.current(),
		inArguments: () => !!levels.current()?.item,
		choose: select.choose,
		accept: select.accept,
		dismiss: (event) => levels.end("escape-key", event, { dismiss: true }),
		caretMove: (event) => levels.end("caret-move", event)
	});
	function onKeyDown(event) {
		if (event.defaultPrevented || isComposing(event)) return;
		const shortcut = options().shortcut ?? "ctrl+space";
		if (shortcut && matchesShortcut(event, shortcut)) {
			if (levels.reopen("shortcut", event)) event.preventDefault();
			return;
		}
		keyboard.onKeyDown(event);
	}
	function disconnect() {
		connected?.cleanup();
		connected = void 0;
	}
	function connect(next, { ownKeys = false } = {}) {
		if (connected?.editor === next) return;
		disconnect();
		if (!next) return;
		const cleanups = [next.subscribe(levels.onEditorChange)];
		if (!ownKeys && typeof document !== "undefined") {
			const onKey = (event) => {
				const target = event.target;
				if (target && next.element?.contains(target)) onKeyDown(event);
			};
			document.addEventListener("keydown", onKey, true);
			cleanups.push(() => document.removeEventListener("keydown", onKey, true));
			const writeAttrs = () => next.element && applyAttrs(next.element, aliasReferences(context, fieldAttrs(store.get(), "multiline")), "trigger-menu");
			writeAttrs();
			cleanups.push(store.subscribe(writeAttrs), next.subscribe(writeAttrs));
		}
		connected = {
			editor: next,
			cleanup: () => cleanups.forEach((cleanup) => cleanup())
		};
	}
	const follow = () => {
		if (kept) connect(editor(), { ownKeys: !!ownEditor });
	};
	whenKept(() => {
		kept = true;
		follow();
		return () => {
			kept = false;
			disconnect();
		};
	});
	let lastEditor = store.get().editor;
	store.subscribe(() => {
		const { editor: option } = store.get();
		if (option === lastEditor) return;
		lastEditor = option;
		follow();
	});
	let lastMounts = store.get().mounts;
	let lastItems = store.get().items;
	store.subscribe(() => {
		const { mounts, items } = store.get();
		if (mounts === lastMounts && items === lastItems) return;
		lastMounts = mounts;
		lastItems = items;
		settleHighlight();
	});
	function activeDescendant(state) {
		const { highlighted } = state;
		if (!state.open || !state.navigated || highlighted === null) return;
		if (!listbox.element(highlighted)?.isConnected) return;
		return `${id}-option-${idPart(highlighted)}`;
	}
	function fieldAttrs(state, field) {
		return {
			"aria-expanded": field === "input" ? String(state.open) : void 0,
			"aria-autocomplete": "list",
			"aria-haspopup": "listbox",
			"aria-controls": state.open ? `${id}-${state.listed ? "list" : "content"}` : void 0,
			"aria-activedescendant": activeDescendant(state)
		};
	}
	return {
		id,
		isOpen: () => store.get().open,
		setOpen(open, { reason = "imperative", event } = {}) {
			if (!open) return moving(() => levels.end(reason, event));
			return moving(() => levels.current() ? show(reason, event, "imperative") : levels.reopen(reason, event));
		},
		open({ trigger, reason = "imperative", event, signal } = {}) {
			const target = editor();
			const char = trigger ?? rules()[0]?.char;
			if (signal?.aborted || !target || !char) return unopened(reason, event);
			if (levels.caret() === null) target.element?.focus();
			if (levels.matchAtCaret()?.match.trigger !== char) {
				const at = levels.caret();
				if (at === null) return unopened(reason, event);
				select.write({
					start: at,
					end: at
				}, char);
			}
			if (!levels.reopen(reason, event)) return unopened(reason, event);
			return control.result(signal);
		},
		close: ({ reason = "imperative", event } = {}) => moving(() => levels.end(reason, event)),
		getQuery: () => store.get().query,
		getMatch() {
			const level = levels.current();
			return level ? {
				...level.match,
				end: levels.caret() ?? level.match.end,
				query: store.get().query
			} : null;
		},
		insert(content) {
			const at = levels.caret();
			if (at === null) return;
			const level = levels.current();
			select.write({
				start: level ? level.match.start : at,
				end: at
			}, content);
			if (level) levels.end("item-press");
		},
		focus: () => editor()?.element?.focus(),
		internal: {
			options,
			listbox,
			popup,
			choose: select.choose,
			onKeyDown,
			fieldAttrs,
			itemCount: () => listbox.entries().length,
			announceState,
			settle: () => settle("input-change"),
			listLabel() {
				const el = editor()?.element;
				if (!el) return {};
				const labelledBy = el.getAttribute("aria-labelledby");
				if (labelledBy) return { "aria-labelledby": labelledBy };
				const labels = Array.from(el.labels ?? []);
				if (labels.length) return { "aria-labelledby": labels.map((label2, index) => label2.id ||= `${id}-label-${index}`).join(" ") };
				const label = el.getAttribute("aria-label");
				return label ? { "aria-label": label } : {};
			},
			anchorRect() {
				const level = levels.current();
				if (!level) return null;
				return editor()?.rectAt(level.item || level.continued ? level.queryStart : level.match.start) ?? null;
			},
			caretRect() {
				const at = levels.caret();
				return at === null ? null : editor()?.rectAt(at) ?? null;
			},
			setOwnEditor(next, field = "multiline") {
				ownEditor = next;
				store.set({ field });
				follow();
			},
			keyOf: toKey,
			markEmptyPart: () => store.set({ hasEmpty: true }),
			isEmpty: (state) => (options().status ?? state.loading) !== "loading" && (!!state.items || state.settled) && !listbox.entries().length,
			itemProps: (key) => context.props("item", key),
			contentProps: (key) => contentProps(key)
		}
	};
}
var triggerMenuApi = triggerMenuApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/trigger-menu/trigger-menu.js
function createTriggerMenuController() {
	return createController();
}
var triggerMenu = /* @__PURE__ */ definePrimitive({
	name: "trigger-menu",
	options: {
		container: "value",
		triggers: "value",
		editor: "value",
		open: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onQueryChange: "callback",
		onSelect: "action",
		pendingAnnouncement: "string",
		status: "string",
		autoHighlight: "boolean",
		loop: "boolean",
		shortcut: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: initialTriggerMenuState,
	live: ["highlighted", "navigated"],
	controlled: ["open"],
	sync: syncTriggerMenuState,
	api: triggerMenuApi,
	slots: (slot) => triggerMenuSlots(slot),
	agent: { actions: ["setOpen", "insert"] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/editor-context.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var EditorContext = import_react.createContext(void 0);
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/trigger-menu.js
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(triggerMenu, {
	input: "textarea",
	item: "div",
	"item-icon": "span",
	group: "div",
	"group-label": "div",
	separator: "div"
});
var ContainerContext = import_react.createContext(void 0);
function useTriggerMenu() {
	return useHandle(triggerMenu);
}
function TriggerMenu({ children, container, editor, ...options }) {
	const inherited = import_react.useContext(EditorContext);
	const menu = usePrimitive(triggerMenu, {
		...options,
		editor: editor ?? inherited
	});
	useControllerEntry(options.controller, menu);
	const found = hasChild(children, TriggerMenuContent);
	const [placed, place] = usePlacedContent(!found);
	const own = placed || found;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandleScope, {
		handle: menu,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ContainerContext.Provider, {
			value: container,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placed, {
				value: place,
				children
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Placed, {
				value: null,
				children: !own && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriggerMenuContent, {})
			})]
		})
	});
}
var TriggerMenuInput = parts.Input;
function TriggerMenuContent({ side, align, sideOffset, alignOffset, collisionPadding, arrowPadding, anchor, keepMounted, container, children, ...props }) {
	usePlaceContent();
	const target = usePopupContainer(useOwnContainer(container, ContainerContext));
	const content = {
		side,
		align,
		sideOffset,
		alignOffset,
		collisionPadding,
		arrowPadding,
		anchor,
		keepMounted
	};
	const body = children ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriggerMenuList, {});
	const element = usePart(triggerMenu, "content", content, {
		...props,
		children: body
	});
	return element && renderPopup(element, target);
}
function TriggerMenuList({ children = listItems, ...props }) {
	return usePart(triggerMenu, "list", {}, {
		...props,
		children
	});
}
var listItems = (state) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriggerMenuItems, { items: state.items });
var TriggerMenuItem = parts.Item;
parts.ItemIcon;
var TriggerMenuGroup = parts.Group;
var TriggerMenuGroupLabel = parts.GroupLabel;
var TriggerMenuSeparator = parts.Separator;
function TriggerMenuStatus(props) {
	return usePart(triggerMenu, "status", { text: props.children === void 0 }, props);
}
function TriggerMenuItems({ items }) {
	const menu = useTriggerMenu();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListItems, {
		items,
		parts: listParts,
		keyOf: menu.api.internal.keyOf
	});
}
var listParts = {
	Item: TriggerMenuItem,
	Group: TriggerMenuGroup,
	GroupLabel: TriggerMenuGroupLabel,
	Separator: TriggerMenuSeparator
};
//#endregion
//#region src/components/liquid-glass/glass-prompt-input.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-prompt-input.tsx";
var LABELS = {
	message: "Message",
	attach: "Attach files",
	send: "Send",
	stop: "Stop",
	drop: "Let go to add",
	uploading: "Uploading",
	failed: "Not uploaded",
	retry: "Retry",
	remove: "Remove",
	rejected: (file, reason) => `${cutFileName(file.name)} ${reason === "file-too-large" ? "is too large." : reason === "too-many-files" ? "is one file too many." : "is not a kind of file that goes here."}`,
	loading: "Loading",
	loadingFailed: "Could not load",
	suggestions: (count) => `${count} ${count === 1 ? "suggestion" : "suggestions"}. Up and Down to choose, Enter to insert`,
	voice: {}
};
/** What is typed after an @ now, while the rows are still the answer to the letters before; null once they are not. */
var Typed = (0, import_react.createContext)(null);
/** (One that was fetched for other letters and does not match these is out: see `early`.) */
function Item(props) {
	const typed = (0, import_react.useContext)(Typed);
	const out = typed !== null && ![props.label, ...props.keywords ?? []].some((text) => text && matchRanges(text, typed, "contains").length);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TriggerMenuItem, {
		...props,
		"data-prompt-row": "",
		"data-out": out ? "" : void 0,
		className: `${props.className} data-out:hidden!`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 196,
		columnNumber: 10
	}, this);
}
/** What a screen reader hears of the list, once the typing pauses. (In its own words, UI SDK's part says it in English.) */
function Heard({ text }) {
	const [said, setSaid] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => setSaid(text), text ? 350 : 0);
		return () => clearTimeout(timer);
	}, [text]);
	return said;
}
/** UI SDK's list at the caret, in the clothes of a field's. (With nothing that matches it shuts, and Enter sends.) */
var PARTS = {
	Content: TriggerMenuContent,
	List: TriggerMenuList,
	Item,
	Group: TriggerMenuGroup,
	GroupLabel: TriggerMenuGroupLabel,
	Empty: () => null
};
/** A round control in the row: 40 px, 6 px in from the edge of the glass, so its end and the corner (26) run round one centre. */
var ROUND = "size-10 px-0!";
/** A quiet one is GlassSoftButton's `bare`: no ground, and its words come forward under the pointer. */
var BARE = "bg-transparent! opacity-70 transition-[background-color,color,scale,opacity]! hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100";
/** One that is on is PICKED, as a Toggle is, over the soft fill the group's button brings. */
var ON = "bg-[#1e6ef4]! text-white transition-[background-color,color,scale,opacity,filter]! hover:brightness-95 dark:hover:brightness-110";
/** The draft under a name; an empty one is none. */
var draftOf = (key) => {
	try {
		return localStorage.getItem(key) ?? "";
	} catch {
		return "";
	}
};
var keepDraft = (key, text) => {
	try {
		if (text) localStorage.setItem(key, text);
		else localStorage.removeItem(key);
	} catch {}
};
/** Who of those that were chosen is in the text, in its order. (Ana is not in "@Anabel", nor in the "@Ana Maria" that was chosen too: the longest name first.) */
var mentionedIn = (text, met) => {
	const names = [...met.keys()].sort((a, b) => b.length - a.length);
	const found = /* @__PURE__ */ new Set();
	for (let at = text.indexOf("@"); at >= 0; at = text.indexOf("@", at + 1)) {
		const name = names.find((one) => text.startsWith(one, at + 1) && !/^[\p{L}\p{N}]/u.test(text.slice(at + 1 + one.length)));
		if (name !== void 0) found.add(met.get(name));
	}
	return [...found];
};
var hears = () => "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
var isTouch = () => matchMedia("(pointer: coarse)").matches;
function GlassPromptInput({ onSend, running: given, onStop, children, value: yours, defaultValue, onValueChange, controller, accept, maxFiles, maxSize, upload, commands, mentions, voice = false, suggestions, storageKey, rows = 1, maxRows = 8, side = "top", disabled = false, surface, labels: own, className = "", boxClassName = "", onKeyDown, ref, ...rest }) {
	const labels = {
		...LABELS,
		...own
	};
	const [ownField] = (0, import_react.useState)(createInputController);
	const field = controller ?? ownField;
	const [menu] = (0, import_react.useState)(createTriggerMenuController);
	const [picker] = (0, import_react.useState)(createFileInputController);
	/** What went wrong, in the box: a file that was left out, a list that did not come. */
	const [note, setNote] = (0, import_react.useState)("");
	/** What stood there before one spoke, what of the words had been heard by then, and all of them. */
	const spoken = (0, import_react.useRef)({
		before: "",
		heard: "",
		all: "",
		writes: false,
		over: false
	});
	const value = yours === null ? "" : yours;
	const [filled, setFilled] = (0, import_react.useState)((value ?? defaultValue ?? "").trim() !== "");
	const key = (0, import_react.useRef)(storageKey);
	const area = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => area.current, []);
	(0, import_react.useEffect)(() => {
		if (!!field.getValue()?.trim() !== filled) setFilled(!filled);
	});
	/** What is written now is the parent's own text: it is not told of it. */
	const puts = (0, import_react.useRef)(false);
	const tell = useAnswers(value, () => field.getValue(), (waits) => {
		if (value === void 0) return;
		const el = waits && document.activeElement === area.current ? area.current : null;
		const caret = el ? Math.max(0, el.selectionStart - Math.max(0, el.value.length - value.length)) : 0;
		puts.current = true;
		field.setValue(value);
		puts.current = false;
		el?.setSelectionRange(caret, caret);
	});
	const onText = (text) => {
		setFilled(text.trim() !== "");
		setNote("");
		if (key.current) keepDraft(key.current, text);
		if (!spoken.current.writes) Object.assign(spoken.current, {
			before: text,
			heard: spoken.current.all
		});
		if (puts.current) return;
		tell(text);
		onValueChange?.(text);
	};
	const [files, setFiles] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [hearing, setHearing] = (0, import_react.useState)(null);
	/** Every sending is a turn: one that settles after another has begun, or in another conversation, frees nothing. */
	const turn = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const first = key.current === storageKey;
		key.current = storageKey;
		if (!first) {
			turn.current++;
			setBusy(false);
			setFiles([]);
			setHearing(null);
		}
		if (!storageKey) return;
		const kept = draftOf(storageKey);
		if (kept !== field.getValue() && (kept || !first)) field.setValue(kept);
	}, [storageKey, field]);
	const results = (0, import_react.useRef)(/* @__PURE__ */ new WeakMap());
	const { jobOf, retry } = useSending(files, upload && ((file, how) => results.current.has(file) ? Promise.resolve(results.current.get(file)) : upload(file, how)), (result, file) => results.current.set(file, result), () => {});
	const waits = files.some((file) => (jobOf(file)?.state ?? "sent") !== "sent");
	const met = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [typed, setTyped] = (0, import_react.useState)(null);
	const failed = (0, import_react.useRef)(labels.loadingFailed);
	failed.current = labels.loadingFailed;
	const lists = !!commands || !!mentions;
	const triggers = (0, import_react.useMemo)(() => {
		const data = (options) => toItems(options);
		return [...commands ? [{
			char: "/",
			boundary: "start",
			items: data(commands.map((command) => ({
				...command,
				onSelect: void 0
			}))),
			insert: ({ value: name }) => `${commands.find((command) => command.value === name)?.text ?? `/${name}`} `
		}] : [], ...mentions ? [{
			char: "@",
			items: typeof mentions === "function" ? async (query, { signal }) => {
				try {
					return data(await mentions(query, signal));
				} catch {
					if (!signal.aborted) setNote(failed.current);
					return [];
				} finally {
					setTyped((now) => now === query ? null : now);
				}
			} : data(mentions),
			insert: ({ value: who, label = who }) => {
				met.current.set(label, who);
				return `@${label} `;
			}
		}] : []];
	}, [commands, mentions]);
	const alive = (0, import_react.useRef)(true);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => void (alive.current = false);
	}, []);
	const running = given ?? busy;
	const can = !disabled && !running && !waits && !hearing && (filled || files.length > 0);
	const send = () => {
		const text = field.getValue();
		if (!can || !text.trim() && !files.length) return;
		const prompt = {
			text: text.trim(),
			files: files.map((file) => ({
				file,
				result: results.current.get(file)
			})),
			mentions: mentionedIn(text, met.current)
		};
		const mine = ++turn.current;
		const name = key.current;
		const back = () => {
			if (!alive.current) return;
			if (key.current !== name) return void (name && !draftOf(name) && keepDraft(name, text));
			if (turn.current === mine) setBusy(false);
			if (!field.getValue()) field.setValue(text);
			setFiles((now) => now.length ? now : files);
		};
		field.clear();
		spoken.current.over = true;
		setFiles([]);
		setNote("");
		if (!isTouch()) field.focus();
		try {
			const work = onSend?.(prompt);
			if (!work || typeof work.then !== "function") return;
			setBusy(true);
			Promise.resolve(work).then(() => alive.current && turn.current === mine && setBusy(false), back);
		} catch (error) {
			back();
			throw error;
		}
	};
	const onKey = (event) => {
		onKeyDown?.(event);
		if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey || event.altKey || isComposing(event) || menu.isOpen()) return;
		if (isTouch() && !event.metaKey && !event.ctrlKey) return;
		event.preventDefault();
		if (!event.repeat) send();
	};
	/** An Enter that comes before the answer to the last letters: it is not to take what stood there for the ones before. */
	const early = (event) => {
		if (event.key !== "Enter" && event.key !== "Tab" || typed === null || !menu.isOpen()) return;
		const row = document.querySelector("[data-prompt-row][data-highlighted]");
		if (row && !row.hasAttribute("data-out")) return;
		event.preventDefault();
		event.stopPropagation();
	};
	/** All that is heard comes after what stood there before. */
	const say = (all) => {
		const s = spoken.current;
		if (s.over) return;
		const words = (all.startsWith(s.heard) ? all.slice(s.heard.length) : all).trim();
		Object.assign(s, {
			all,
			writes: true
		});
		field.setValue(words ? [s.before.trimEnd(), words].filter(Boolean).join(" ") : s.before);
		s.writes = false;
	};
	const beginToSpeak = () => Object.assign(spoken.current, {
		before: field.getValue(),
		heard: "",
		all: "",
		over: false
	});
	const read = async (recording) => {
		const here = () => alive.current && key.current === storageKey;
		if (!here()) return;
		if (typeof voice !== "function") return recording.text ? say(recording.text) : void 0;
		setHearing("reading");
		try {
			const words = await voice(recording);
			if (!here()) return;
			beginToSpeak();
			say(words);
		} catch {} finally {
			if (here()) setHearing(null);
		}
	};
	const [mic, setMic] = (0, import_react.useState)(typeof voice === "function");
	(0, import_react.useEffect)(() => setMic(typeof voice === "function" || voice && hears()), [voice]);
	const text = {
		"aria-label": rest["aria-labelledby"] ? void 0 : rest.placeholder ?? labels.message,
		enterKeyHint: "send",
		...rest,
		ref: area,
		controller: field,
		rows,
		maxRows,
		disabled,
		onValueChange: onText,
		onKeyDown: onKey,
		defaultValue: value ?? defaultValue
	};
	const row = "transition-opacity duration-150 group-data-[drops]/prompt:opacity-0";
	const stops = running && !!onStop;
	const tools = (0, import_react.useRef)(null);
	useSideFade(tools);
	const box = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
		size: "lg",
		surface,
		disabled,
		className: `w-full! ${/(^|\s)!?rounded-/.test(boxClassName) ? "" : "rounded-[26px]"} ${boxClassName}`,
		children: [
			files.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `w-full min-w-0 shrink-0 px-[9px] pt-3 ${row}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachmentGroup, {
					layout: "strip",
					size: "sm",
					"aria-label": labels.attach,
					children: files.map((file, i) => {
						const job = jobOf(file);
						return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAttachment, {
							file,
							status: job?.state === "failed" ? "failed" : job && job.state !== "sent" ? "uploading" : void 0,
							progress: job?.share ?? void 0,
							onRemove: disabled ? void 0 : () => picker.removeFile(file),
							onRetry: () => retry(file),
							uploadingLabel: labels.uploading,
							errorLabel: job?.message ?? labels.failed,
							retryLabel: labels.retry,
							removeLabel: labels.remove
						}, `${file.name} ${file.lastModified} ${file.size} ${files.indexOf(file) === i ? "" : i}`, false, {
							fileName: _jsxFileName,
							lineNumber: 512,
							columnNumber: 17
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 508,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 507,
				columnNumber: 9
			}, this),
			lists ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TriggerMenuInput, { render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupTextarea, { ...text }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 529,
				columnNumber: 42
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 529,
				columnNumber: 16
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupTextarea, { ...text }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 529,
				columnNumber: 86
			}, this),
			note && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				role: "alert",
				className: `w-full px-[15px] pb-1.5 text-[13px] leading-5 wrap-anywhere ${TONE.red.text}`,
				children: note
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 531,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "h-[calc(2.5rem+3px)] w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 536,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `absolute inset-x-0 bottom-0 flex items-center gap-1 p-1.5 ${row}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: tools,
						inert: hearing === "on",
						className: `min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] transition-opacity duration-150 ${hearing === "on" ? "opacity-0" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex w-min min-w-full items-center gap-1",
							children: [accept !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputTrigger, { render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, {
								"aria-label": labels.attach,
								className: `${ROUND} ${BARE}`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 546,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 545,
								columnNumber: 19
							}, this) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 543,
								columnNumber: 15
							}, this), children]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 541,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 539,
						columnNumber: 9
					}, this),
					mic && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid size-10 shrink-0 place-items-center",
						children: hearing === "reading" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, { size: "md" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 557,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassVoiceInput, {
							variant: "soft",
							transcribe: typeof voice !== "function",
							sendIcon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: "check",
								strokeWidth: 2.6
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 564,
								columnNumber: 27
							}, this),
							disabled: disabled || running,
							labels: {
								record: "Dictate",
								send: "Done",
								...labels.voice
							},
							onOpenChange: (open) => {
								if (open) beginToSpeak();
								setHearing((now) => open ? "on" : now === "on" ? null : now);
							},
							onTranscript: say,
							onCancel: () => field.setValue(spoken.current.before),
							onSend: read,
							className: `absolute! end-[calc(4.375rem-20px)] bottom-[calc(1.625rem-20px)] w-[calc(100%-4.75rem+20px)] group-has-[textarea:disabled]/glass:opacity-100!`
						}, storageKey, false, {
							fileName: _jsxFileName,
							lineNumber: 559,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 555,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						size: "lg",
						variant: stops ? "quiet" : "solid",
						iconOnly: true,
						"aria-label": stops ? labels.stop : labels.send,
						disabled,
						"aria-disabled": !can && !stops || void 0,
						"aria-busy": running && !stops || void 0,
						onClick: (event) => stops ? event.detail < 2 && onStop?.() : send(),
						className: `group-has-[textarea:disabled]/glass:opacity-100! aria-busy:opacity-100! ${stops ? "" : "bg-[#1e6ef4]!"}`,
						children: stops ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: "block size-3 rounded-[3px] bg-current"
						}, "stop", false, {
							fileName: _jsxFileName,
							lineNumber: 594,
							columnNumber: 13
						}, this) : running ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
							size: "md",
							label: ""
						}, "busy", false, {
							fileName: _jsxFileName,
							lineNumber: 596,
							columnNumber: 13
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "arrow-up",
							className: "size-5!",
							strokeWidth: 2.2
						}, "send", false, {
							fileName: _jsxFileName,
							lineNumber: 598,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 580,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 537,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-1.5 flex items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-[#0088ff]/60 bg-[#0088ff]/8 font-medium opacity-0 transition-opacity duration-150 group-data-[drops]/prompt:opacity-100 ${TONE.blue.text}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 603,
					columnNumber: 9
				}, this), labels.drop]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 602,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 505,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInput, {
		controller: picker,
		value: files,
		onValueChange: (next) => {
			setFiles(next);
			setNote("");
		},
		onReject: ([first]) => setNote(labels.rejected(first.file, first.reasons[0])),
		multiple: true,
		accept: accept === "*" ? void 0 : accept,
		maxFiles,
		maxSize,
		disabled: disabled || accept === void 0,
		className: `${fills(className)} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputDropzone, {
			className: "contents",
			children: ({ dragAccept }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-drops": dragAccept ? "" : void 0,
				onKeyDownCapture: early,
				className: "group/prompt @container/prompt flex flex-col",
				children: [suggestions && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Starters, {
					shown: !filled && !files.length && !running && !disabled,
					suggestions,
					onSelect: (words) => (field.setValue(words), field.focus())
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 628,
					columnNumber: 29
				}, this), lists ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TriggerMenu, {
					controller: menu,
					triggers,
					onQueryChange: (query, { trigger }) => typeof mentions === "function" && setTyped(trigger === "@" ? query : null),
					onSelect: (name, { trigger, insert }) => {
						const command = trigger === "/" ? commands?.find((one) => one.value === name) : void 0;
						if (!command?.onSelect) return;
						insert("");
						command.onSelect();
					},
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typed.Provider, {
						value: typed,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldList, {
							parts: PARTS,
							side,
							surface,
							loadingLabel: labels.loading,
							children: box
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 642,
							columnNumber: 19
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TriggerMenuStatus, {
							className: "sr-only",
							children: ({ open, loading, count }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heard, { text: !open ? "" : loading || typed !== null ? labels.loading : count ? labels.suggestions(count) : "" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 647,
								columnNumber: 52
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 646,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 641,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 630,
					columnNumber: 15
				}, this) : box]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 627,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 625,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 610,
		columnNumber: 5
	}, this);
}
/** The suggestions over the box: they fold away as soon as something is written, and are back when it is empty. */
function Starters({ shown, ...rest }) {
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, shown);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: FOLD,
		"data-folded": folded ? "" : void 0,
		inert: folded,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: inner,
			className: "-m-1 min-h-0 overflow-clip p-1 pb-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPromptSuggestions, { ...rest }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 669,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 668,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 667,
		columnNumber: 5
	}, this);
}
/** What one might ask, as chips. GlassPromptInput has them over it (`suggestions`); alone they stand in the middle of an empty page. */
function GlassPromptSuggestions({ suggestions, onSelect, size = "lg", className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChipGroup, {
		size,
		className,
		...rest,
		children: suggestions.map((one) => {
			const { label, text = label, icon } = typeof one === "string" ? { label: one } : one;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
				icon,
				onClick: () => onSelect(text),
				children: label
			}, label, false, {
				fileName: _jsxFileName,
				lineNumber: 692,
				columnNumber: 11
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 688,
		columnNumber: 5
	}, this);
}
/** A tool in the row under the text: one that is on or off (search, think), or a press of your own (`onClick`). */
function GlassPromptTool({ children, icon, pressed, defaultPressed, onPressedChange, className = "", onClick, ...rest }) {
	const [on, setOn] = useValue(pressed, defaultPressed ?? false, onPressedChange);
	const turns = pressed !== void 0 || defaultPressed !== void 0 || !!onPressedChange;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, {
		"aria-pressed": turns ? on : void 0,
		onClick: (event) => {
			onClick?.(event);
			if (turns && !event.defaultPrevented) setOn(!on);
		},
		className: `text-sm! @max-[30rem]/prompt:size-10 @max-[30rem]/prompt:px-0 px-3.5 ${turns && on ? ON : BARE} ${className}`,
		...rest,
		children: [icon, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "@max-[30rem]/prompt:sr-only",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 729,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 719,
		columnNumber: 5
	}, this);
}
/** (The button lies in the box's glass: the menu grows out of its middle, from nothing.) */
function Anchor() {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
		popup,
		bare: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 759,
		columnNumber: 19
	}, this);
}
/** Which model answers: its name at the end of the row, and a menu of the others. */
function GlassPromptModel({ models, value, defaultValue, onValueChange, label = "Model", disabled, className = "" }) {
	const [chosen, setChosen] = useValue(value, defaultValue, (next) => next !== void 0 && onValueChange?.(next));
	const model = models.find((one) => one.value === chosen) ?? (value === void 0 ? models[0] : void 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, {
			"aria-label": `${label}: ${model?.label ?? ""}`,
			disabled,
			className: `text-sm! w-20 max-w-max min-w-0 shrink! grow ps-3.5 pe-3 ${/(^|\s)m[sxe]?-/.test(className) ? "" : "ms-auto"} ${BARE} ${className}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "min-w-0 truncate",
					children: model?.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 772,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
					name: "chevron-down",
					className: "size-4!"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 773,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 774,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 771,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 769,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
		side: "top",
		align: "end",
		"aria-label": label,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
			value: model?.value,
			onValueChange: (next) => setChosen(next),
			children: models.map((one) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
				closeOnSelect: true,
				value: one.value,
				disabled: one.disabled,
				className: `data-[disabled]:opacity-40 ${one.description ? "h-13!" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block truncate leading-5",
						children: one.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 782,
						columnNumber: 17
					}, this), one.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block truncate text-[13px] leading-[18px] font-normal opacity-60",
						children: one.description
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 783,
						columnNumber: 37
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 781,
					columnNumber: 15
				}, this)
			}, one.value, false, {
				fileName: _jsxFileName,
				lineNumber: 780,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 778,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 777,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 768,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassPromptModel as n, GlassPromptTool as r, GlassPromptInput as t };
