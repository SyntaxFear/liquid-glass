//#region src/components/liquid-glass/controls/glass/draw.ts
function roundRect(ctx, x, y, w, h, r) {
	const rr = Math.max(0, Math.min(r, w / 2, h / 2));
	ctx.beginPath();
	ctx.roundRect(x, y, Math.max(w, 0), Math.max(h, 0), rr);
}
/** Slider-style track: flat inactive pill plus a flat accent fill ending at `fillEnd`. */
function drawTrack(ctx, o) {
	const { x, y, length, height, fillEnd } = o;
	roundRect(ctx, x, y - height / 2, length, height, height / 2);
	ctx.fillStyle = o.track;
	ctx.fill();
	const end = Math.max(x + height, fillEnd);
	if (fillEnd <= x || (o.fillOpacity ?? 1) <= 0) return;
	ctx.save();
	ctx.globalAlpha = o.fillOpacity ?? 1;
	roundRect(ctx, x, y - height / 2, end - x, height, height / 2);
	ctx.fillStyle = o.accent;
	ctx.fill();
	ctx.restore();
}
/** Scales the slider's spatial optics (designed for a 120-unit lens) to another lens height. */
function scaleOptics(o, k) {
	return {
		...o,
		refraction: o.refraction * k,
		restRefraction: o.restRefraction * k,
		bevelWidth: o.bevelWidth * k,
		shadowSoftness: o.shadowSoftness * k,
		shadowOffset: o.shadowOffset * k
	};
}
//#endregion
export { roundRect as n, scaleOptics as r, drawTrack as t };
