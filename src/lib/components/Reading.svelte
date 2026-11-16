<script lang="ts">
	import type { Book } from '#lib/types.ts';

	let {
		books,
		title,
		empty,
		id,
		limit
	}: {
		books: Book[];
		title: string;
		empty: string;
		id: string;
		/** Show only this many until "see all…" is clicked; omit to always show every book. */
		limit?: number;
	} = $props();

	let expanded = $state(false);
	const collapsible = $derived(limit !== undefined && books.length > limit);
	const visible = $derived(collapsible && !expanded ? books.slice(0, limit) : books);

	/** Whole-number percent read, or null when Hardcover doesn't know both page counts. */
	const progress = ({ pages_read: read, pages_total: total }: Book) =>
		read != null && total ? Math.min(100, Math.max(0, Math.round((read / total) * 100))) : null;

	const finished = (date: string) =>
		new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			timeZone: 'UTC'
		});
</script>

<section class="pixel-panel p-5" aria-labelledby="{id}-heading">
	<h2 id="{id}-heading" class="text-sm text-mute">{title}</h2>

	{#if books.length}
		<ul id="{id}-list" class="mt-3 flex flex-col gap-3">
			{#each visible as book, i (book.url ?? `${book.title}-${i}`)}
				<li>
					<svelte:element
						this={book.url ? 'a' : 'div'}
						href={book.url}
						target={book.url ? '_blank' : undefined}
						rel={book.url ? 'noopener' : undefined}
						class="group flex items-center gap-4"
					>
						{#if book.cover_url}
							<img
								src={book.cover_url}
								alt=""
								loading="lazy"
								class="h-16 w-11 shrink-0 border-2 border-ridge object-cover"
							/>
						{/if}
						<span class="min-w-0">
							<span class="block truncate text-lg transition-colors group-hover:text-signal"
								>{book.title}</span
							>
							<span class="block truncate text-sm text-mute">{book.authors.join(', ')}</span>
							{#if progress(book) !== null}
								<span
									class="block text-xs text-dim"
									title="{book.pages_read} of {book.pages_total} pages"
								>
									<span class="text-signal">{progress(book)}%</span> read
								</span>
							{/if}
							{#if book.finished_on}
								<span class="block text-xs text-dim">
									Finished <time datetime={book.finished_on}>{finished(book.finished_on)}</time>
								</span>
							{/if}
						</span>
					</svelte:element>
				</li>
			{/each}
		</ul>
		{#if collapsible}
			<button
				type="button"
				onclick={() => (expanded = !expanded)}
				aria-expanded={expanded}
				aria-controls="{id}-list"
				class="mt-4 cursor-pointer text-sm text-mute transition-colors hover:text-signal"
			>
				{expanded ? 'collapse' : 'see all…'}
			</button>
		{/if}
	{:else}
		<p class="mt-3 text-sm text-dim">{empty}</p>
	{/if}
</section>
