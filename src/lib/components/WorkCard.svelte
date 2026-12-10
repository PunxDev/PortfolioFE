<script lang="ts">
	import { formatMonthRange } from '#lib/format.ts';
	import type { WorkEntry } from '#lib/types.ts';
	import Tag from './Tag.svelte';

	let { job, heading = 'h2' }: { job: WorkEntry; heading?: 'h2' | 'h3' } = $props();

	const employment = { full_time: 'Full-time', part_time: 'Part-time' } as const;
</script>

<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
	<svelte:element this={heading} class="text-xl">
		{job.title}
		<span class="text-mute">@</span>
		{#if job.company_url}
			<a href={job.company_url} rel="noopener" target="_blank" class="text-signal hover:underline"
				>{job.company}</a
			>
		{:else}
			<span class="text-signal">{job.company}</span>
		{/if}
		{#if job.startup}<span class="text-flare">[startup]</span>{/if}
	</svelte:element>
	<p class="text-xs text-dim">
		{employment[job.employment_type] ?? job.employment_type} &middot;
		<time datetime={job.start_date}>{formatMonthRange(job.start_date, job.end_date)}</time>
		{#if job.location}&middot; {job.location}{/if}
	</p>
</div>

{#if job.description_html}
	<div class="prose-site mt-4 text-sm">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- rendered by the back end, which drops raw HTML -->
		{@html job.description_html}
	</div>
{/if}

{#if job.skills.length}
	<ul class="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
		{#each job.skills as skill (skill.slug)}
			<li><Tag url={skill.url} label={skill.name}>{skill.name}</Tag></li>
		{/each}
	</ul>
{/if}
