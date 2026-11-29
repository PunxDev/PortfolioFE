<script lang="ts">
	import Icon from './Icon.svelte';

	let {
		href,
		url,
		label,
		active = false,
		children
	}: {
		href?: string;
		/** External website, opened in a new tab from a separate icon link. */
		url?: string;
		/** Names the external link for screen readers, e.g. the skill's name. */
		label?: string;
		active?: boolean;
		children: import('svelte').Snippet;
	} = $props();
</script>

<span class="inline-flex items-stretch text-xs">
	{#if href}
		<a
			{href}
			class="inline-block border px-2 py-0.5 transition-colors {active
				? 'border-signal bg-signal text-void'
				: 'border-ridge text-mute hover:border-signal hover:text-signal'}"
			aria-current={active ? 'page' : undefined}
		>
			{@render children()}
		</a>
	{:else}
		<span class="inline-block border border-ridge px-2 py-0.5 text-mute">
			{@render children()}
		</span>
	{/if}
	{#if url}
		<a
			href={url}
			target="_blank"
			rel="noopener"
			title="Open website in a new tab"
			aria-label="{label ?? 'Website'} website (opens in a new tab)"
			class="-ml-px inline-flex items-center border border-ridge px-1 text-mute transition-colors hover:border-signal hover:text-signal"
		>
			<Icon name="link" class="size-3" />
		</a>
	{/if}
</span>
