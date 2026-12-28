import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, d as PULL, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { L as createDetails, P as sameValue, U as createController, _ as renderElement, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on } from "./events-CO15QhpM.js";
import { O as writingFromScript, T as keepsValueOnReset, d as hiddenInputStyle, p as isDisabled, r as bindInternals, t as associate, u as formInternals, x as valueMissingMessage } from "./form-BsPiX7lj.js";
import { n as createChange, t as changeSource } from "./input-source-DasRPhVJ.js";
import { a as radioStep, r as moveIndex } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { t as announce } from "./announce-DlDFDh80.js";
import { a as validateFiles, i as setRelativePath, n as formatFileSize, r as parseAccept, t as dragStatus } from "./files-Caapf5rN.js";
import { i as useFieldControl, n as controlRender } from "./field-context-CjGgO5IE.js";
import { At as upTo, Et as softButton, F as QUIET, G as TONE, Lt as useInputShake, P as PRESS, R as ROW_CORNERS, a as EASE, b as INPUT_SHAKE, d as FOCUS_INSIDE, g as Glyph, k as PICKED, r as CORNER_DISC, u as FOCUS, y as INK } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, d as lightGlass, g as DEFAULT_SURFACE, o as GlassSwap, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as useFold, r as GlassAlert, t as FOLD } from "./glass-alert-ZK55O8LC.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { a as GlassTooltipTrigger, n as GlassTooltipContent, o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { t as Connected } from "./popup-2_P_2ocO.js";
import { s as INPUT_GLASS } from "./glass-input-DF8dWODo.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { n as GlassFileThumb, o as useFileUrl, r as cutFileName, t as GlassFileName } from "./glass-file-CnOHCeKk.js";
import { t as Progress } from "./Progress-CDN5uKCt.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/file-input/file-input-api.js
var noFiles = [];
var noRejections = [];
function settings(options) {
	const accept = parseAccept(options.accept).join(",");
	return {
		disabled: !!options.disabled,
		required: !!options.required,
		name: options.name,
		form: options.form,
		accept: accept || void 0,
		multiple: !!options.multiple || !!options.directory,
		directory: !!options.directory,
		capture: options.capture || void 0
	};
}
var fileKeys = /* @__PURE__ */ new WeakMap();
var fileCount = 0;
function fileKey(file) {
	let key = fileKeys.get(file);
	if (!key) fileKeys.set(file, key = `file-${++fileCount}`);
	return key;
}
function setInputFiles(input, files) {
	const current = Array.from(input.files ?? []);
	if (current.length === files.length && current.every((file, index) => file === files[index])) return;
	if (typeof DataTransfer !== "function") return;
	const transfer = new DataTransfer();
	for (const file of files) transfer.items.add(file);
	input.files = transfer.files;
}
var noFile = () => new File([], "", { type: "application/octet-stream" });
var plural = (count) => `${count} ${count === 1 ? "file" : "files"}`;
function describeChange(details) {
	if (details.reason === "reset") return null;
	const parts = [];
	if (details.added.length) parts.push(`${plural(details.added.length)} accepted.`);
	if (details.rejected.length) parts.push(`${plural(details.rejected.length)} rejected.`);
	if (details.removed.length && !details.added.length) parts.push(details.removed.length === 1 ? `${details.removed[0].name} removed.` : `${plural(details.removed.length)} removed.`);
	return parts.length ? parts.join(" ") : null;
}
function fileInputApiBody(context) {
	const { id, store, options, element } = context;
	const change = createChange(context);
	const rules = () => {
		const { accept, maxFiles, maxSize, minSize, validate } = options();
		const { multiple, value } = store.get();
		return {
			accept,
			multiple,
			maxFiles: maxFiles !== void 0 && multiple ? Math.max(0, maxFiles - value.length) : maxFiles,
			maxSize,
			minSize,
			validate
		};
	};
	const keepsFiles = () => {
		const { associated, name, required } = store.get();
		return !associated && (!!name || required);
	};
	const input = () => element("input");
	const formElement = () => {
		const root = element("root");
		return formInternals(root) ? root : input();
	};
	let echoing = false;
	function echoChange() {
		const el = formElement();
		if (el && writingFromScript(el)) return;
		queueMicrotask(() => {
			if (!el?.isConnected) return;
			echoing = true;
			el.dispatchEvent(new Event("input", {
				bubbles: true,
				composed: true
			}));
			el.dispatchEvent(new Event("change", { bubbles: true }));
			echoing = false;
		});
	}
	function writeInput() {
		const el = input();
		if (!el) return;
		if (keepsFiles()) setInputFiles(el, store.get().value);
		else el.value = "";
	}
	function commit(next, reason, event, { added = noFiles, removed = noFiles, rejected = noRejections } = {}) {
		const summary = {
			reason,
			added: [...added],
			removed: [...removed],
			rejected: [...rejected]
		};
		if (options().debug) console.debug(`[ui-sdk] file-input#${id} ${added.length} added, ${removed.length} removed, ${rejected.length} rejected (${reason})`);
		const differs = !sameValue(store.get().value, next);
		const changed = differs && change("value", [...next], {
			event,
			...summary
		});
		if (rejected.length) options().onReject?.(summary.rejected, createDetails({
			reason,
			event
		}, changeSource(reason, event), false));
		writeInput();
		if (differs && !changed) return false;
		if (changed && reason !== "picker" && reason !== "reset") echoChange();
		const { announcement } = options();
		const message = announcement ? announcement(summary) : describeChange(summary);
		if (message) announce(message);
		return changed;
	}
	function receive(files, reason, event) {
		const state = store.get();
		if (isDisabled(state)) return false;
		const { accepted, rejected } = validateFiles(files, rules());
		if (!state.multiple && !accepted.length) return commit(state.value, reason, event, { rejected });
		const current = state.multiple ? state.value : noFiles;
		const added = accepted.filter((file) => !current.includes(file));
		const removed = state.multiple ? noFiles : state.value.filter((file) => !added.includes(file));
		return commit([...current, ...added], reason, event, {
			added,
			removed,
			rejected
		});
	}
	function remove(file, reason = "imperative", event) {
		const state = store.get();
		if (isDisabled(state) || !state.value.includes(file)) return false;
		return commit(state.value.filter((item) => item !== file), reason, event, { removed: [file] });
	}
	function replace(files, reason, event) {
		const { value } = store.get();
		return commit(files, reason, event, {
			added: files.filter((file) => !value.includes(file)),
			removed: value.filter((file) => !files.includes(file))
		});
	}
	const items = () => elements(context, "item");
	function removeItem(file, event) {
		const list = items();
		const index = list.findIndex(({ props }) => props.file === file);
		const hadFocus = list[index]?.el.contains(list[index].el.ownerDocument.activeElement);
		const neighbour = list[index + 1] ?? list[index - 1];
		if (!remove(file, "remove-press", event) || !hadFocus) return;
		const moveFocus = () => {
			if (store.get().value.includes(file)) return;
			if (neighbour?.el.isConnected) neighbour.el.focus();
			else element("trigger")?.focus();
		};
		if (options().value === void 0) moveFocus();
		else queueMicrotask(moveFocus);
	}
	function itemKeydown(event, el, file) {
		if (event.target !== el || event.altKey || event.ctrlKey || event.metaKey) return;
		if (event.key === "Backspace" || event.key === "Delete") {
			event.preventDefault();
			return removeItem(file, event);
		}
		const list = items().map((item) => item.el);
		const step = radioStep(event.key, isRTL(el)) ?? (event.key === "Home" ? "first" : event.key === "End" ? "last" : void 0);
		if (step === void 0) return;
		const target = list[moveIndex(list.indexOf(el), step, list.length, false)];
		if (!target) return;
		event.preventDefault();
		target.focus();
	}
	const api = {
		getValue: () => store.get().value,
		setValue: (files, { reason = "imperative", event } = {}) => replace(files, reason, event),
		addFiles(files, { reason = "imperative", event } = {}) {
			return receive(Array.from(files), reason, event);
		},
		removeFile: (file, { reason = "imperative", event } = {}) => remove(file, reason, event),
		clear: ({ reason = "imperative", event } = {}) => api.setValue([], {
			reason,
			event
		}),
		open() {
			const state = store.get();
			if (isDisabled(state)) return false;
			const el = input();
			if (!el) return false;
			el.click();
			return true;
		},
		focus: () => element("trigger")?.focus(),
		isDragging: () => Object.keys(store.get().drags).length > 0,
		internal: {
			keyOf: (value) => value && typeof value === "object" ? fileKey(value) : String(value),
			receive,
			removeItem,
			itemKeydown,
			setActiveItem(key) {
				if (store.get().activeItem !== key) store.set({ activeItem: key });
			},
			setDrag(key, status) {
				const { [key]: current, ...rest } = store.get().drags;
				if (current === (status ?? void 0)) return;
				store.set({ drags: status ? {
					...rest,
					[key]: status
				} : rest });
			},
			rules,
			dropzoneProps(key) {
				return context.props("dropzone", key) ?? {};
			},
			reset() {
				if (!keepsValueOnReset(options().value, options().defaultValue)) replace(store.get().initial, "reset");
			},
			setFormDisabled(formDisabled) {
				store.set({ formDisabled });
			},
			bindInput(el) {
				writeInput();
				let written = store.get();
				const cleanups = [
					on(el, "change", (event) => {
						if (!echoing) receive(Array.from(el.files ?? []), "picker", event);
					}),
					store.subscribe(() => {
						const state = store.get();
						if (state.value === written.value && state.name === written.name && state.required === written.required) return;
						written = state;
						writeInput();
					}),
					associate(el, {
						reset: api.internal.reset,
						disabled: api.internal.setFormDisabled,
						focus: api.focus,
						write: () => {}
					})
				];
				return () => cleanups.forEach((cleanup) => cleanup());
			},
			bindRoot(el) {
				if (!formInternals(el)) return () => {};
				store.set({ associated: true });
				return bindInternals(el, {
					value: () => {
						const { name, value } = store.get();
						if (!name) return null;
						const data = new FormData();
						for (const file of value.length ? value : [noFile()]) data.append(name, file);
						return data;
					},
					state: () => "",
					restore: () => {},
					valueMissing: () => store.get().required && !store.get().value.length,
					message: () => valueMissingMessage("file"),
					anchor: () => element("trigger"),
					focus: api.focus,
					reset: api.internal.reset,
					disabled: api.internal.setFormDisabled,
					subscribe: store.subscribe
				});
			}
		}
	};
	return api;
}
var fileInputApi = fileInputApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/file-input/file-drop.js
var pageDrag = false;
function carriesFiles(event) {
	const data = event.dataTransfer;
	if (pageDrag || !data) return false;
	const types = Array.from(data.types ?? []);
	return types.includes("Files") || types.includes("application/x-moz-file") || Array.from(data.items ?? []).some((item) => item.kind === "file");
}
function draggedTypes(dataTransfer) {
	if (!dataTransfer?.items) return [];
	return Array.from(dataTransfer.items).filter((item) => item.kind === "file").map((item) => item.type);
}
function pastedFiles(event) {
	const data = event.clipboardData;
	if (!data) return [];
	const files = Array.from(data.files ?? []);
	if (files.length) return files;
	return Array.from(data.items ?? []).filter((item) => item.kind === "file").map((item) => item.getAsFile()).filter((file) => !!file);
}
var systemFiles = /* @__PURE__ */ new Set([
	".DS_Store",
	"Thumbs.db",
	"desktop.ini"
]);
var folderFileLimit = 1e3;
async function readEntries(entries, limit = folderFileLimit) {
	const files = [];
	const visit = async (entry) => {
		if (files.length >= limit) return;
		if (entry.isFile && entry.file) {
			if (systemFiles.has(entry.fullPath.split("/").pop())) return;
			const file = await new Promise((resolve, reject) => entry.file(resolve, reject));
			setRelativePath(file, entry.fullPath.replace(/^\//, ""));
			files.push(file);
			return;
		}
		const reader = entry.isDirectory ? entry.createReader?.() : void 0;
		if (!reader) return;
		for (;;) {
			const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
			if (!batch.length || files.length >= limit) return;
			for (const child of batch) await visit(child);
		}
	};
	for (const entry of entries) await visit(entry).catch(() => {});
	return files;
}
function droppedFiles(dataTransfer) {
	const items = Array.from(dataTransfer.items ?? []).filter((item) => item.kind === "file");
	const entries = items.map((item) => item.webkitGetAsEntry?.() ?? null);
	if (!entries.some((entry) => entry?.isDirectory)) return Array.from(dataTransfer.files);
	const loose = items.flatMap((item, index) => entries[index] ? [] : [item.getAsFile()]);
	return readEntries(entries.filter((entry) => !!entry)).then((files) => [...loose.filter((file) => !!file), ...files]);
}
var claimed = /* @__PURE__ */ new WeakSet();
function claim(event) {
	claimed.add(event);
}
function isClaimed(event) {
	return claimed.has(event);
}
function isFileInput(target) {
	return target instanceof HTMLInputElement && target.type === "file";
}
var guards = 0;
var releaseGuard;
function guardFileDrops() {
	if (typeof window === "undefined") return () => {};
	if (guards++ === 0) {
		const onDragStart = () => pageDrag = true;
		const onDragEnd = () => pageDrag = false;
		const onDragOver = (event) => {
			if (isClaimed(event) || !carriesFiles(event) || isFileInput(event.target)) return;
			event.preventDefault();
			if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
		};
		const onDrop = (event) => {
			if (isClaimed(event) || !carriesFiles(event) || isFileInput(event.target)) return;
			event.preventDefault();
		};
		window.addEventListener("dragstart", onDragStart, true);
		window.addEventListener("dragend", onDragEnd, true);
		window.addEventListener("dragover", onDragOver);
		window.addEventListener("drop", onDrop);
		releaseGuard = () => {
			window.removeEventListener("dragstart", onDragStart, true);
			window.removeEventListener("dragend", onDragEnd, true);
			window.removeEventListener("dragover", onDragOver);
			window.removeEventListener("drop", onDrop);
			pageDrag = false;
		};
	}
	let released = false;
	return () => {
		if (released) return;
		released = true;
		if (--guards === 0) releaseGuard?.();
	};
}
function createDragTracker(onChange) {
	const entered = /* @__PURE__ */ new Set();
	return {
		enter(event) {
			if (event.target) entered.add(event.target);
			if (entered.size === 1) onChange(true);
		},
		leave(event) {
			if (!event.target || !entered.delete(event.target)) return;
			for (const node of entered) if (node instanceof Node && !node.isConnected) entered.delete(node);
			if (!entered.size) onChange(false);
		},
		reset() {
			if (!entered.size) return;
			entered.clear();
			onChange(false);
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/file-input/file-input-dropzone.js
var zoneOf = (node) => node instanceof Element ? node.closest("[data-slot=\"file-input-dropzone\"]") : null;
function resolvePasteTarget(target, doc) {
	if (typeof target === "function") return target();
	if (typeof target === "string" && target !== "document") return doc.querySelector(target);
	return target;
}
function bindDropzone(el, { key, store, api, props }) {
	const targetsDocument = () => props().target === "document";
	const disabled = () => isDisabled(store.get());
	function take(files, event) {
		if (Array.isArray(files)) api.internal.receive(files, "drop", event);
		else files.then((read) => api.internal.receive(read, "drop", event));
	}
	function onPaste(event) {
		if (disabled() || isClaimed(event)) return;
		const files = pastedFiles(event);
		if (!files.length) return;
		claim(event);
		event.preventDefault();
		api.internal.receive(files, "paste", event);
	}
	function trackDrags(target, active) {
		let status = "accept";
		const tracker = createDragTracker((over) => api.internal.setDrag(key, over && !disabled() ? status : null));
		return [
			on(target, "dragenter", (event) => {
				if (!active() || !carriesFiles(event)) return;
				status = dragStatus(draggedTypes(event.dataTransfer), api.internal.rules());
				tracker.enter(event);
			}),
			on(target, "dragleave", (event) => tracker.leave(event)),
			on(target, "dragover", (event) => {
				if (!active() || !carriesFiles(event) || isClaimed(event) || isFileInput(event.target)) return;
				claim(event);
				event.preventDefault();
				if (event.dataTransfer) event.dataTransfer.dropEffect = disabled() ? "none" : "copy";
			}),
			on(window, "drop", () => tracker.reset(), { capture: true })
		];
	}
	const cleanups = [
		guardFileDrops(),
		...trackDrags(el, () => !targetsDocument()),
		...trackDrags(window, targetsDocument),
		on(el, "drop", (event) => {
			if (targetsDocument() || !event.dataTransfer || !carriesFiles(event) || zoneOf(event.target) !== el) return;
			claim(event);
			event.preventDefault();
			event.stopImmediatePropagation();
			if (!disabled()) take(droppedFiles(event.dataTransfer), event);
		}, { capture: true }),
		on(window, "drop", (event) => {
			if (!targetsDocument() || !event.dataTransfer || !carriesFiles(event)) return;
			if (isClaimed(event) || isFileInput(event.target)) return;
			claim(event);
			event.preventDefault();
			if (!disabled()) take(droppedFiles(event.dataTransfer), event);
		}),
		on(el, "paste", onPaste),
		on(el.ownerDocument, "paste", (event) => {
			const target = resolvePasteTarget(props().pasteTarget, el.ownerDocument);
			if (target === "document" || target instanceof Node && target.contains(event.target)) onPaste(event);
		}, { capture: true }),
		() => api.internal.setDrag(key, null)
	];
	return () => cleanups.forEach((cleanup) => cleanup());
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/file-input/file-input.js
function createFileInputController() {
	return createController();
}
function captureAttribute(attribute) {
	if (attribute === null) return;
	if (attribute === "" || attribute === "true") return true;
	return attribute === "false" ? false : attribute;
}
function rootState(state) {
	return {
		value: state.value,
		disabled: isDisabled(state),
		required: state.required,
		dragging: Object.keys(state.drags).length > 0
	};
}
function dropzoneState(state, key) {
	const status = state.drags[key];
	return {
		dragging: !!status,
		dragAccept: status === "accept",
		dragReject: status === "reject",
		disabled: isDisabled(state)
	};
}
var formAttrs = (state) => ({
	"data-disabled": isDisabled(state) ? "" : void 0,
	"data-required": state.required ? "" : void 0
});
function isActiveItem(state, key) {
	const active = state.activeItem;
	if (active && state.value.some((file) => fileKey(file) === active)) return active === key;
	return state.value.length > 0 && fileKey(state.value[0]) === key;
}
var fileInput = /* @__PURE__ */ definePrimitive({
	name: "file-input",
	options: {
		accept: "string",
		maxFiles: "number",
		maxSize: "number",
		minSize: "number",
		validate: "value",
		value: "value",
		defaultValue: "value",
		onValueChange: "callback",
		onReject: "callback",
		multiple: "boolean",
		directory: "boolean",
		capture: captureAttribute,
		name: "string",
		form: "string",
		required: "boolean",
		disabled: "boolean",
		announcement: "value",
		controller: "value"
	},
	state: (options) => {
		const value = options.value ?? options.defaultValue ?? [];
		return {
			...settings(options),
			value,
			initial: options.defaultValue ?? value,
			formDisabled: false,
			associated: false,
			drags: {},
			activeItem: null
		};
	},
	sync: (options) => ({
		...settings(options),
		...options.defaultValue === void 0 ? {} : { initial: options.defaultValue },
		...options.value === void 0 ? {} : { value: options.value }
	}),
	api: fileInputApi,
	slots: (slot) => ({
		root: slot({
			state: rootState,
			attrs: (state) => ({
				...formAttrs(state),
				"data-dragging": Object.keys(state.drags).length ? "" : void 0
			}),
			bind: (el, { api }) => api.internal.bindRoot(el)
		}),
		input: slot({
			attrs: (state) => ({
				type: "file",
				accept: state.accept,
				multiple: state.multiple ? "" : void 0,
				webkitdirectory: state.directory ? "" : void 0,
				capture: state.capture === true ? "" : state.capture,
				name: state.associated ? void 0 : state.name,
				form: state.associated ? void 0 : state.form,
				required: state.required && !state.associated ? "" : void 0,
				disabled: state.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: hiddenInputStyle
			}),
			bind: (el, { api }) => api.internal.bindInput(el)
		}),
		trigger: slot({
			state: rootState,
			attrs: (state) => ({
				type: "button",
				disabled: isDisabled(state) ? "" : void 0,
				...formAttrs(state)
			}),
			press: ({ api }) => {
				api.open();
			}
		}),
		dropzone: slot({
			props: {
				target: "string",
				pasteTarget: (attribute) => attribute,
				id: "id"
			},
			state: (state, { key }) => dropzoneState(state, key),
			attrs: (state, { key }) => {
				const { dragging, dragAccept, dragReject, disabled } = dropzoneState(state, key);
				return {
					"data-dragging": dragging ? "" : void 0,
					"data-drag-accept": dragAccept ? "" : void 0,
					"data-drag-reject": dragReject ? "" : void 0,
					"data-disabled": disabled ? "" : void 0
				};
			},
			bind: (el, { key, store, api }) => bindDropzone(el, {
				key,
				store,
				api,
				props: () => api.internal.dropzoneProps(key)
			})
		}),
		list: slot({
			role: "list",
			state: rootState,
			attrs: formAttrs
		}),
		item: slot({
			role: "listitem",
			focus: "roving",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End",
				"Backspace",
				"Delete"
			],
			props: {
				file: "value",
				value: "string"
			},
			state: (state, { props }) => ({
				file: props.file,
				index: state.value.indexOf(props.file),
				disabled: isDisabled(state)
			}),
			attrs: (state, { key }) => ({
				tabindex: isActiveItem(state, key) ? "0" : "-1",
				"data-disabled": isDisabled(state) ? "" : void 0
			}),
			on: {
				keydown: (event, { api, el, props }) => el && api.internal.itemKeydown(event, el, props.file),
				focusin: (_, { api, key }) => api.internal.setActiveItem(key)
			}
		}),
		"item-remove": slot({
			props: {
				file: {
					kind: "value",
					from: "item"
				},
				value: {
					kind: "string",
					from: "item"
				}
			},
			state: (state) => ({ disabled: isDisabled(state) }),
			attrs: (state, { props }) => ({
				type: "button",
				tabindex: "-1",
				"aria-label": `Remove ${props.file.name}`,
				disabled: isDisabled(state) ? "" : void 0,
				"data-disabled": isDisabled(state) ? "" : void 0
			}),
			press: ({ api, props }, event) => api.internal.removeItem(props.file, event)
		})
	}),
	agent: {
		actions: [
			"setValue",
			"addFiles",
			"removeFile",
			"clear",
			"open"
		],
		items: (api) => api.getValue().map((file) => ({
			value: fileKey(file),
			label: file.name
		}))
	}
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/file-input.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(fileInput, {
	trigger: "button",
	dropzone: "div"
});
var FileContext = import_react.createContext(null);
function useItemFile(part, own) {
	const listed = import_react.useContext(FileContext);
	const file = own ?? listed;
	if (!file) throw new Error(`${part} must be used inside <FileInputList>, or be given a file.`);
	return file;
}
function FileInput({ value, defaultValue, onValueChange, onReject, accept, multiple, directory, capture, maxFiles, maxSize, minSize, validate, name, form, required, disabled, announcement, controller, debug, children, ...props }) {
	const field = useFieldControl();
	const handle = usePrimitive(fileInput, {
		value,
		defaultValue,
		onValueChange,
		onReject,
		accept,
		multiple,
		directory,
		capture,
		maxFiles,
		maxSize,
		minSize,
		validate,
		name: name ?? field?.name,
		form,
		required,
		disabled: disabled || field?.disabled,
		announcement,
		controller,
		debug
	});
	useControllerEntry(controller, handle);
	const content = (current) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [typeof children === "function" ? children(current) : children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HiddenInput, {})] });
	return usePart(handle, "root", {}, {
		...props,
		children: content
	});
}
function HiddenInput() {
	return usePart(fileInput, "input", {}, {}, "input");
}
function FileInputTrigger({ controller, render, ...props }) {
	const unconnected = () => renderElement("button", {
		type: "button",
		...props
	}, render, unconnectedState);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
		primitive: fileInput,
		controller,
		fallback: unconnected,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriggerPart, {
			...props,
			render
		})
	});
}
var unconnectedState = {
	value: [],
	disabled: false,
	required: false,
	dragging: false
};
function TriggerPart({ render, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Trigger, {
		...props,
		render: controlRender(useFieldControl(), "button", render)
	});
}
var FileInputDropzone = parts.Dropzone;
function FileInputItem({ file: own, ...props }) {
	const file = useItemFile("FileInputItem", own);
	const element = usePart(fileInput, "item", {
		file,
		value: fileKey(file)
	}, props);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileContext.Provider, {
		value: file,
		children: element
	});
}
function FileInputItemRemove({ file: own, ...props }) {
	const file = useItemFile("FileInputItemRemove", own);
	return usePart(fileInput, "item-remove", {
		file,
		value: fileKey(file)
	}, props, "button");
}
//#endregion
//#region src/components/liquid-glass/glass-file-upload.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-file-upload.tsx";
/** The well, and the same sizes as a button and as a picture (px across). The line lies `inset` from the edge, and the badge with its middle on an avatar's. */
var SIZE = {
	sm: {
		height: "min-h-16",
		corners: "rounded-[20px]",
		well: "px-4 py-3 text-start",
		inset: "inset-1.5",
		disc: "size-8 [&_svg]:size-4",
		title: "text-sm leading-5",
		avatar: 64,
		camera: "[&_svg]:size-5",
		badge: "end-0 bottom-0"
	},
	md: {
		height: "min-h-40",
		corners: "rounded-[28px]",
		well: "flex-col px-8 py-6 text-center",
		inset: "inset-2",
		disc: "size-10 [&_svg]:size-5",
		title: "text-[15px] leading-5",
		avatar: 96,
		camera: "[&_svg]:size-7",
		badge: "end-[3px] bottom-[3px]"
	},
	lg: {
		height: "min-h-56",
		corners: "rounded-[28px]",
		well: "flex-col px-10 py-8 text-center",
		inset: "inset-2",
		disc: "size-12 [&_svg]:size-6",
		title: "text-[17px] leading-6",
		avatar: 128,
		camera: "[&_svg]:size-8",
		badge: "end-2 bottom-2"
	}
};
/** While a file is over it the well grows by this much on every side (px), a small one by this share at most, as a button does under a press; and it leans this far after a pointer at its edge (px). */
var OVER = {
	grow: 6,
	most: .08,
	lean: 8
};
/** Room in the glass's picture of the page for that, so it is not taken again on every frame. */
var SLACK = {
	x: OVER.grow + OVER.lean + 2,
	y: OVER.grow + OVER.lean + 2,
	fixedWidth: true
};
/** The glass is shaded as a field of three lines is, however tall the well: its rim, its bend and its shadow would grow with it. */
var SHADE = 80;
/** What is `moved` (the glass, and what lies on its edge) swells and leans after the pointer while `over`, and swings back when the file is let go or carried away: the engine's own pull (PULL), with a file in place of a press. */
function useLean(moved, over) {
	const turn = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => {
		const el = moved.current;
		if (!el) return;
		const at = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			grow: {
				x: 0,
				v: 0
			}
		};
		const to = {
			x: 0,
			y: 0,
			grow: 0
		};
		let release = null;
		const write = () => {
			const rest = !to.grow && !release;
			el.style.translate = rest ? "" : `${at.x.x.toFixed(2)}px ${at.y.x.toFixed(2)}px`;
			el.style.scale = rest ? "" : (1 + at.grow.x * Math.min(OVER.most, 2 * OVER.grow / Math.max(el.offsetWidth, 1))).toFixed(4);
			el.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));
		};
		const step = (dt) => {
			const t = Math.min(dt, 1 / 30);
			const size = Math.max(el.offsetWidth, el.offsetHeight);
			const pull = to.grow ? {
				omega: 2 * Math.PI / (PULL.follow + PULL.followPerPx * size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / PULL.release,
				zeta: 1 - PULL.releaseBounce
			};
			const moving = [
				stepSpring(at.x, to.x, pull, t),
				stepSpring(at.y, to.y, pull, t),
				stepSpring(at.grow, to.grow, SPRINGS.press, t)
			].some(Boolean);
			if (!moving) release = null;
			write();
			return moving;
		};
		const go = () => {
			const engine = getGlassEngine();
			if (engine) return void (release ??= engine.drive(step));
			el.style.transition = "translate .25s cubic-bezier(0.2,0.8,0.2,1), scale .25s cubic-bezier(0.2,0.8,0.2,1)";
			for (const key of [
				"x",
				"y",
				"grow"
			]) at[key].x = to[key];
			write();
		};
		const follow = (event) => {
			const box = el.getBoundingClientRect();
			const share = (pointer, middle, half) => clamp((pointer - middle) / Math.max(half, 1), -1, 1) * OVER.lean;
			to.x = share(event.clientX, box.left + box.width / 2 - at.x.x, box.width / 2);
			to.y = share(event.clientY, box.top + box.height / 2 - at.y.x, box.height / 2);
			go();
		};
		turn.current = (over) => {
			document.removeEventListener("dragover", follow);
			const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
			if (over && !still) document.addEventListener("dragover", follow, { passive: true });
			if (still || !over && !to.grow) return;
			to.grow = over ? 1 : 0;
			if (!over) to.x = to.y = 0;
			go();
		};
		return () => {
			document.removeEventListener("dragover", follow);
			release?.();
			el.style.translate = el.style.scale = el.style.transition = "";
		};
	}, [moved]);
	(0, import_react.useEffect)(() => turn.current?.(over), [over]);
}
/** One dash and one gap of the line (px). */
var DASH = 10;
var RUN = `@keyframes glass-file-dashes{to{stroke-dashoffset:-10}}`;
/** The dashed line inside the edge: whole dashes all the way round, and corners that run along the glass's. It runs while a file is over it. */
function Dashes({ className, running }) {
	const line = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const rect = line.current;
		const box = rect?.ownerSVGElement?.parentElement;
		const host = box?.parentElement;
		if (!rect || !box || !host) return;
		const fit = () => {
			const corner = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, host.offsetHeight / 2);
			rect.setAttribute("rx", String(Math.max(0, corner - (host.offsetHeight - box.offsetHeight) / 2)));
			rect.setAttribute("pathLength", String(Math.max(1, Math.round(rect.getTotalLength() / DASH)) * DASH));
		};
		const observer = new ResizeObserver(fit);
		observer.observe(box);
		fit();
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `pointer-events-none absolute transition-[color,opacity] duration-150 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
			href: "glass-file-upload",
			precedence: "default",
			children: RUN
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 213,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			className: "size-full overflow-visible",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("rect", {
				ref: line,
				width: "100%",
				height: "100%",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.25",
				strokeDasharray: `${DASH / 2} ${DASH / 2}`,
				className: running ? "motion-safe:animate-[glass-file-dashes_.5s_linear_infinite]" : ""
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 218,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 216,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 212,
		columnNumber: 5
	}, this);
}
/** How many files are on their way at a time; the rest wait for a place. */
var AT_ONCE = 3;
var WAITING = {
	state: "waiting",
	share: null
};
/** Sends the files that are held, in order, and stops those that are not held any more. */
function useSending(files, upload, onUploaded, tell) {
	const [jobs, setJobs] = (0, import_react.useState)(/* @__PURE__ */ new Map());
	const live = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const latest = (0, import_react.useRef)({
		upload,
		onUploaded,
		tell
	});
	latest.current = {
		upload,
		onUploaded,
		tell
	};
	const sends = !!upload;
	(0, import_react.useEffect)(() => {
		const held = new Set(files);
		for (const [file, control] of live.current) {
			if (held.has(file) && sends) continue;
			live.current.delete(file);
			control.abort();
		}
		if ([...jobs.keys()].some((file) => !held.has(file))) setJobs((was) => new Map([...was].filter(([file]) => held.has(file))));
		if (!sends) return;
		for (const file of files) {
			if (live.current.size >= AT_ONCE) break;
			if (live.current.has(file) || (jobs.get(file) ?? WAITING).state !== "waiting") continue;
			const control = new AbortController();
			live.current.set(file, control);
			/** What a file that was taken away still says is not heard. */
			const say = (job) => {
				if (live.current.get(file) !== control) return false;
				if (job.state !== "sending") live.current.delete(file);
				setJobs((was) => new Map(was).set(file, job));
				return true;
			};
			say({
				state: "sending",
				share: null
			});
			const onProgress = (share) => void say({
				state: "sending",
				share: Number.isFinite(share) ? clamp(share) : null
			});
			new Promise((done) => done(latest.current.upload(file, {
				signal: control.signal,
				onProgress
			}))).then((result) => {
				if (!say({
					state: "sent",
					share: 1
				})) return;
				latest.current.tell(file, true);
				latest.current.onUploaded?.(result, file);
			}, (error) => {
				if (say({
					state: "failed",
					share: null,
					message: typeof error === "string" ? error : void 0
				})) latest.current.tell(file, false);
			});
		}
	}, [
		files,
		jobs,
		sends
	]);
	(0, import_react.useEffect)(() => {
		const all = live.current;
		return () => {
			for (const control of all.values()) control.abort();
			all.clear();
		};
	}, []);
	const retry = (0, import_react.useCallback)((file) => setJobs((was) => new Map(was).set(file, WAITING)), []);
	/** How a file stands; nothing where there is no `upload`. */
	const jobOf = (file) => sends ? jobs.get(file) ?? WAITING : void 0;
	return {
		jobOf,
		retry
	};
}
/** A file that has just arrived still shows its bar for a moment (ms), so that it is seen to fill. */
var FILLS = 350;
function useShown(job) {
	const [full, setFull] = (0, import_react.useState)(false);
	const sent = job?.state === "sent";
	(0, import_react.useEffect)(() => {
		if (!sent) return setFull(false);
		const timer = setTimeout(() => setFull(true), FILLS);
		return () => clearTimeout(timer);
	}, [sent]);
	return sent && !full ? "sending" : job?.state;
}
/** The well or the button a part of it belongs to: where the focus goes when that part is taken away. */
var controlOf = (part) => part.closest("[data-slot=file-input]")?.querySelector("[data-slot=file-input-trigger]");
var percentOf = (share, locale) => new Intl.NumberFormat(locale, { style: "percent" }).format(share);
var Row = (0, import_react.memo)(function Row({ file, gone, lands, job: given, current, off, words, tips, onCurrent, onRetry, onGone }) {
	const inner = (0, import_react.useRef)(null);
	const [landed, setLanded] = (0, import_react.useState)(!lands);
	(0, import_react.useLayoutEffect)(() => setLanded(true), []);
	const { there, folded } = useFold(inner, landed && !gone);
	(0, import_react.useEffect)(() => {
		if (gone && !there) onGone(file);
	}, [
		gone,
		there,
		file,
		onGone
	]);
	const last = (0, import_react.useRef)(given);
	if (!gone) last.current = given;
	const job = last.current;
	const state = useShown(job);
	(0, import_react.useLayoutEffect)(() => {
		const row = inner.current?.firstElementChild;
		if (!gone || !row?.contains(document.activeElement)) return;
		const rows = [...row.closest("[role=list]")?.querySelectorAll("[data-glass-file]") ?? []];
		const at = rows.findIndex((other) => other === row);
		const alive = (other) => other.dataset.glassFile !== "gone";
		([...rows.slice(at), ...rows.slice(0, at).reverse()].find(alive) ?? controlOf(row))?.focus();
	}, [gone]);
	const room = (0, import_react.useRef)(null);
	const [cut, setCut] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = room.current;
		if (!el) return;
		const size = new ResizeObserver(() => setCut([...el.querySelectorAll("[data-slot=tooltip-trigger] > [aria-hidden]")].some((part) => part.scrollWidth > part.clientWidth)));
		size.observe(el);
		return () => size.disconnect();
	}, [there]);
	/** The words of a failure, cut or not. */
	const fits = (0, import_react.useRef)(null);
	if (!there) return null;
	const size = formatFileSize(file.size, words.locale);
	const reach = current ? 0 : -1;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-folded": folded ? "" : void 0,
		inert: folded,
		className: FOLD,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: inner,
			className: "min-h-0 overflow-clip",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputItem, {
				file,
				"data-glass-file": gone ? "gone" : "",
				onFocus: () => onCurrent(file),
				className: `relative flex items-center gap-3 p-2 focus-visible:bg-current/10 ${ROW_CORNERS} ${INK} ${FOCUS_INSIDE}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, {
						file,
						className: "rounded-[6px]"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 380,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: room,
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
							controller: tips,
							payload: cut ? file.name : "",
							render: ({ "aria-describedby": _, type: __, children: ___, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileName, {
								"aria-label": file.name,
								...props,
								name: file.name,
								title: void 0,
								className: "text-sm leading-5 font-medium"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 386,
								columnNumber: 89
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 382,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `flex h-5 items-center gap-2 text-[13px] leading-5 whitespace-nowrap ${QUIET}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("bdi", {
									className: `shrink-0 tabular-nums ${state === "sending" ? "min-w-12" : ""}`,
									children: size
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 389,
									columnNumber: 15
								}, this),
								state === "sending" && job && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 flex-1 *:max-w-none",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Progress, {
										size: "sm",
										label: "",
										ariaLabel: `${words.uploadingLabel} ${file.name}`,
										showValue: false,
										value: (job.share ?? 0) * 100,
										indeterminate: job.share === null
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 393,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 392,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"aria-hidden": true,
									className: "min-w-9 shrink-0 text-end tabular-nums",
									children: job.share !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
										value: job.share,
										text: percentOf(job.share, words.locale),
										follow: true
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 397,
										columnNumber: 44
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 396,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 391,
									columnNumber: 17
								}, this),
								state === "waiting" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: words.waitingLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 401,
									columnNumber: 39
								}, this),
								state === "sent" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"data-glass-in": "",
									className: `flex min-w-0 items-center gap-1 ${TONE.green.text}`,
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
										name: "check",
										className: "size-3.5!"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 404,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "truncate",
										children: words.uploadedLabel
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 405,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 403,
									columnNumber: 17
								}, this),
								state === "failed" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
									toggleable: true,
									delay: 200,
									onOpenChange: (open, details) => open && fits.current && fits.current.scrollWidth <= fits.current.clientWidth && details.cancel(),
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											ref: fits,
											"data-glass-in": "",
											dir: "auto",
											"aria-label": job?.message ?? words.errorLabel,
											className: `truncate select-none ${TONE.red.text}`,
											children: job?.message ?? words.errorLabel
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 412,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 411,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, {
										side: "bottom",
										"aria-hidden": true,
										children: job?.message ?? words.errorLabel
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 416,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 410,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 388,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 381,
						columnNumber: 11
					}, this),
					state === "failed" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Retry, {
						file,
						words,
						off,
						tabIndex: reach,
						onRetry
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 421,
						columnNumber: 34
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputItemRemove, {
						"data-glass-pick": "",
						render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							tabIndex: reach
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 424,
							columnNumber: 59
						}, this),
						"aria-label": `${job?.state === "sending" || job?.state === "waiting" ? words.cancelLabel : words.removeLabel} ${file.name}`,
						className: `-ms-2 ${softButton("sm", "bare", true)}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 425,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 424,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 373,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 372,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 371,
		columnNumber: 5
	}, this);
});
/** The files as rows: one that comes unfolds and one that goes folds, so what is under them never jumps. */
function Rows({ files, jobOf, off, words, onRetry }) {
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, files.length > 0);
	const [rows, setRows] = (0, import_react.useState)(() => ({
		files,
		held: files.map((file) => ({
			file,
			gone: false,
			lands: false
		}))
	}));
	const [active, setActive] = (0, import_react.useState)();
	const [tips] = (0, import_react.useState)(createTooltipController);
	if (rows.files !== files) {
		const known = new Set(rows.held.filter((row) => !row.gone).map((row) => row.file));
		const now = new Set(files);
		let landing = known.size ? 12 : 0;
		const held = files.map((file) => ({
			file,
			gone: false,
			lands: !known.has(file) && landing-- > 0
		}));
		rows.held.forEach((row, i) => !now.has(row.file) && held.splice(i, 0, {
			...row,
			gone: true
		}));
		setRows({
			files,
			held
		});
	}
	const drop = (0, import_react.useCallback)((file) => setRows((was) => ({
		...was,
		held: was.held.filter((row) => row.file !== file || !row.gone)
	})), []);
	if (!there) return null;
	const current = active && files.includes(active) ? active : files[0];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-folded": folded ? "" : void 0,
		inert: folded,
		className: `mt-3 ${FOLD}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			ref: inner,
			className: "min-h-0 overflow-clip",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				role: "list",
				className: "p-1.5",
				children: rows.held.map(({ file, gone, lands }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
					file,
					gone,
					lands,
					job: jobOf(file),
					current: file === current,
					off,
					words,
					tips,
					onCurrent: setActive,
					onRetry,
					onGone: drop
				}, fileKey(file), false, {
					fileName: _jsxFileName,
					lineNumber: 461,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 459,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 464,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 458,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 456,
		columnNumber: 5
	}, this);
}
/** The kit has no such mark. */
var CAMERA = "M4 9a2 2 0 0 1 2-2h1.3a1.5 1.5 0 0 0 1.3-.75l.5-.9A1.7 1.7 0 0 1 10.6 4.5h2.8a1.7 1.7 0 0 1 1.5.85l.5.9a1.5 1.5 0 0 0 1.3.75H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM15.2 13a3.2 3.2 0 1 1-6.4 0 3.2 3.2 0 0 1 6.4 0";
var Camera = ({ pen = 2 }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: pen,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: CAMERA }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 476,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 475,
	columnNumber: 3
}, void 0);
/** Sends a file again. It goes as it is pressed: the focus is the row's then, or the picture's. */
function Retry({ file, words, off, tabIndex, onRetry }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		size: "sm",
		disabled: off,
		tabIndex,
		"aria-label": `${words.retryLabel}: ${file.name}`,
		onClick: ({ currentTarget }) => {
			(currentTarget.closest("[data-glass-file]") ?? controlOf(currentTarget))?.focus();
			onRetry(file);
		},
		className: "starting:opacity-0",
		children: words.retryLabel
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 483,
		columnNumber: 5
	}, this);
}
/** The rim of glass round an avatar's picture (px): the ring that fills it is a px thinner than the rim on either side. */
var RIM = 5;
/** How far a picture is, as a ring in the rim of its glass. It runs round while nobody has said. */
function Ring({ px, job, label }) {
	const { share } = job;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		role: "progressbar",
		"aria-label": label,
		"aria-valuenow": share === null ? void 0 : Math.round(share * 100),
		viewBox: `0 0 ${px} ${px}`,
		fill: "none",
		strokeWidth: 3,
		strokeLinecap: "round",
		"data-glass-spin": share === null ? "" : void 0,
		className: "pointer-events-none absolute inset-0 text-[#0088ff] dark:text-[#0091ff]",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			cx: px / 2,
			cy: px / 2,
			r: (px - RIM) / 2,
			pathLength: 1,
			stroke: "currentColor",
			strokeDasharray: 1,
			strokeDashoffset: 1 - Math.max(share ?? .25, .02),
			transform: `rotate(-90 ${px / 2} ${px / 2})`,
			className: `transition-[stroke-dashoffset] ${EASE}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 517,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 506,
		columnNumber: 5
	}, this);
}
/** What stands in the drop zone: the control, what was left out, and the rows. */
function Inside({ variant, size, children, hint, icon, src, list, one, upload, onUploaded, surface, dropLabel, refuseLabel, words, wellClassName, files, off, over, refused, left }) {
	const s = SIZE[size];
	const id = (0, import_react.useId)();
	const moved = (0, import_react.useRef)(null);
	useLean(moved, over);
	const { jobOf, retry } = useSending(files, upload, onUploaded, (file, sent) => announce(`${file.name}: ${sent ? words.uploadedLabel : words.errorLabel}`));
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(wellClassName);
	const look = `group/well relative flex cursor-pointer items-center justify-center select-none disabled:cursor-not-allowed disabled:opacity-40 ${INPUT_GLASS.fallback.clear} ${wellClassName}`;
	const glass = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
		surface: made,
		tint: INPUT_GLASS.tint,
		blur: INPUT_GLASS.blur,
		optics: INPUT_GLASS.optics,
		swell: false,
		slack: SLACK,
		restHeight: SHADE
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 564,
		columnNumber: 17
	}, this);
	const line = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dashes, {
		running: over,
		className: `${s.inset} ${over ? TINT.over : refused ? TINT.refused : TINT.rest}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 565,
		columnNumber: 16
	}, this);
	const mark = over ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 566,
		columnNumber: 23
	}, this) : refused ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 566,
		columnNumber: 57
	}, this) : null;
	if (variant === "avatar") {
		const file = files.at(0);
		const job = file && jobOf(file);
		const failed = job?.state === "failed";
		const said = left ?? (failed ? job.message ?? words.errorLabel : hint);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Avatar, {
				size,
				file,
				src,
				job,
				words,
				look,
				glass,
				line,
				moved,
				mark: mark ?? icon,
				plain: !mark,
				describedBy: said ? id : void 0,
				corners: has("rounded") ? "" : "rounded-full",
				children: children ?? "Choose a picture"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 575,
				columnNumber: 9
			}, this),
			said && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				id,
				role: left ? "alert" : void 0,
				className: `mt-3 text-center text-[13px] leading-5 text-balance wrap-anywhere ${left || failed ? TONE.red.text : "text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!"}`,
				children: said
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 579,
				columnNumber: 11
			}, this),
			!left && file && failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `mt-2 text-neutral-900 dark:text-white in-data-[glass-tone]:text-inherit!`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Retry, {
					file,
					words,
					off,
					onRetry: retry
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 585,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 584,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 574,
			columnNumber: 7
		}, this);
	}
	const choose = one ? "Choose a file" : "Choose files";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		variant === "button" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center gap-x-4 gap-y-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputTrigger, {
				"aria-describedby": hint ? id : void 0,
				render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size,
					icon: icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "upload" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 597,
						columnNumber: 117
					}, this),
					iconPosition: "start",
					className: wellClassName
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 597,
					columnNumber: 78
				}, this),
				children: children ?? choose
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 597,
				columnNumber: 11
			}, this), hint && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id,
				className: `text-[13px] leading-5 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
				children: hint
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 601,
				columnNumber: 13
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 596,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: moved,
			className: "relative",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputTrigger, {
				"data-glass-host": "",
				className: `w-full gap-3 ${look} ${s.well} ${has("h|min-h") ? "" : s.height} ${has("rounded") ? "" : s.corners}`,
				children: [
					glass,
					line,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `grid shrink-0 place-items-center rounded-full transition-colors duration-150 ${s.disc} ${over ? PICKED : refused ? TONE.red.solid : "bg-current/8"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: mark ?? icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "upload" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 613,
							columnNumber: 43
						}, this) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 613,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 612,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `block font-semibold text-balance ${s.title}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: over ? dropLabel : refused ? refuseLabel : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "pointer-coarse:hidden",
								children: one ? "Drop a file here, or choose one" : "Drop files here, or choose them"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 626,
								columnNumber: 27
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "hidden pointer-coarse:inline",
								children: choose
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 627,
								columnNumber: 27
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 625,
								columnNumber: 25
							}, this) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 623,
								columnNumber: 21
							}, this) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 617,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 616,
							columnNumber: 15
						}, this), hint && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "mt-0.5 block text-[13px] leading-5 text-balance opacity-70",
							children: hint
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 634,
							columnNumber: 24
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 615,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 608,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 607,
			columnNumber: 9
		}, this),
		left,
		list && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Rows, {
			files,
			jobOf,
			off,
			words,
			onRetry: retry
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 640,
			columnNumber: 16
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 594,
		columnNumber: 5
	}, this);
}
/** The dashed line: at rest the glass's own colour, a file over it Apple's blue, or red where it does not go in. */
var TINT = {
	rest: "opacity-40 group-enabled/well:group-hover/well:opacity-60",
	over: "text-[#0088ff] dark:text-[#0091ff]",
	refused: "text-[#ff383c] dark:text-[#ff4245]"
};
/** The round well for one picture, which stands in a rim of its glass. */
function Avatar({ size, file, src, job, words, children, mark, plain, look, corners, glass, line, moved, describedBy }) {
	const { avatar: px, camera, badge } = SIZE[size];
	const well = (0, import_react.useRef)(null);
	const url = useFileUrl(file) ?? src;
	const [broken, setBroken] = (0, import_react.useState)();
	const lost = !!url && broken === url;
	const picture = lost && !file ? void 0 : url;
	const state = useShown(job);
	const busy = state === "sending" || state === "waiting";
	const edge = `${CORNER_DISC} ${badge}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: moved,
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputTrigger, {
				ref: well,
				"data-glass-host": "",
				"aria-describedby": describedBy,
				className: `${look} ${corners}`,
				style: {
					width: px,
					height: px
				},
				children: [
					glass,
					!picture && line,
					picture && lost && file && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileThumb, {
						file,
						src: picture,
						className: `absolute! w-auto rounded-[inherit] transition-opacity duration-150 [&>svg]:size-2/5 ${plain ? "" : "opacity-40"}`,
						style: { inset: RIM }
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 686,
						columnNumber: 37
					}, this),
					picture && !lost && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						ref: (img) => void (img?.complete && !img.naturalWidth && img.decode().catch(() => img.isConnected && setBroken(picture))),
						src: picture,
						alt: "",
						draggable: false,
						onError: () => setBroken(picture),
						className: `absolute rounded-[inherit] object-cover transition-opacity duration-150 ${plain ? "" : "opacity-40"}`,
						style: {
							inset: RIM,
							width: px - 10,
							height: px - 10
						}
					}, picture, false, {
						fileName: _jsxFileName,
						lineNumber: 688,
						columnNumber: 11
					}, this),
					(!picture || !plain) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `relative grid place-items-center ${camera}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: mark ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Camera, { pen: 1.6 }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 702,
							columnNumber: 33
						}, this) }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 702,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 701,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 705,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 682,
				columnNumber: 7
			}, this),
			busy && job && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ring, {
				px,
				job,
				label: words.uploadingLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 707,
				columnNumber: 23
			}, this),
			file ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputItemRemove, {
				file,
				render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					tabIndex: 0
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 711,
					columnNumber: 50
				}, this),
				"aria-label": `${busy ? words.cancelLabel : words.removeLabel} ${file.name}`,
				onClick: () => well.current?.focus(),
				className: `cursor-pointer before:absolute before:-inset-[11px] hover:text-neutral-900 dark:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 ${edge} ${PRESS} ${FOCUS}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
					name: "close",
					strokeWidth: 2.75,
					className: "size-2.5!"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 712,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 711,
				columnNumber: 9
			}, this) : picture && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `pointer-events-none ${edge}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Camera, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 717,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 716,
				columnNumber: 11
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 681,
		columnNumber: 5
	}, this);
}
/** So many reasons are written out; the heading over them counts them all. */
var REASONS = 5;
var NONE = [];
function GlassFileUpload({ variant = "well", size = "md", children, hint, icon, src, list = true, upload, onUploaded, value: given, onValueChange, onReject, accept = variant === "avatar" ? "image/*" : void 0, multiple = false, directory = false, maxFiles, maxSize, minSize, dropTarget, pasteTarget, shake = true, surface, locale: ownLocale, dropLabel = "Let go to add", refuseLabel = "This cannot go here", rejectLabel, rejectedLabel = (count) => `${count} files were left out`, closeLabel = "Close", waitingLabel = "Waiting", uploadingLabel = "Uploading", uploadedLabel = "Uploaded", errorLabel = "Not uploaded", retryLabel = "Retry", cancelLabel = "Cancel", removeLabel = "Remove", className = "", wellClassName = "", ref, ...rest }) {
	const value = given === null ? NONE : given;
	const locale = usePageLocale(ownLocale);
	const root = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => root.current, []);
	useInputShake(root, shake);
	const well = () => root.current?.querySelector("[data-glass-host]");
	const avatar = variant === "avatar";
	const one = avatar || !(multiple || directory);
	const [left, setLeft] = (0, import_react.useState)({
		open: false,
		files: []
	});
	const why = ({ file, reasons: [reason] }) => {
		if (rejectLabel) return rejectLabel(file, reason);
		const name = cutFileName(file.name);
		if (reason === "file-type") return `${name} is not a kind of file that goes here.`;
		if (reason === "file-too-large") return `${name} is larger than ${formatFileSize(maxSize ?? 0, locale)}.`;
		if (reason === "file-too-small") return `${name} is smaller than ${formatFileSize(minSize ?? 0, locale)}.`;
		if (reason === "too-many-files") return one || maxFiles === 1 ? `${name}: only one file goes here.` : `${name}: there is room for ${maxFiles} files.`;
		return `${name}: ${reason}`;
	};
	const several = left.files.length > 1;
	const closeLeft = () => {
		setLeft((was) => ({
			...was,
			open: false
		}));
		if (root.current) controlOf(root.current)?.focus();
	};
	const alert = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
		className: "mt-3",
		tone: "red",
		dismissible: true,
		closeLabel,
		open: left.open,
		onOpenChange: closeLeft,
		title: several ? rejectedLabel(left.files.length) : void 0,
		children: several ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: [left.files.slice(0, REASONS).map((rejection, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: why(rejection) }, i, false, {
			fileName: _jsxFileName,
			lineNumber: 802,
			columnNumber: 13
		}, this)), left.files.length > REASONS && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			"aria-hidden": true,
			children: "…"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 804,
			columnNumber: 43
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 800,
			columnNumber: 9
		}, this) : left.files.map(why)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 798,
		columnNumber: 5
	}, this);
	const words = (0, import_react.useMemo)(() => ({
		waitingLabel,
		uploadingLabel,
		uploadedLabel,
		errorLabel,
		retryLabel,
		cancelLabel,
		removeLabel,
		locale
	}), [
		waitingLabel,
		uploadingLabel,
		uploadedLabel,
		errorLabel,
		retryLabel,
		cancelLabel,
		removeLabel,
		locale
	]);
	const width = upTo(className, avatar ? "w-48" : "w-96");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInput, {
		ref: root,
		value,
		accept,
		multiple: !one,
		directory: directory && !avatar,
		maxFiles,
		maxSize,
		minSize,
		onValueChange: (next, details) => {
			onValueChange?.(next, details);
			if (!details.rejected.length) setLeft((was) => was.open ? {
				...was,
				open: false
			} : was);
			const host = details.added.length && (details.reason === "drop" || details.reason === "paste") && well();
			if (host) lightGlass(host);
		},
		onReject: (files, details) => {
			onReject?.(files, details);
			setLeft({
				open: true,
				files
			});
			if (shake && !matchMedia("(prefers-reduced-motion: reduce)").matches) well()?.animate(INPUT_SHAKE.x.map((x) => ({
				transform: `translateX(${x}px)`,
				easing: INPUT_SHAKE.ease
			})), { duration: INPUT_SHAKE.ms });
		},
		className: `${width} ${className}`,
		...rest,
		children: ({ value: files, disabled: off }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileInputDropzone, {
			target: dropTarget,
			pasteTarget,
			className: `flex flex-col ${avatar ? "items-center" : ""}`,
			children: ({ dragAccept, dragReject }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Inside, {
				variant,
				size,
				children,
				hint,
				icon,
				src,
				list,
				one,
				upload,
				onUploaded,
				surface,
				dropLabel,
				refuseLabel,
				words,
				wellClassName,
				files,
				off,
				over: dragAccept,
				refused: dragReject,
				left: avatar ? left.open ? left.files.slice(0, 1).map(why) : void 0 : alert
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 840,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 838,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 819,
		columnNumber: 5
	}, this);
}
//#endregion
export { FileInputTrigger as a, FileInputDropzone as i, useSending as n, createFileInputController as o, FileInput as r, GlassFileUpload as t };
