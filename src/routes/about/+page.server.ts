import {
	getNowListening,
	getNowReading,
	getRecentlyPlayed,
	getRecentlyRead
} from '#lib/server/api.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	// Spotify and Hardcover sit behind the back end; stream them so they never hold up the page.
	nowListening: getNowListening(),
	recentlyPlayed: getRecentlyPlayed(),
	nowReading: getNowReading(),
	recentlyRead: getRecentlyRead()
});
