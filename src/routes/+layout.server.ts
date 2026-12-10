import { defaultIdentity, identityCookie, identityParam, isIdentityKey } from '#lib/config/site.ts';
import type { LayoutServerLoad } from './$types';

/** `?as=persona` in the link wins, then the visitor's last choice, then the default. */
export const load: LayoutServerLoad = ({ url, cookies }) => {
	const requested = url.searchParams.get(identityParam);
	if (isIdentityKey(requested)) {
		// Remember it, so the identity sticks once the visitor navigates away from the link.
		// Not httpOnly: the profile card's toggle rewrites this cookie from the browser.
		cookies.set(identityCookie, requested, {
			path: '/',
			maxAge: 60 * 60 * 24 * 365,
			sameSite: 'lax',
			httpOnly: false
		});
		return { identity: requested };
	}
	const remembered = cookies.get(identityCookie);
	return { identity: isIdentityKey(remembered) ? remembered : defaultIdentity };
};
