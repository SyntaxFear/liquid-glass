const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./announce-DlDFDh80.js","./jsx-dev-runtime-6YsP-MN5.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./index-D1FPASuO.js";
import { B as withSource, tt as note } from "./use-primitive-DejIAsVb.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var DEFAULT_PENDING_ANNOUNCEMENT = "Loading";
var PENDING_ANNOUNCE_DELAY = 1e3;
var popupResults = /* @__PURE__ */ new WeakSet();
var popupResult = (promise) => (popupResults.add(promise), promise);
var isPromise = (value) => !!value && typeof value.then === "function" && !popupResults.has(value);
var canceledAction = /* @__PURE__ */ Symbol("canceled action");
function runAction(action, source, handlers) {
	const failed = (error) => {
		note("an action failed. The error is in its part's `error` state.", void 0, error);
		handlers.failed(error);
	};
	const done = () => withSource(source, handlers.done);
	let result;
	try {
		result = action({ source });
	} catch (error) {
		return failed(error);
	}
	if (result === canceledAction) return;
	if (!isPromise(result)) return done();
	handlers.pending(true);
	result.then(() => {
		handlers.pending(false);
		done();
	}, (error) => {
		handlers.pending(false);
		failed(error);
	});
}
function announcePending(context, isPending) {
	const say = () => {
		const text = context.options().pendingAnnouncement ?? DEFAULT_PENDING_ANNOUNCEMENT;
		__vitePreload(async () => {
			const { announce } = await import("./announce-DlDFDh80.js").then((n) => n.n);
			return { announce };
		}, __vite__mapDeps([0,1]), import.meta.url).then(({ announce }) => wasPending && announce(text), () => {});
	};
	let timer;
	let wasPending = false;
	const unsubscribe = context.store.subscribe(() => {
		const pending = isPending();
		if (pending === wasPending) return;
		wasPending = pending;
		clearTimeout(timer);
		if (pending) timer = setTimeout(say, PENDING_ANNOUNCE_DELAY);
	});
	context.onDestroy(() => {
		wasPending = false;
		clearTimeout(timer);
		unsubscribe();
	});
}
//#endregion
export { runAction as i, isPromise as n, popupResult as r, announcePending as t };
