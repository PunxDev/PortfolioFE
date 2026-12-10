<script lang="ts">
	import WorkCard from '#lib/components/WorkCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Work</title>
</svelte:head>

<h1 class="text-4xl"><span class="text-signal">&gt;</span> work</h1>
<p class="mt-3 text-mute">Where I've worked, and what I did there.</p>

<ol class="mt-10 flex flex-col gap-6">
	{#each data.work as job (job.id)}
		<li class="pixel-panel p-5 {job.current ? 'border-signal-dim' : ''}">
			<WorkCard {job} />
		</li>
	{:else}
		<li class="text-dim">No work history listed yet.</li>
	{/each}
</ol>
