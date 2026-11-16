<script lang="ts">
	/**
	 * Shows the image at full resolution. When `src` changes, a canvas overlay
	 * "resolves" the new image from chunky pixels down to sharp, then hands off
	 * to the real <img> again — the identity swap transition.
	 */
	let {
		src,
		alt,
		size,
		class: className = ''
	}: { src: string; alt: string; size: number; class?: string } = $props();

	// The <img> keeps showing the previous image until the transition finishes.
	// svelte-ignore state_referenced_locally
	let shown = $state(src);
	let animating = $state(false);
	let canvas = $state<HTMLCanvasElement>();

	function draw(img: HTMLImageElement, blockSize: number) {
		if (!canvas) return;
		const res = Math.max(1, Math.round(size / blockSize));
		canvas.width = res;
		canvas.height = res;
		const ctx = canvas.getContext('2d')!;
		ctx.imageSmoothingEnabled = true;
		ctx.imageSmoothingQuality = 'high';

		// object-fit: cover
		const w = img.naturalWidth || size;
		const h = img.naturalHeight || size;
		const side = Math.min(w, h);
		ctx.clearRect(0, 0, res, res);
		ctx.drawImage(img, (w - side) / 2, (h - side) / 2, side, side, 0, 0, res, res);
	}

	$effect(() => {
		const target = src;
		if (target === shown) return;

		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			shown = target;
			return;
		}

		const img = new Image();
		let frame = 0;
		let cancelled = false;

		img.onload = () => {
			if (cancelled) return;
			const start = performance.now();
			const duration = 450;
			const from = Math.max(18, size / 8);
			const step = (now: number) => {
				if (cancelled) return;
				const t = Math.min(1, (now - start) / duration);
				const eased = 1 - (1 - t) ** 3;
				draw(img, from + (1 - from) * eased);
				if (t < 1) {
					frame = requestAnimationFrame(step);
				} else {
					shown = target;
					animating = false;
				}
			};
			draw(img, from);
			animating = true;
			frame = requestAnimationFrame(step);
		};
		img.src = target;

		return () => {
			cancelled = true;
			cancelAnimationFrame(frame);
		};
	});
</script>

<div
	class="relative shrink-0 overflow-hidden {className}"
	style:width="{size}px"
	style:height="{size}px"
>
	<img src={shown} {alt} width={size} height={size} class="size-full object-cover" />
	<canvas
		bind:this={canvas}
		aria-hidden="true"
		class="absolute inset-0 size-full [image-rendering:pixelated]"
		class:invisible={!animating}
	></canvas>
</div>
