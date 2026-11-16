<script lang="ts">
	import type { PlayedTrack } from '#lib/types.ts';

	let { tracks }: { tracks: PlayedTrack[] } = $props();

	const units: [Intl.RelativeTimeFormatUnit, number][] = [
		['day', 86_400],
		['hour', 3_600],
		['minute', 60]
	];
	const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto', style: 'short' });

	function ago(iso: string) {
		const seconds = (Date.parse(iso) - Date.now()) / 1000;
		for (const [unit, size] of units) {
			if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
		}
		return 'just now';
	}
</script>

<section class="pixel-panel p-5" aria-labelledby="recently-played-heading">
	<h2 id="recently-played-heading" class="text-sm text-mute">Recently played</h2>

	{#if tracks.length}
		<ul class="mt-3 flex flex-col gap-3">
			{#each tracks as track (track.played_at)}
				<li>
					<svelte:element
						this={track.url ? 'a' : 'div'}
						href={track.url}
						target={track.url ? '_blank' : undefined}
						rel={track.url ? 'noopener' : undefined}
						class="group flex items-center gap-3"
					>
						{#if track.image_url}
							<img
								src={track.image_url}
								alt=""
								width="40"
								height="40"
								loading="lazy"
								class="size-10 shrink-0 border-2 border-ridge"
							/>
						{/if}
						<span class="min-w-0 flex-1">
							<span class="block truncate transition-colors group-hover:text-signal"
								>{track.name}</span
							>
							<span class="block truncate text-sm text-mute">{track.artists.join(', ')}</span>
						</span>
						<time datetime={track.played_at} class="shrink-0 text-xs text-dim"
							>{ago(track.played_at)}</time
						>
					</svelte:element>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="mt-3 text-sm text-dim">Nothing played lately.</p>
	{/if}
</section>
