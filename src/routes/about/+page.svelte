<script lang="ts">
	import NowPlaying from '#lib/components/NowPlaying.svelte';
	import RecentlyPlayed from '#lib/components/RecentlyPlayed.svelte';
	import Reading from '#lib/components/Reading.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>About</title>
</svelte:head>

<h1 class="text-4xl"><span class="text-signal">&gt;</span> about</h1>

<!-- TODO: replace this filler with a real bio. -->
<div class="mt-6 flex flex-col gap-4 text-mute">
	<p>
		Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
		labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
		laboris nisi ut aliquip ex ea commodo consequat.
	</p>
	<p>
		Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
		pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
		mollit anim id est laborum.
	</p>
</div>

<!-- Each widget is left out when its service isn't set up or can't be reached. -->
<section class="mt-12 grid items-start gap-6 sm:grid-cols-2" aria-label="What I'm into right now">
	<div class="flex flex-col gap-6">
		{#await data.nowListening}
			<div class="h-32 animate-pulse pixel-panel"></div>
		{:then listening}
			{#if listening.available}<NowPlaying initial={listening} />{/if}
		{/await}
		{#await data.recentlyPlayed}
			<div class="h-32 animate-pulse pixel-panel"></div>
		{:then recent}
			{#if recent.available}<RecentlyPlayed tracks={recent.tracks} />{/if}
		{/await}
	</div>
	<div class="flex flex-col gap-6">
		{#await data.nowReading}
			<div class="h-32 animate-pulse pixel-panel"></div>
		{:then reading}
			{#if reading.available}
				<Reading
					id="reading"
					title="Currently reading"
					empty="Between books at the moment."
					books={reading.books}
					limit={3}
				/>
			{/if}
		{/await}
		{#await data.recentlyRead}
			<div class="h-32 animate-pulse pixel-panel"></div>
		{:then recent}
			{#if recent.available}
				<Reading
					id="recently-read"
					title="Recently read"
					empty="Nothing finished yet."
					books={recent.books}
				/>
			{/if}
		{/await}
	</div>
</section>
