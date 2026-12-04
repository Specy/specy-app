import { serverGetPosts } from './postsUtils';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
    const res = await serverGetPosts();
    return {
        posts: res,
    };
};
