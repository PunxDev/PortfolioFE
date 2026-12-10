import { listPosts, listProjects, listWork } from '#lib/server/api.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [work, posts, projects] = await Promise.all([
		listWork(),
		listPosts({ perPage: 3 }),
		listProjects()
	]);
	return {
		work: work.filter((w) => w.current),
		posts: posts.items,
		projects: projects.filter((p) => p.in_progress).slice(0, 4)
	};
};
