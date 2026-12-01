import { resolve } from '$app/paths';

/**
 * `resolve()` for a path held in an `AppPath` variable. SvelteKit types resolve()'s arguments as
 * one tuple per pathname variant; past 25 of them (9 routes) TypeScript can no longer relate the
 * `AppPath` union to that tuple union, so the cast lives here once. Literal paths should still
 * call `resolve()` directly.
 * @param {import('./routes.js').AppPath} path
 */
export function appHref(path) {
	return resolve(/** @type {'/'} */ (path));
}
