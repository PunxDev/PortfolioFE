<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { contact } from '#lib/config/site.ts';

	// Networks with their own glyph; anything else gets the generic link icon.
	const icons = {
		x: 'x',
		twitter: 'x',
		linkedin: 'linkedin',
		github: 'github',
		codeberg: 'codeberg'
	} as const;
	const iconFor = (network: string) => icons[network.toLowerCase() as keyof typeof icons] ?? 'link';

	// `tel:` links want digits only, plus a leading + for international numbers.
	const telHref = (phone: string) => 'tel:' + phone.replace(/(?!^\+)[^\d]/g, '');

	const hasAny = !!(contact.phone || contact.email || contact.socials.length);
</script>

<svelte:head>
	<title>Contact</title>
</svelte:head>

<h1 class="text-4xl"><span class="text-signal">&gt;</span> contact</h1>
<p class="mt-3 text-mute">Want to work together, or just say hi? Here's where to find me.</p>

{#if hasAny}
	<div class="mt-10 grid gap-6 sm:grid-cols-2">
		{#if contact.phone}
			<section class="pixel-panel p-5" aria-labelledby="contact-phone">
				<h2 id="contact-phone" class="flex items-center gap-2 text-xl">
					<Icon name="phone" class="size-5 text-signal" /> Phone
				</h2>
				<a href={telHref(contact.phone)} class="mt-4 inline-block text-ink hover:text-signal"
					>{contact.phone}</a
				>
			</section>
		{/if}

		{#if contact.email}
			<section class="pixel-panel p-5" aria-labelledby="contact-email">
				<h2 id="contact-email" class="flex items-center gap-2 text-xl">
					<Icon name="mail" class="size-5 text-signal" /> Email
				</h2>
				<a
					href="mailto:{contact.email}"
					class="mt-4 inline-block break-all text-ink hover:text-signal">{contact.email}</a
				>
			</section>
		{/if}

		{#if contact.socials.length}
			<section class="pixel-panel p-5 sm:col-span-2" aria-labelledby="contact-socials">
				<h2 id="contact-socials" class="text-xl">
					<span class="text-signal">#</span> Socials
				</h2>
				<ul class="mt-4 flex flex-wrap gap-3">
					{#each contact.socials as social (social.url)}
						<li>
							<a class="pixel-button" href={social.url} rel="me noopener" target="_blank">
								<Icon name={iconFor(social.network)} />
								{social.network}
								{#if social.username}<span class="text-mute">@{social.username}</span>{/if}
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	</div>
{:else}
	<p class="mt-10 text-dim">No contact details listed yet.</p>
{/if}
