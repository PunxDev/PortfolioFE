// TODO: replace the placeholder names, taglines, images and links with your own.
// Profile images live in /static/profile; any square-ish png/jpg/webp works.

export const identities = {
	real: {
		name: 'Justin Graham',
		tagline:
			'Software developer building things for the web, the terminal and the occasional game.',
		image: '/profile/real.jpg',
		imageAlt: 'Photo of Justin Graham'
	},
	persona: {
		name: 'PUNX',
		tagline: 'Professional tinkerer. Breaks things on purpose, fixes them by accident.',
		image: '/profile/punxdev.jpg',
		imageAlt: 'Avatar of y0ur_handle'
	}
} as const;

export type IdentityKey = keyof typeof identities;

/** Identity shown when the link doesn't choose one, e.g. `/` vs `/?as=persona`. */
export const defaultIdentity: IdentityKey = 'real';

/** Query parameter that picks the identity: `?as=real` or `?as=persona`. */
export const identityParam = 'as';
export const identityCookie = 'identity';

export const site = {
	title: 'Portfolio',
	description: 'Projects, writing and the things I am currently into.',
	links: [
		{ label: 'GitHub', href: 'https://github.com/PunxDev' },
		{ label: 'Codeberg', href: 'https://codeberg.org/PUNX' },
		{ label: 'X', href: 'https://x.com/PunxDev' },
		// TODO: replace with your LinkedIn profile.
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/JustinGrahamDev' }
	]
};

// TODO: replace these placeholders with your own contact details.
/** Shown on /contact. Leave a field empty ('' or []) to hide its section. */
export const contact: {
	phone: string;
	email: string;
	socials: { network: string; username: string; url: string }[];
} = {
	phone: '+1 (555) 555-0123',
	email: 'justin@punx.site',
	socials: [
		{ network: 'X', username: 'PunxDev', url: 'https://x.com/PunxDev' },
		{ network: 'LinkedIn', username: 'JustinGrahamDev', url: 'https://www.linkedin.com/in/JustinGrahamDev' }
	]
};

export function isIdentityKey(value: unknown): value is IdentityKey {
	return typeof value === 'string' && value in identities;
}
