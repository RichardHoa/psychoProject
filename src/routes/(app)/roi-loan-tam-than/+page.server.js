import { DISORDER_GROUPS } from '$lib/server/disorderData.js';

/** @type {import('./$types').PageServerLoad} */
export function load() {
	return { groups: DISORDER_GROUPS };
}
