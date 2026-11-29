import { listPosts, listProjects } from '#lib/server/api.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [projects, posts] = await Promise.all([listProjects(), listPosts({ perPage: 3 })]);
	return {
		projects: projects.filter((p) => p.in_progress).slice(0, 4),
		posts: posts.items
	};
};
